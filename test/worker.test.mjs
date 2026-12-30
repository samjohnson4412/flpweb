import { beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import worker from '../.test/worker.mjs';

const env = {
  RESEND_API_KEY: 'test', FORM_FROM: 'FLP website <forms@example.org>', FORM_TO: 'info@example.org',
  ASSETS: { fetch: async () => new Response('page') },
};
let sent;
let replies;
beforeEach(() => {
  sent = [];
  replies = [200];
  console.error = () => {};
  globalThis.fetch = async (url, init) => {
    sent.push({ url, key: init.headers['idempotency-key'], ...JSON.parse(init.body) });
    const r = replies.length > 1 ? replies.shift() : replies[0];
    if (r === 'down') throw new Error('network');
    return new Response('{}', { status: r });
  };
});
const post = async (form, fields, { e = env, headers = {} } = {}) => {
  const body = new FormData();
  for (const [k, v] of fields) body.append(k, v);
  const res = await worker.fetch(new Request(`https://flp.test/api/forms/${form}`, { method: 'POST', body, headers: { accept: 'application/json', ...headers } }), e);
  return { status: res.status, ...(await res.json()) };
};
const help = [['name', 'Ana'], ['phone', '813-555-0100'], ['location', 'Tampa 33609'], ['needs', 'Somewhere safe to stay'], ['needs', 'Something else'], ['pets', 'one dog']];

test('a help request is emailed, marked urgent, with every answer', async () => {
  assert.deepEqual(await post('help', help), { status: 200, ok: true });
  assert.equal(sent.length, 1);
  assert.equal(sent[0].subject, '[HELP REQUEST] Tampa 33609');
  assert.equal(sent[0].headers.Importance, 'high');
  for (const t of ['Ana', '813-555-0100', 'Somewhere safe to stay\nSomething else', 'one dog']) assert.ok(sent[0].text.includes(t), t);
  assert.equal(sent[0].reply_to, undefined);
});
test('replies go to the sender when they gave an email', async () => {
  await post('newsletter', [['email', 'ana@example.com']]);
  assert.equal(sent[0].reply_to, 'ana@example.com');
});
test('never says sent when the email service fails, and gives the phone number', async () => {
  for (const r of [401, 500, 'down']) {
    replies = [r];
    const out = await post('help', help);
    assert.equal(out.status, 502);
    assert.equal(out.ok, false);
    assert.match(out.error, /\(813\) 733-8806/);
  }
  const out = await post('help', help, { e: { ...env, RESEND_API_KEY: undefined } });
  assert.equal(out.status, 503);
  assert.match(out.error, /\(813\) 733-8806/);
});
test('retries one hiccup without risking a duplicate', async () => {
  replies = ['down', 200];
  assert.equal((await post('help', help)).ok, true);
  assert.equal(sent.length, 2);
  assert.equal(sent[0].key, sent[1].key);
});
test('rejects missing and invalid answers', async () => {
  for (const drop of ['name', 'phone', 'location', 'needs']) assert.equal((await post('help', help.filter(([k]) => k !== drop))).status, 422, drop);
  assert.equal((await post('help', [...help.filter(([k]) => k !== 'needs'), ['needs', 'made up']])).status, 422);
  assert.equal((await post('newsletter', [['email', 'not-an-email']])).status, 422);
  assert.equal(sent.length, 0);
});
test('drops bots, cross-site posts, floods and unknown forms', async () => {
  assert.equal((await post('help', [...help, ['website', 'spam']])).status, 200);
  assert.equal((await post('help', help, { headers: { origin: 'https://evil.test' } })).status, 403);
  assert.equal((await post('help', help, { e: { ...env, FORM_LIMIT: { limit: async () => ({ success: false }) } } })).status, 429);
  assert.equal((await post('constructor', [])).status, 404);
  assert.equal(sent.length, 0);
});
test('a line break cannot alter the subject', async () => {
  await post('help', help.map(([k, v]) => (k === 'location' ? [k, 'Tampa\r\nBcc: x@y.z'] : [k, v])));
  assert.equal(sent[0].subject, '[HELP REQUEST] Tampa Bcc: x@y.z');
});
test('without JavaScript the visitor gets a readable page', async () => {
  const body = new URLSearchParams([['email', 'ana@example.com']]);
  const res = await worker.fetch(new Request('https://flp.test/api/forms/newsletter', { method: 'POST', body, headers: { accept: 'text/html' } }), env);
  assert.match(await res.text(), /Thank you/);
});
