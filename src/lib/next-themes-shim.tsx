'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export interface UseThemeProps {
  themes: string[];
  forcedTheme?: string;
  setTheme: (theme: string | ((prev: string) => string)) => void;
  theme?: string;
  resolvedTheme?: string;
  systemTheme?: 'dark' | 'light';
}

export interface ThemeProviderProps {
  children?: ReactNode;
  attribute?: string | string[];
  defaultTheme?: string;
  enableSystem?: boolean;
  enableColorScheme?: boolean;
  disableTransitionOnChange?: boolean;
  forcedTheme?: string;
  storageKey?: string;
  themes?: string[];
}

const MEDIA = '(prefers-color-scheme: dark)';
const DEFAULT_THEMES = ['light', 'dark'];
const ThemeContext = createContext<UseThemeProps | undefined>(undefined);

const FALLBACK: UseThemeProps = {
  setTheme: () => {},
  themes: [],
};

export function useTheme(): UseThemeProps {
  return useContext(ThemeContext) ?? FALLBACK;
}

function getSystemTheme(): 'dark' | 'light' {
  if (typeof window === 'undefined') return 'dark';
  return window.matchMedia(MEDIA).matches ? 'dark' : 'light';
}

function disableTransitionsTemporarily() {
  const style = document.createElement('style');
  style.appendChild(
    document.createTextNode(
      '*,*::before,*::after{-webkit-transition:none!important;transition:none!important}',
    ),
  );
  document.head.appendChild(style);
  return () => {
    window.getComputedStyle(document.body);
    setTimeout(() => document.head.removeChild(style), 1);
  };
}

export function ThemeProvider({
  children,
  attribute = 'class',
  defaultTheme = 'dark',
  enableSystem = true,
  enableColorScheme = true,
  disableTransitionOnChange = true,
  forcedTheme,
  storageKey = 'theme',
  themes = DEFAULT_THEMES,
}: ThemeProviderProps) {
  const existing = useContext(ThemeContext);
  if (existing) return <>{children}</>;

  return (
    <ThemeProviderInner
      attribute={attribute}
      defaultTheme={defaultTheme}
      enableSystem={enableSystem}
      enableColorScheme={enableColorScheme}
      disableTransitionOnChange={disableTransitionOnChange}
      forcedTheme={forcedTheme}
      storageKey={storageKey}
      themes={themes}
    >
      {children}
    </ThemeProviderInner>
  );
}

function ThemeProviderInner({
  children,
  attribute = 'class',
  defaultTheme = 'dark',
  enableSystem = true,
  enableColorScheme = true,
  disableTransitionOnChange = true,
  forcedTheme,
  storageKey = 'theme',
  themes = DEFAULT_THEMES,
}: ThemeProviderProps) {
  const [theme, setThemeState] = useState<string>(defaultTheme);
  const [systemTheme, setSystemTheme] = useState<'dark' | 'light'>('dark');

  const applyTheme = useCallback(
    (next: string) => {
      const resolved = next === 'system' && enableSystem ? getSystemTheme() : next;
      const cleanup = disableTransitionOnChange ? disableTransitionsTemporarily() : null;
      const root = document.documentElement;
      const attrs = Array.isArray(attribute) ? attribute : [attribute];

      for (const attr of attrs) {
        if (attr === 'class') {
          root.classList.remove(...themes);
          if (resolved) root.classList.add(resolved);
        } else if (attr.startsWith('data-')) {
          if (resolved) root.setAttribute(attr, resolved);
          else root.removeAttribute(attr);
        }
      }

      if (enableColorScheme && (resolved === 'light' || resolved === 'dark')) {
        root.style.colorScheme = resolved;
      }
      cleanup?.();
    },
    [attribute, disableTransitionOnChange, enableColorScheme, enableSystem, themes],
  );

  // Hydrate persisted preference on mount (no SSR/client mismatch, no <script> tag in client tree)
  useEffect(() => {
    setSystemTheme(getSystemTheme());
    try {
      const stored = localStorage.getItem(storageKey);
      if (stored) {
        setThemeState(stored);
      }
    } catch {
      // Storage unavailable
    }
  }, [storageKey]);

  useEffect(() => {
    const mq = window.matchMedia(MEDIA);
    const onChange = () => {
      const sys = mq.matches ? 'dark' : 'light';
      setSystemTheme(sys);
      if (theme === 'system' && enableSystem && !forcedTheme) {
        applyTheme('system');
      }
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [applyTheme, enableSystem, forcedTheme, theme]);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === storageKey) {
        setThemeState(e.newValue ?? defaultTheme);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [defaultTheme, storageKey]);

  useEffect(() => {
    applyTheme(forcedTheme ?? theme);
  }, [applyTheme, forcedTheme, theme]);

  const setTheme = useCallback(
    (value: string | ((prev: string) => string)) => {
      setThemeState((prev) => {
        const next = typeof value === 'function' ? value(prev) : value;
        try {
          localStorage.setItem(storageKey, next);
        } catch {
          // Storage unavailable
        }
        return next;
      });
    },
    [storageKey],
  );

  const value = useMemo<UseThemeProps>(
    () => ({
      theme,
      setTheme,
      forcedTheme,
      resolvedTheme: theme === 'system' ? systemTheme : theme,
      themes: enableSystem ? [...themes, 'system'] : themes,
      systemTheme: enableSystem ? systemTheme : undefined,
    }),
    [enableSystem, forcedTheme, setTheme, systemTheme, theme, themes],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
