/**
 * Receives the site's forms and emails them through Resend. Everything else is
 * a static file and never reaches this code (see `run_worker_first` in
 * wrangler.jsonc).
 *
 * The rule here: never tell someone their message was sent unless the email
 * service accepted it. A family asking for shelter must see the phone number,
 * not a false "thank you".
 */
import { ORG } from '../consts';
import { FORMS, HONEYPOT, MAX_FIELD, type FormDef } from '../forms';

interface Env {
  ASSETS: { fetch(req: Request): Promise<Response> };
  /** Optional so a missing binding never blocks a request for help. */
  FORM_LIMIT?: { limit(o: { key: string }): Promise<{ success: boolean }> };
  RESEND_API_KEY?: string;
  FORM_FROM: string;
  FORM_TO: string;
}

const CONTACT = `Please call ${ORG.phone} or email ${ORG.email}.`;
const oneLine = (s: string) => s.replace(/\s+/g, ' ').trim();

export function readForm(def: FormDef, data: FormData): { answers: [string, string, string][]; error?: string } {
  const answers: [string, string, string][] = [];
  for (const f of def.fields) {
    const raw = data.getAll(f.name).filter((v): v is string => typeof v === 'string').map((v) => v.trim()).filter(Boolean);
    // Fixed-choice answers must be ones we offered.
    const values = f.options ? raw.filter((v) => f.options!.includes(v)) : raw.slice(0, 1);
    const value = values.join('\n');
    if (f.required && !value) return { answers, error: `Please fill in “${f.label}”` };
    if (value.length > MAX_FIELD) return { answers, error: `“${f.label}” is too long.` };
    if (f.type === 'email' && value && !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(value)) return { answers, error: 'That email address doesn’t look right.' };
    if (value) answers.push([f.name, f.label, value]);
  }
  return { answers };
}

export function buildEmail(def: FormDef, answers: [string, string, string][]) {
  const get = (k: string) => answers.find(([n]) => n === k)?.[2];
  const email = get('email');
  return {
    subject: oneLine(`${def.subject} ${get(def.subjectField) ?? ''}`).slice(0, 180),
    text: answers.map(([, label, value]) => `${label}\n${value}`).join('\n\n') + '\n\n--\nSent from the form on floridalanternproject.org',
    ...(email && { reply_to: email }),
    ...(def.urgent && { headers: { Importance: 'high', 'X-Priority': '1' } }),
  };
}

async function handle(req: Request, env: Env, id: string): Promise<{ status: number; error?: string }> {
  if (!Object.hasOwn(FORMS, id)) return { status: 404, error: `We can’t find that form. ${CONTACT}` };
  const def: FormDef = FORMS[id as keyof typeof FORMS];
  const origin = req.headers.get('origin');
  if (origin && origin !== new URL(req.url).origin) return { status: 403, error: `That didn’t send. ${CONTACT}` };
  if (Number(req.headers.get('content-length') ?? 0) > 100_000) return { status: 413, error: 'That message is too long.' };

  let data: FormData;
  try { data = await req.formData(); } catch { return { status: 400, error: `That didn’t send. ${CONTACT}` }; }
  // Bots fill in the hidden field. Let them think it worked.
  if (data.get(HONEYPOT)) return { status: 200 };

  const { answers, error } = readForm(def, data);
  if (error) return { status: 422, error };

  // Separate allowance per form, so newsletter spam can't block a help request.
  const ip = req.headers.get('cf-connecting-ip') ?? 'unknown';
  if (env.FORM_LIMIT && !(await env.FORM_LIMIT.limit({ key: `${id}:${ip}` })).success) {
    return { status: 429, error: `Too many messages at once. Wait a minute and try again. In a hurry? ${CONTACT}` };
  }

  if (!env.RESEND_API_KEY) {
    console.error('RESEND_API_KEY is not set; form not delivered', { form: id });
    return { status: 503, error: `That didn’t send. ${CONTACT}` };
  }
  const body = JSON.stringify({ from: env.FORM_FROM, to: env.FORM_TO.split(',').map((s) => s.trim()), ...buildEmail(def, answers) });
  // One key for both tries, so a retry can't deliver the same message twice.
  const key = crypto.randomUUID();
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json', 'idempotency-key': key },
        body,
        signal: AbortSignal.timeout(7000),
      });
      if (res.ok) return { status: 200 };
      // Log the reason only: submissions hold people's addresses and situations.
      console.error('Resend refused a form', { form: id, status: res.status, attempt });
      if (res.status < 500 && res.status !== 429) break;
    } catch (e) {
      console.error('Resend unreachable', { form: id, attempt, error: String(e) });
    }
  }
  return { status: 502, error: `That didn’t send. ${CONTACT}` };
}

const escape = (s: string) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(req.url);
    const id = pathname.match(/^\/api\/forms\/([a-z]+)\/?$/)?.[1];
    if (!id) return env.ASSETS.fetch(req);
    if (req.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: { allow: 'POST' } });

    const out = await handle(req, env, id);
    if (req.headers.get('accept')?.includes('application/json')) {
      return Response.json({ ok: !out.error, error: out.error }, { status: out.status });
    }
    // Browsers without JavaScript get a plain page.
    const msg = out.error ?? FORMS[id as keyof typeof FORMS].success;
    return new Response(
      `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>${out.error ? 'Not sent' : 'Sent'}</title><body style="font:18px/1.6 system-ui;max-width:36em;margin:4em auto;padding:0 1em"><h1>${out.error ? 'Not sent' : 'Thank you'}</h1><p>${escape(msg)}</p><p><a href="/">Florida Lantern Project</a></p>`,
      { status: out.status, headers: { 'content-type': 'text/html; charset=utf-8' } },
    );
  },
};
