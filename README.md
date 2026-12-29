# MAS RegTech & Policy-Mapping

Institutional website and product demonstration for Singapore Payment Services Act regulatory intelligence.

The hosted site presents:

- 98 verified `mas.gov.sg` records (`data/live_poll_sample.json`)
- 5 verified 2026 impact memos with 34 verbatim MAS snippets (`data/sample_impact_memos.json`)
- 13-row **SYNTHETIC DEMO POLICY** mapping matrix (`data/sample_policy_mapping.json`)

The unpaid design-partner beta form validates in the browser and produces a copyable or downloadable request summary. The site stores no form submissions on a server.

Informational regulatory workflow output only — not legal advice. Human MLRO / Compliance Officer verification and sign-off required before acting.

This repository publishes a static export to GitHub Pages. There is no application server and no database.

## Public site

https://jameschen0328.github.io/mas-regtech/

GitHub Pages project URLs use the repository name and are case-sensitive. For `https://jameschen0328.github.io/mas-regtech/` the repository must be named `mas-regtech`.

To publish:

1. Rename the repository to `mas-regtech` if GitHub currently shows `MAS-RegTech`.
2. Open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Re-run the **Deploy GitHub Pages** workflow, or push to `main`.

## Run locally

```bash
npm install
npm run dev
```

Open http://127.0.0.1:43123/mas-regtech/

## Static export

```bash
npm ci
npm run build
```

The export is written to `out/` and is deployed by `.github/workflows/pages.yml`.

## Data fidelity

The JSON files in `data/` and `public/data/` are byte-identical copies of the verified source artifacts. Do not edit regulatory text, counts, hashes, or binding-status values.
