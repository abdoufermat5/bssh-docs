'use client';

import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { Check, Copy } from 'lucide-react';
import type { Locale } from '@/lib/i18n';

interface InstallOption {
  id: string;
  label: string;
  cmd: string;
  note: Record<Locale, string>;
}

const OPTIONS: InstallOption[] = [
  {
    id: 'curl',
    label: 'curl',
    cmd: 'curl -fsSL https://bssh.abdoufermat.dev/install.sh | bash',
    note: {
      en: 'Installs bssh CLI, bayesian-ssh-gpui, and bssh-mux with Sigstore verification. Pass -s -- --no-gui for servers.',
      fr: 'Installe bssh, bayesian-ssh-gpui et bssh-mux avec vérification Sigstore. Ajoutez -s -- --no-gui sur serveur.',
      es: 'Instala bssh, bayesian-ssh-gpui y bssh-mux con verificación Sigstore. Usa -s -- --no-gui en servidores.',
      'zh-cn': '安装 bssh CLI、bayesian-ssh-gpui 与 bssh-mux（含 Sigstore 校验）。服务器可附加 -s -- --no-gui。',
    },
  },
  {
    id: 'apt',
    label: 'Debian / Ubuntu',
    cmd: 'curl -fsSL https://bssh.abdoufermat.dev/bssh.gpg | sudo tee /usr/share/keyrings/bssh.gpg >/dev/null && echo "deb [signed-by=/usr/share/keyrings/bssh.gpg] https://bssh.abdoufermat.dev/apt stable main" | sudo tee /etc/apt/sources.list.d/bssh.list && sudo apt update && sudo apt install bayesian-ssh',
    note: {
      en: 'Signed APT repository. Use bayesian-ssh-cli on headless servers.',
      fr: 'Dépôt APT signé. Utilisez bayesian-ssh-cli sur les serveurs sans interface graphique.',
      es: 'Repositorio APT firmado. Usa bayesian-ssh-cli en servidores sin entorno gráfico.',
      'zh-cn': '已签名 APT 源。无头服务器可安装 bayesian-ssh-cli。',
    },
  },
  {
    id: 'dnf',
    label: 'Fedora / RHEL',
    cmd: 'sudo dnf config-manager addrepo --from-repofile=https://bssh.abdoufermat.dev/rpm/bssh.repo && sudo dnf install bayesian-ssh',
    note: {
      en: 'Signed RPM repository for Fedora, RHEL 9+, Rocky, and AlmaLinux.',
      fr: 'Dépôt RPM signé pour Fedora, RHEL 9+, Rocky et AlmaLinux.',
      es: 'Repositorio RPM firmado para Fedora, RHEL 9+, Rocky y AlmaLinux.',
      'zh-cn': '适用于 Fedora、RHEL 9+、Rocky 与 AlmaLinux 的签名 RPM 源。',
    },
  },
  {
    id: 'snap',
    label: 'Snap',
    cmd: 'sudo snap install bayesian-ssh && sudo snap connect bayesian-ssh:ssh-keys',
    note: {
      en: 'Strict confinement on core24 (amd64 & arm64).',
      fr: 'Confinement strict sur core24 (amd64 et arm64).',
      es: 'Confinamiento estricto en core24 (amd64 y arm64).',
      'zh-cn': '基于 core24 的严格沙箱包（amd64 与 arm64）。',
    },
  },
  {
    id: 'source',
    label: 'Source',
    cmd: 'git clone https://github.com/abdoufermat5/bayesian-ssh.git && cd bayesian-ssh && make release && make install',
    note: {
      en: 'Pure Rust workspace (Rust 1.85+). Zero Node.js or WebKit dependencies.',
      fr: 'Workspace pur Rust (Rust 1.85+). Zéro dépendance Node.js ou WebKit.',
      es: 'Workspace puro Rust (Rust 1.85+). Sin dependencias de Node.js ni WebKit.',
      'zh-cn': '纯 Rust 工作区（Rust 1.85+），零 Node.js 或 WebKit 依赖。',
    },
  },
];

