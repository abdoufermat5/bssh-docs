'use client';

import { useState } from 'react';
import { Layers, Pin, Search, Shield, Terminal, Users } from 'lucide-react';
import { CanvasMock } from './canvas-mock';
import { TerminalMock } from './terminal-mock';
import { AiJailMock } from './ai-jail-mock';
import { PairOpsMock } from './pair-ops-mock';

const TABS = [
  { id: 'canvas', label: 'Spatial Canvas', badge: 'Topology + Radar', icon: Layers },
  { id: 'focus', label: 'Terminal Focus', badge: 'Splits + OSC 133', icon: Terminal },
  { id: 'ai', label: 'AI Jail', badge: '22 MCP Tools', icon: Shield },
  { id: 'pair', label: 'Pair Ops & Teams', badge: 'E2E Encrypted', icon: Users },
] as const;

type TabId = (typeof TABS)[number]['id'];

const DOCK_ITEMS = ['Canvas', 'Fleet', 'Files', 'Tunnels', 'Snippets', 'AI Jail', 'Trust', 'Replay'];

export function WorkstationShowcase() {
  const [tab, setTab] = useState<TabId>('canvas');

  return (
    <div className="mx-auto w-full max-w-5xl">
      {/* Mode Switcher */}
      <div
        role="tablist"
        aria-label="Bayesian SSH v3 Workstation Views"
        className="mb-4 flex flex-wrap items-center justify-center gap-2"
      >
        {TABS.map((item) => {
          const Icon = item.icon;
          const active = item.id === tab;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item.id)}
              className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition-all ${
                active
                  ? 'border-[var(--color-bssh-sage)] bg-[var(--color-bssh-sage-soft)] text-fd-foreground'
                  : 'border-fd-border bg-fd-card text-fd-muted-foreground hover:text-fd-foreground'
              }`}
            >
              <Icon className="size-3.5 text-[var(--color-bssh-sage)]" aria-hidden="true" />
              <span>{item.label}</span>
              <span className="hidden rounded bg-fd-secondary px-1.5 py-0.5 font-mono text-[10px] text-fd-muted-foreground sm:inline">
                {item.badge}
              </span>
            </button>
          );
        })}
      </div>

      {/* Native GPUI Workstation Frame (Aether Night) */}
      <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#090B0F] text-[#ECEFF4] shadow-2xl">
        {/* Top 3-Island Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#0C0F15] px-3.5 py-2.5 text-xs">
          {/* Brand Island */}
          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-[#11151C] px-3 py-1">
            <span className="size-2 rounded-full bg-[#67A89E]" />
            <span className="font-display font-semibold tracking-tight">bssh</span>
            <span className="rounded bg-white/8 px-1.5 py-0.5 font-mono text-[10px] text-[#9ED4CB]">
              prod-eu
            </span>
          </div>

          {/* Spotlight Island */}
          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-[#11151C] px-3 py-1 font-mono text-[11px] text-[#96A0B3]">
            <Search className="size-3 text-[#67A89E]" aria-hidden="true" />
            <span>Search hosts, actions, workspaces…</span>
            <kbd className="rounded border border-white/15 bg-white/5 px-1.5 py-0.5 text-[10px] text-[#ECEFF4]">
              ^K
            </kbd>
          </div>

          {/* Telemetry & PQC Island */}
          <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-[#11151C] px-3 py-1 font-mono text-[10px] md:flex">
            <span className="text-[#9ED4CB]">PQC 94%</span>
            <span className="text-white/20">|</span>
            <span className="text-[#86EFAC]">Vault Unlocked</span>
            <span className="text-white/20">|</span>
            <span className="text-[#96A0B3]">Aether Night</span>
          </div>
        </div>

        {/* Active Stage */}
        <div role="tabpanel" className="min-h-[270px]">
          {tab === 'canvas' && <CanvasMock />}
          {tab === 'focus' && <TerminalMock />}
          {tab === 'ai' && <AiJailMock />}
          {tab === 'pair' && <PairOpsMock />}
        </div>

        {/* Customizable Floating Dock */}
        <div className="flex items-center justify-center border-t border-white/8 bg-[#0B0E14] px-3 py-2.5">
          <div className="flex flex-wrap items-center justify-center gap-1 rounded-full border border-white/12 bg-[#11151C]/95 px-2.5 py-1.5 font-mono text-[10.5px]">
            {DOCK_ITEMS.map((item) => {
              const highlighted =
                (tab === 'canvas' && item === 'Canvas') ||
                (tab === 'ai' && item === 'AI Jail') ||
                (tab === 'pair' && item === 'Trust');
              return (
                <span
                  key={item}
                  className={`rounded-full px-2.5 py-1 ${
                    highlighted
                      ? 'bg-[#67A89E]/20 font-semibold text-[#B8E0D9]'
                      : 'text-[#96A0B3]'
                  }`}
                >
                  {item}
                </span>
              );
            })}
            <span className="mx-1 h-3 w-px bg-white/15" aria-hidden="true" />
            <span className="inline-flex items-center gap-1 rounded-full bg-white/6 px-2 py-1 text-[#ECEFF4]">
              <Pin className="size-2.5 text-[#67A89E]" aria-hidden="true" />
              Operator
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
