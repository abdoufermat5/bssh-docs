# Contributing to Bayesian SSH Docs

## Local Setup

```bash
npm install
npm run dev
```

## Content Guidelines

1. **Keep it concise and scannable**: Each topic lives in one focused page under `content/docs/en/`.
2. **Maintain 4-locale parity**: Every page added or renamed under `content/docs/en/` must have a matching path in `fr/`, `es/`, and `zh-cn/`. Run `npm run check:locales` to verify.
3. **Preserve CLI & technical names**: Keep `bssh`, `bayesian-ssh-gpui`, `bssh-mux`, `Spatial Canvas`, `Floating Dock`, `bssh AI`, `bssh Teams`, `Pair Ops`, `Landlock`, `MCP`, and `ML-KEM-768` consistent across all locales.
4. **Verify before opening a PR**: Run `npm run typecheck && npm run build`.
