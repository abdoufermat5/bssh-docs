import { Cpu, KeyRound, Lock, ShieldCheck, Terminal, Users } from 'lucide-react';

export function ArchitectureFlow({ variant }: { variant: 'ai' | 'teams' }) {
  if (variant === 'teams') {
    const nodes = [
      {
        icon: KeyRound,
        title: 'Your Device',
        badge: 'Local keys',
        detail: 'X25519 + ML-KEM-768 hybrid wrapping & Ed25519 signing',
      },
      {
        icon: Lock,
        title: 'Zero-Knowledge Relay',
        badge: 'Ciphertext only',
        detail: 'Stores encrypted vaults, signed audit entries & blind Pair Ops WS frames',
      },
      {
        icon: Users,
        title: 'Verified Teammates',
        badge: 'Out-of-band TOFU',
        detail: 'Pin admin fingerprint once, unwrap team vault & join AES-256-GCM Pair Ops',
      },
    ];

    return (
      <div className="my-6 grid grid-cols-1 gap-3 md:grid-cols-3">
        {nodes.map((node, i) => {
          const Icon = node.icon;
          return (
            <div
              key={node.title}
              className="relative flex flex-col gap-2 rounded-xl border border-fd-border bg-fd-card p-4"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex size-8 items-center justify-center rounded-lg bg-[var(--color-bssh-sage-soft)] text-[var(--color-bssh-sage)]">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <span className="rounded-full border border-fd-border bg-fd-secondary px-2 py-0.5 font-mono text-[10px] text-fd-muted-foreground">
                  {i + 1}. {node.badge}
                </span>
              </div>
              <h4 className="mt-1 text-sm font-semibold text-fd-foreground">{node.title}</h4>
              <p className="text-xs leading-relaxed text-fd-muted-foreground">{node.detail}</p>
            </div>
          );
        })}
      </div>
    );
  }

  const aiNodes = [
    {
      icon: Cpu,
      title: 'MCP Agent',
      badge: '22 tools',
      detail: 'Claude Code, Codex, Cursor, VS Code, omp, Antigravity — zero key access',
    },
    {
      icon: ShieldCheck,
      title: 'Policy & Landlock Jail',
      badge: 'AST + RBAC',
      detail: 'Shell AST analyzer allows read-only checks; mutations require explicit approval',
    },
    {
      icon: Terminal,
      title: 'Live Handoff & Audit',
      badge: 'GPUI + Signed',
      detail: 'Watch live output in AI Jail, take over the PTY in 1 click, keep signed transcripts',
    },
  ];

  return (
    <div className="my-6 grid grid-cols-1 gap-3 md:grid-cols-3">
      {aiNodes.map((node, i) => {
        const Icon = node.icon;
        return (
          <div
            key={node.title}
            className="flex flex-col gap-2 rounded-xl border border-fd-border bg-fd-card p-4"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex size-8 items-center justify-center rounded-lg bg-[var(--color-bssh-sage-soft)] text-[var(--color-bssh-sage)]">
                <Icon className="size-4" aria-hidden="true" />
              </span>
              <span className="rounded-full border border-fd-border bg-fd-secondary px-2 py-0.5 font-mono text-[10px] text-fd-muted-foreground">
                {i + 1}. {node.badge}
              </span>
            </div>
            <h4 className="mt-1 text-sm font-semibold text-fd-foreground">{node.title}</h4>
            <p className="text-xs leading-relaxed text-fd-muted-foreground">{node.detail}</p>
          </div>
        );
      })}
    </div>
  );
}
