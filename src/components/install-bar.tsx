'use client';

import { useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';

interface InstallOption {
  id: string;
  label: string;
  cmd: string;
  note: string;
}

const OPTIONS: InstallOption[] = [
  {
    id: 'curl',
    label: 'Install script',
    cmd: 'curl -fsSL https://bssh.abdoufermat.dev/install.sh | bash',
    note: 'Installs bssh CLI, bayesian-ssh-gpui workstation, and bssh-mux with Sigstore verification. Pass -s -- --no-gui for servers.',
  },
  {
    id: 'apt',
    label: 'Debian / Ubuntu',
    cmd: 'curl -fsSL https://bssh.abdoufermat.dev/bssh.gpg | sudo tee /usr/share/keyrings/bssh.gpg >/dev/null && echo "deb [signed-by=/usr/share/keyrings/bssh.gpg] https://bssh.abdoufermat.dev/apt stable main" | sudo tee /etc/apt/sources.list.d/bssh.list && sudo apt update && sudo apt install bayesian-ssh',
    note: 'Signed APT repository. Use bayesian-ssh-cli on headless servers.',
  },
  {
    id: 'dnf',
    label: 'Fedora / RHEL',
    cmd: 'sudo dnf config-manager addrepo --from-repofile=https://bssh.abdoufermat.dev/rpm/bssh.repo && sudo dnf install bayesian-ssh',
    note: 'Signed RPM repository for Fedora, RHEL 9+, Rocky, and AlmaLinux.',
  },
  {
    id: 'snap',
    label: 'Snap',
    cmd: 'sudo snap install bayesian-ssh && sudo snap connect bayesian-ssh:ssh-keys',
    note: 'Strict confinement on core24 (amd64 & arm64).',
  },
  {
    id: 'source',
    label: 'From source',
    cmd: 'git clone https://github.com/abdoufermat5/bayesian-ssh.git && cd bayesian-ssh && make release && make install',
    note: 'Pure Rust workspace (Rust 1.85+). Zero Node.js or WebKit dependencies.',
  },
];

export function InstallBar({ compact = false }: { compact?: boolean }) {
  const [active, setActive] = useState<string>('curl');
  const [copied, setCopied] = useState(false);

  const current = OPTIONS.find((o) => o.id === active) ?? OPTIONS[0];

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(current.cmd);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable in restricted context
    }
  }

  return (
    <div className={compact ? 'my-4' : 'mx-auto w-full max-w-3xl'}>
      <div className="overflow-hidden rounded-xl border border-fd-border bg-fd-card shadow-sm">
        <div
          role="tablist"
          aria-label="Installation methods"
          className="flex flex-wrap items-center gap-1 border-b border-fd-border bg-fd-muted/60 px-2.5 py-2"
        >
          {OPTIONS.map((opt) => {
            const selected = opt.id === active;
            return (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => {
                  setActive(opt.id);
                  setCopied(false);
                }}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  selected
                    ? 'bg-fd-background text-fd-foreground shadow-xs ring-1 ring-fd-border'
                    : 'text-fd-muted-foreground hover:text-fd-foreground'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3 px-4 py-3.5">
          <Terminal className="size-4 shrink-0 text-[var(--color-bssh-sage)]" aria-hidden="true" />
          <code className="flex-1 overflow-x-auto whitespace-nowrap font-mono text-[0.8125rem] text-fd-foreground">
            {current.cmd}
          </code>
          <button
            type="button"
            onClick={handleCopy}
            aria-label={copied ? 'Copied command' : 'Copy install command'}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-fd-border bg-fd-secondary px-2.5 py-1.5 text-xs font-medium text-fd-foreground transition-colors hover:bg-fd-accent"
          >
            {copied ? (
              <>
                <Check className="size-3.5 text-[var(--color-bssh-ok)]" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="size-3.5 text-fd-muted-foreground" aria-hidden="true" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        <div className="border-t border-fd-border bg-fd-muted/30 px-4 py-2 text-xs text-fd-muted-foreground">
          {current.note}
        </div>
      </div>
    </div>
  );
}
