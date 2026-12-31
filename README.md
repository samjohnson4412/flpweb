# Florida Lantern Project — website

The live site at floridalanternproject.org: Astro pages plus one small
Cloudflare Worker that emails the forms. Pushing to `main` publishes it. Setup
notes are in [`CLOUDFLARE.md`](CLOUDFLARE.md).

```bash
npm install
npm run dev      # http://localhost:4321 (pages only)
npx wrangler dev # after a build: pages, forms and redirects together
npm run verify   # type check, form tests, build, deploy dry run
```

| Where | What |
| --- | --- |
| `src/consts.ts` | Organization facts, board, navigation, Givebutter links, storm banner |
| `src/forms.ts` | Every form's fields, wording and email subject |
| `src/worker/index.ts` | Checks and emails form submissions (Resend) |
| `src/data/` | Sponsors and press coverage |
| `src/content/news/` | News posts, one Markdown file each |
| `src/styles/tokens.css` | Colors, type and spacing |
| `public/_redirects` | Old addresses |
| `docs/` | Research, image credits, open questions |
