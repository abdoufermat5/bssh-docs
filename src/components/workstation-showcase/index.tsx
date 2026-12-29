'use client';

import { useState } from 'react';
import { CanvasMock } from './canvas-mock';
import { TerminalMock } from './terminal-mock';
import { AiJailMock } from './ai-jail-mock';
import { PairOpsMock } from './pair-ops-mock';

const TABS = [
  { id: 'canvas', label: 'Spatial Canvas' },
  { id: 'focus', label: 'Terminal Focus' },
  { id: 'ai', label: 'AI Jail' },
  { id: 'pair', label: 'Pair Ops' },
] as const;

type TabId = (typeof TABS)[number]['id'];

const DOCK_ITEMS = ['Canvas', 'Fleet', 'Files', 'Tunnels', 'Snippets', 'AI Jail', 'Trust', 'Replay'];

export function WorkstationShowcase() {
  const [tab, setTab] = useState<TabId>('canvas');

  return (
    <div className="mx-auto w-full max-w-5xl">
      {/* Quiet underline view switcher */}
      <div
        role="tablist"
        aria-label="Bayesian SSH v3 Workstation Views"
        className="mb-5 flex items-center justify-center gap-6 overflow-x-auto"
      >
        {TABS.map((item) => {
          const active = item.id === tab;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item.id)}
              className={`relative shrink-0 cursor-pointer pb-2 text-[0.8125rem] font-medium transition-colors ${
                active
                  ? 'text-fd-foreground'
                  : 'text-fd-muted-foreground hover:text-fd-foreground'
              }`}
            >
              {item.label}
              {active && (
                <span className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[var(--color-bssh-sage)]" />
              )}
            </button>
          );
        })}
      </div>

      {/* Native GPUI Workstation Frame (Frosted Aether Night) */}
      <div className="bssh-glass-dark overflow-hidden rounded-2xl text-[#eaeef4]">
        {/* Minimal frosted top bar */}
        <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] bg-white/[0.025] px-4 py-2.5 text-xs">
          <div className="flex items-center gap-2.5">
            <span className="size-1.5 rounded-full bg-[#67A89E]" />
            <span className="font-semibold tracking-tight text-[#eaeef4]">bssh</span>
            <span className="font-mono text-[11px] text-[#7f8a9b]">prod-eu</span>
          </div>

          <div className="hidden items-center gap-2 font-mono text-[11px] text-[#7f8a9b] sm:flex">
            <span>Search hosts, actions…</span>
            <kbd className="rounded border border-white/10 px-1.5 py-0.5 text-[10px] text-[#cfd7e3]">
              ^K
            </kbd>
          </div>

          <div className="flex items-center gap-3 font-mono text-[10.5px] text-[#7f8a9b]">
            <span className="text-[#9ED4CB]">PQC 94%</span>
            <span className="hidden text-white/15 md:inline">|</span>
            <span className="hidden md:inline">Aether Night</span>
          </div>
        </div>

        {/* Active Stage with smooth enter transition */}
        <div key={tab} role="tabpanel" className="bssh-panel-in min-h-[268px]">
          {tab === 'canvas' && <CanvasMock />}
          {tab === 'focus' && <TerminalMock />}
          {tab === 'ai' && <AiJailMock />}
          {tab === 'pair' && <PairOpsMock />}
        </div>

        {/* Floating frosted glass dock */}
        <div className="flex items-center justify-center border-t border-white/[0.07] bg-white/[0.015] px-4 py-3">
          <div className="bssh-glass-pill flex flex-wrap items-center justify-center gap-1 rounded-full px-2 py-1 font-mono text-[10.5px]">
            {DOCK_ITEMS.map((item) => {
              const highlighted =
                (tab === 'canvas' && item === 'Canvas') ||
                (tab === 'ai' && item === 'AI Jail') ||
                (tab === 'pair' && item === 'Trust');
              return (
                <span
                  key={item}
                  className={`rounded-md px-2.5 py-1 transition-colors ${
                    highlighted
                      ? 'bg-[#67A89E]/16 font-medium text-[#b8e0d9]'
                      : 'text-[#7c8798]'
                  }`}
                >
                  {item}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