const UI_TEXT: Record<Locale, { copy: string; copied: string; label: string }> = {
  en: { copy: 'Copy', copied: 'Copied', label: 'Installation methods' },
  fr: { copy: 'Copier', copied: 'Copié', label: 'Méthodes d’installation' },
  es: { copy: 'Copiar', copied: 'Copiado', label: 'Métodos de instalación' },
  'zh-cn': { copy: '复制', copied: '已复制', label: '安装方式' },
};

export function InstallBar({
  compact = false,
  locale = 'en',
}: {
  compact?: boolean;
  locale?: Locale;
}) {
  const baseId = useId();
  const [active, setActive] = useState<string>('curl');
  const [copied, setCopied] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const current = OPTIONS.find((o) => o.id === active) ?? OPTIONS[0];
  const labels = UI_TEXT[locale] ?? UI_TEXT.en;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(current.cmd);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable in restricted context
    }
  }

  function handleTabKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number | null = null;
    if (e.key === 'ArrowRight') {
      nextIndex = (index + 1) % OPTIONS.length;
    } else if (e.key === 'ArrowLeft') {
      nextIndex = (index - 1 + OPTIONS.length) % OPTIONS.length;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = OPTIONS.length - 1;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      setActive(OPTIONS[nextIndex].id);
      setCopied(false);
      tabRefs.current[nextIndex]?.focus();
    }
  }

  const activeTabId = `${baseId}-tab-${current.id}`;
  const activePanelId = `${baseId}-panel-${current.id}`;

  return (
    <div className={compact ? 'my-5' : 'mx-auto w-full max-w-2xl'}>
      {/* Quiet underline tab bar */}
      <div
        role="tablist"
        aria-label={labels.label}
        className="-mx-1 flex items-center gap-4 overflow-x-auto border-b border-[var(--color-bssh-hairline)] px-1 py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {OPTIONS.map((opt, index) => {
          const selected = opt.id === active;
          const tabId = `${baseId}-tab-${opt.id}`;
          const panelId = `${baseId}-panel-${opt.id}`;
          return (
            <button
              key={opt.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              id={tabId}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={panelId}
              tabIndex={selected ? 0 : -1}
              onClick={() => {
                setActive(opt.id);
                setCopied(false);
              }}
              onKeyDown={(e) => handleTabKeyDown(e, index)}
              className={`relative inline-flex min-h-10 shrink-0 cursor-pointer items-center rounded-md px-1.5 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fd-ring ${
                selected
                  ? 'text-fd-foreground'
                  : 'text-fd-muted-foreground hover:text-fd-foreground'
              }`}
            >
              {opt.label}
              {selected && (
                <span className="absolute inset-x-1.5 -bottom-1 h-[1.5px] bg-[var(--color-bssh-sage)]" />
              )}
            </button>
          );
        })}
      </div>

      {/* Single calm frosted glass command line */}
      <div
        key={current.id}
        id={activePanelId}
        role="tabpanel"
        aria-labelledby={activeTabId}
        tabIndex={0}
        className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fd-ring rounded-xl"
      >
        <div className="bssh-glass bssh-panel-in mt-3 flex items-center gap-3 rounded-xl px-4 py-2.5">
          <span className="select-none font-mono text-xs text-[var(--color-bssh-sage)]">$</span>
          <code className="flex-1 overflow-x-auto whitespace-nowrap font-mono text-[0.8rem] text-fd-foreground">
            {current.cmd}
          </code>
          <button
            type="button"
            onClick={handleCopy}
            aria-label={copied ? labels.copied : labels.copy}
            className="inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-2 text-xs font-medium text-fd-muted-foreground transition-colors hover:bg-fd-muted hover:text-fd-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fd-ring"
          >
            {copied ? (
              <>
                <Check className="size-3.5 text-[var(--color-bssh-ok)]" aria-hidden="true" />
                <span className="text-[var(--color-bssh-ok)]">{labels.copied}</span>
              </>
            ) : (
              <>
                <Copy className="size-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">{labels.copy}</span>
              </>
            )}
          </button>
        </div>

        <p className="mt-2.5 text-center text-xs leading-relaxed text-fd-muted-foreground">
          {current.note[locale] ?? current.note.en}
        </p>
      </div>
    </div>
  );
}
