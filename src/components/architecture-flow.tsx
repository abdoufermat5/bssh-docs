export function ArchitectureFlow({ variant }: { variant: 'ai' | 'teams' }) {
  const nodes =
    variant === 'teams'
      ? [
          {
            num: '01',
            title: 'Your Device',
            meta: 'Local keys',
            detail: 'X25519 + ML-KEM-768 hybrid wrapping & Ed25519 signing.',
          },
          {
            num: '02',
            title: 'Zero-Knowledge Relay',
            meta: 'Ciphertext only',
            detail: 'Stores encrypted vaults, signed audit entries & blind Pair Ops frames.',
          },
          {
            num: '03',
            title: 'Verified Teammates',
            meta: 'Out-of-band TOFU',
            detail: 'Pin admin fingerprint once, unwrap vault & join AES-256-GCM Pair Ops.',
          },
        ]
      : [
          {
            num: '01',
            title: 'MCP Agent',
            meta: '22 tools',
            detail: 'Claude Code, Codex, Cursor, VS Code, omp, Antigravity — zero key access.',
          },
          {
            num: '02',
            title: 'Policy & Landlock Jail',
            meta: 'AST + RBAC',
            detail: 'Shell AST analyzer allows read-only checks; mutations wait for approval.',
          },
          {
            num: '03',
            title: 'Live Handoff & Audit',
            meta: 'Signed log',
            detail: 'Watch live output, take over the PTY in one click, retain signed transcripts.',
          },
        ];

  return (
    <div className="my-8 grid grid-cols-1 gap-8 border-t border-[var(--color-bssh-hairline)] pt-7 md:grid-cols-3">
      {nodes.map((node) => (
        <div key={node.num} className="flex flex-col gap-1.5">
          <div className="flex items-baseline justify-between gap-2 font-mono text-[11px]">
            <span className="text-[var(--color-bssh-sage)]">{node.num}</span>
            <span className="text-fd-muted-foreground">{node.meta}</span>
          </div>
          <h4 className="mt-1 text-[0.95rem] font-semibold tracking-tight text-fd-foreground">
            {node.title}
          </h4>
          <p className="text-[0.84rem] leading-relaxed text-fd-muted-foreground">{node.detail}</p>
        </div>
      ))}
    </div>
  );
}
