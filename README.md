# Bayesian SSH Documentation

Source of **[bssh.abdoufermat.dev](https://bssh.abdoufermat.dev)** — streamlined v3 documentation for Bayesian SSH (CLI, native GPUI Spatial Workstation, `bssh AI`, and `bssh Teams`), in English, French, Spanish, and Simplified Chinese.

Built with **[Fumadocs](https://fumadocs.dev)** + **Next.js 16 (static export)** + **Tailwind CSS v4**, styled with the v3 **Aether Night** / **Atelier Porcelain** design tokens.

```bash
npm install
npm run dev           # http://localhost:3000
npm run typecheck     # TypeScript check
npm run build         # static export to out/ + locale parity check
```

Requires Node 22+ (see `.nvmrc`).

## Structure

- `content/docs/{en,fr,es,zh-cn}/` — 16 streamlined MDX documentation pages per locale
- `src/app/[lang]/page.tsx` — v3 Aether Night landing page with interactive GPUI showcases
- `src/app/[lang]/docs/[[...slug]]/page.tsx` — Fumadocs MDX renderer
- `src/app/api/search/route.ts` — build-time static search index (`zbsearch`)
- `src/components/` — `InstallBar`, `WorkstationShowcase`, `ArchitectureFlow`, `StaticSearchDialog`

## Deploying

[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) exports the static site to `out/`, verifies `install.sh` and `bssh-repo.tar.gz` from the latest `bayesian-ssh` release via Sigstore `cosign`, publishes `/install.sh`, `/apt`, `/rpm`, `/bssh.asc`, `/bssh.gpg`, and `CNAME`, and deploys to GitHub Pages.
