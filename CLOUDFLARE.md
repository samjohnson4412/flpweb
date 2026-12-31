# Deploying to Cloudflare Workers

**Live since 2026-12-31**, in FLP's own Cloudflare account. The first-deploy and
cutover steps below are kept as a record.

## Build settings (Workers Builds)

Cloudflare now routes new Git-connected projects through **Workers**, not
Pages. That screen has no "build output directory" field — the output location
comes from `wrangler.jsonc` in this repo instead.

| Field | Value |
| --- | --- |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Version command | `npx wrangler versions upload` (leave as-is) |
| Root directory | `/` |
| Production branch | `main` |
| Build watch paths — include | `*` |
| Build watch paths — exclude | `node_modules/**, .git/` |

Node 22 is pinned by `.nvmrc`; no environment variable needed.

`wrangler.jsonc` declares `assets.directory = "./dist"`, so the built site is
served straight from Cloudflare's edge. Only `/api/*` runs code, for the forms.
Validate it locally
any time with:

```bash
npm run build && npx wrangler deploy --dry-run
```

It should end with "--dry-run: exiting now" and no errors.

## First deploy

1. Cloudflare dashboard → **Workers & Pages** → **Create** → **Import a
   repository**
2. Pick `samjohnson4412/flpweb`
3. Enter the build settings above
4. **Deploy**

First build takes 2-3 minutes and gives you a `*.workers.dev` URL.

## Production branch

`main` exists and carries the full site. Set it as the production branch in
Cloudflare, and set it as the repository default on GitHub:

Settings → General → Default branch → switch to `main`.

Pushes to `main` redeploy production. With "Builds for non-production branches"
checked, every other branch gets its own preview URL.

## Custom domain

**Do the subdomain first.** `floridalanternproject.org` currently resolves to
Framer. Pointing the apex at Pages replaces those DNS records and takes the
live site down with it, so don't do that until you've clicked through the new
one.

1. Pages project → **Custom domains** → **Set up a domain**
2. Enter `new.floridalanternproject.org`
3. Because the zone is already in this Cloudflare account, the DNS record is
   created for you. SSL is issued within a few minutes.

When you're ready to cut over, add `floridalanternproject.org` and
`www.floridalanternproject.org` the same way. Cloudflare will warn you it's
replacing the existing records — that's the Framer ones, and that's expected.

Keep Framer published for a week or so afterwards in case you need to look
something up. Cancelling the subscription deletes the site.

## What deploys automatically

- `public/_redirects` — the old addresses. Workers static assets
  reads this file natively, same as Pages did; nothing to configure.
- `dist/sitemap-index.xml` — submit it in Google Search Console after cutover.

## Verifying the redirects after deploy

Once the site is on a URL, spot-check that old links still work:

```bash
SITE=https://<your-worker>.workers.dev
for p in /about/impact/publix /jamaica /blog /gala/sponsors; do
  printf '%-28s ' "$p"
  curl -s -o /dev/null -w '%{http_code} -> %{redirect_url}\n' "$SITE$p"
done
```

Each should return `301` and a sensible destination.

## Form email (Resend)

Until this is done every form tells visitors to call or email instead.

1. Create a free account at resend.com and add the domain
   `floridalanternproject.org`. Resend lists DNS records to add in Cloudflare.
   Add only those, and don't change or delete the existing MX records: they
   deliver FLP's own mail.
2. Create an API key with sending access only.
3. Add it to the Worker as a **secret** named `RESEND_API_KEY` (project,
   Settings, Variables and Secrets), or `npx wrangler secret put RESEND_API_KEY`.
   Never commit it.
4. Submit each form once and check that all five arrive.

`FORM_TO` and `FORM_FROM` are in `wrangler.jsonc`.

## Before cutover

- [ ] Resend set up and all five forms tested on the preview address
- [ ] Florida registration number in `src/consts.ts` (`CH#####`), if available
- [ ] Privacy policy reviewed; set its date to the launch date
- [ ] Copy anything still wanted out of Framer, including past form submissions
- [ ] Mail records noted down before any DNS change
- [ ] After: resubmit the sitemap in Google Search Console, remove the "Where
      the live site is" section from `CLAUDE.md`, and keep Framer for two weeks
