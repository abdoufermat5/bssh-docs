'use client';

import { Monitor, Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useSyncExternalStore } from 'react';
import { flushSync } from 'react-dom';
import { useI18n } from 'fumadocs-ui/contexts/i18n';
import type { ThemeSwitchProps } from 'fumadocs-ui/layouts/shared/slots/theme-switch';
import type { Locale } from '@/lib/i18n';

const noop = () => () => {};

const LABELS: Record<
  Locale,
  { toggle: string; group: string; light: string; dark: string; system: string }
> = {
  en: {
    toggle: 'Toggle Theme',
    group: 'Theme',
    light: 'Light',
    dark: 'Dark',
    system: 'System',
  },
  fr: {
    toggle: 'Changer de thème',
    group: 'Thème',
    light: 'Clair',
    dark: 'Sombre',
    system: 'Système',
  },
  es: {
    toggle: 'Cambiar tema',
    group: 'Tema',
    light: 'Claro',
    dark: 'Oscuro',
    system: 'Sistema',
  },
  'zh-cn': {
    toggle: '切换主题',
    group: '主题',
    light: '浅色',
    dark: '深色',
    system: '系统',
  },
};

export function AccessibleThemeSwitch({
  className = '',
  mode = 'light-dark',
  ...props
}: ThemeSwitchProps) {
  const { setTheme, theme, resolvedTheme } = useTheme();
  const { locale } = useI18n();
  const mounted = useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );

  const l = LABELS[(locale && locale in LABELS ? locale : 'en') as Locale];

  const handleThemeChange = (nextTheme: string) => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced && typeof document !== 'undefined' && 'startViewTransition' in document) {
      const doc = document as Document & {
        startViewTransition?: (cb: () => void) => void;
      };
      if (doc.startViewTransition) {
        doc.startViewTransition(() => flushSync(() => setTheme(nextTheme)));
        return;
      }
    }
    setTheme(nextTheme);
  };

  const container = `inline-flex items-center rounded-full border p-1 *:rounded-full ${className}`;

  if (mode === 'light-dark') {
    const value = mounted ? resolvedTheme : null;
    const isDark = value === 'dark';

    return (
      <button
        type="button"
        className={`${container} cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fd-ring focus-visible:ring-offset-2 focus-visible:ring-offset-fd-background`}
        aria-label={l.toggle}
        aria-pressed={mounted ? isDark : undefined}
        onClick={() => handleThemeChange(value === 'light' ? 'dark' : 'light')}
        data-theme-toggle=""
      >
        <Sun
          aria-hidden="true"
          fill="currentColor"
          className={`size-6.5 p-1.5 ${
            value === 'light'
              ? 'bg-fd-accent text-fd-accent-foreground'
              : 'text-fd-muted-foreground'
          }`}
        />
        <Moon
          aria-hidden="true"
          fill="currentColor"
          className={`size-6.5 p-1.5 ${
            value === 'dark'
              ? 'bg-fd-accent text-fd-accent-foreground'
              : 'text-fd-muted-foreground'
          }`}
        />
      </button>
    );
  }

  const value = mounted ? theme : null;
  const options = [
    { key: 'light', label: l.light, Icon: Sun },
    { key: 'dark', label: l.dark, Icon: Moon },
    { key: 'system', label: l.system, Icon: Monitor },
  ] as const;

  return (
    <div
      role="group"
      aria-label={l.group}
      className={container}
      data-theme-toggle=""
      {...props}
    >
      {options.map(({ key, label, Icon }) => {
        const active = value === key;
        return (
          <button
            key={key}
            type="button"
            aria-label={label}
            aria-pressed={mounted ? active : undefined}
            className={`size-6.5 cursor-pointer p-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fd-ring ${
              active
                ? 'bg-fd-accent text-fd-accent-foreground'
                : 'text-fd-muted-foreground hover:text-fd-foreground'
            }`}
            onClick={() => handleThemeChange(key)}
          >
            <Icon aria-hidden="true" className="size-full" fill="currentColor" />
          </button>
        );
      })}
    </div>
  );
}
