# Zhiwei DeepCompute 智维深算 — company site

A simple, dependency-free bilingual site for:

- **广州智维深算信息技术有限公司** — Guangzhou Zhiwei DeepCompute Information Technology Co., Ltd.
- **香港智维深算科技有限公司** — Hong Kong Zhiwei DeepCompute Technology Limited

Products: [TruthAI](https://truthailabs.com), [Truth Consulting](https://ask.truthailabs.com),
[Fun Live](https://funlive.io).

## Structure

```
index.html        the whole site: Chinese copy + English in data-en attributes
assets/style.css  styles (light + dark, responsive)
assets/site.js    language switch + mobile menu
assets/licenses/  business licence + HK certificate of incorporation
assets/logos/     product logos: TruthAI, Truth Consulting, Fun Live
favicon.svg
```

One HTML file. Chinese is in the markup; English lives in `data-en`
(`data-en-html` for headings with line breaks, `data-en-alt` for image alt text).
The `EN` / `中文` button swaps the page in place and remembers the choice in
`localStorage`. No build step, no framework, no dependencies.

## Run locally

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Deploy (Cloudflare Workers)

`wrangler.jsonc` serves the site as static assets straight from the repo root;
`.assetsignore` keeps git metadata, the README, config and build output out of
the upload. There is no build step, so the Cloudflare dashboard build just runs
`npx wrangler deploy`. Every push to `main` also runs
`.github/workflows/deploy.yml`, which deploys with Wrangler. The `prod` GitHub
environment needs `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.

## Editing

- Chinese copy: `index.html`
- English copy: the `data-en` attributes next to it
- Colours and layout: `assets/style.css`
- Company details / certificate images: the `#governance` section

When updating a certificate image, replace the file in `assets/licenses/` and
keep the filename, or update the `src` in `index.html`.
