'use client';

import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import type { Locale } from '@/lib/i18n';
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

const TABLIST_ARIA_LABEL: Record<Locale, string> = {
  en: 'Bayesian SSH v3 Workstation Views',
  fr: 'Vues de la station de travail Bayesian SSH v3',
  es: 'Vistas de la estación de trabajo Bayesian SSH v3',
  'zh-cn': 'Bayesian SSH v3 工作站视图',
};

export function WorkstationShowcase({ locale = 'en' }: { locale?: Locale }) {
  const baseId = useId();
  const [tab, setTab] = useState<TabId>('canvas');
  const containerRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let inView = true;
    let docVisible = document.visibilityState !== 'hidden';

    const syncPaused = () => {
      if (!inView || !docVisible) {
        el.dataset.paused = 'true';
      } else {
        delete el.dataset.paused;
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        if (!entry) return;
        inView = entry.isIntersecting;
        syncPaused();
      },
      { threshold: 0 },
    );
    observer.observe(el);

    const onVisibilityChange = () => {
      docVisible = document.visibilityState !== 'hidden';
      syncPaused();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  function handleTabKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number | null = null;
    if (e.key === 'ArrowRight') {
      nextIndex = (index + 1) % TABS.length;
    } else if (e.key === 'ArrowLeft') {
      nextIndex = (index - 1 + TABS.length) % TABS.length;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = TABS.length - 1;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      setTab(TABS[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  }

  const activeTabId = `${baseId}-tab-${tab}`;
  const activePanelId = `${baseId}-panel-${tab}`;

  return (
    <div ref={containerRef} className="mx-auto w-full max-w-5xl">
      {/* Quiet underline view switcher */}
      <div
        role="tablist"
        aria-label={TABLIST_ARIA_LABEL[locale] ?? TABLIST_ARIA_LABEL.en}
        className="mb-5 flex items-center justify-center gap-4 overflow-x-auto px-1 py-1 sm:gap-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {TABS.map((item, index) => {
          const active = item.id === tab;
          const tabId = `${baseId}-tab-${item.id}`;
          const panelId = `${baseId}-panel-${item.id}`;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              id={tabId}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls={panelId}
              tabIndex={active ? 0 : -1}
              onClick={() => setTab(item.id)}
              onKeyDown={(e) => handleTabKeyDown(e, index)}
              className={`relative inline-flex min-h-10 shrink-0 cursor-pointer items-center rounded-md px-1.5 py-2 text-[0.8125rem] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fd-ring ${
                active
                  ? 'text-fd-foreground'
                  : 'text-fd-muted-foreground hover:text-fd-foreground'
              }`}
            >
              {item.label}
              {active && (
                <span className="absolute inset-x-1.5 bottom-0.5 h-[1.5px] bg-[var(--color-bssh-sage)]" />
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
        <div
          key={tab}
          id={activePanelId}
          role="tabpanel"
          aria-labelledby={activeTabId}
          tabIndex={0}
          className="bssh-panel-in min-h-[268px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-fd-ring"
        >
          {tab === 'canvas' && <CanvasMock locale={locale} />}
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
