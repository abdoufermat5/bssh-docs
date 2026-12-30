'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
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
    setTimeout(() => {
      if (style.parentNode) {
        style.parentNode.removeChild(style);
      }
    }, 1);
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
  const hydratedRef = useRef(false);
  const suppressTransitionsRef = useRef(false);

  const applyTheme = useCallback(
    (next: string, suppressTransitions: boolean) => {
      const resolved = next === 'system' && enableSystem ? getSystemTheme() : next;
      const root = document.documentElement;
      const attrs = Array.isArray(attribute) ? attribute : [attribute];

      let needsUpdate = false;
      for (const attr of attrs) {
        if (attr === 'class') {
          const hasExpected = !resolved || root.classList.contains(resolved);
          const hasStale = themes.some((t) => t !== resolved && root.classList.contains(t));
          if (!hasExpected || hasStale) {
            needsUpdate = true;
            break;
          }
        } else if (attr.startsWith('data-')) {
          const current = root.getAttribute(attr);
          if ((resolved || null) !== current) {
            needsUpdate = true;
            break;
          }
        }
      }
      if (
        !needsUpdate &&
        enableColorScheme &&
        (resolved === 'light' || resolved === 'dark') &&
        root.style.colorScheme !== resolved
      ) {
        needsUpdate = true;
      }

      if (!needsUpdate) return;

      const cleanup =
        suppressTransitions && disableTransitionOnChange
          ? disableTransitionsTemporarily()
          : null;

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

  // Hydrate persisted preference on mount before applying any DOM mutations
  // so we never flash defaultTheme ('dark') over a stored 'light' preference
  // and never force a style reflow on initial hydration.
  useEffect(() => {
    const sys = getSystemTheme();
    setSystemTheme(sys);

    let initial = defaultTheme;
    try {
      const stored = localStorage.getItem(storageKey);
      if (stored) {
        initial = stored;
        setThemeState(stored);
      }
    } catch {
      // Storage unavailable
    }

    hydratedRef.current = true;
    applyTheme(forcedTheme ?? initial, false);
  }, [applyTheme, defaultTheme, forcedTheme, storageKey]);

  useEffect(() => {
    const mq = window.matchMedia(MEDIA);
    const onChange = () => {
      const sys = mq.matches ? 'dark' : 'light';
      setSystemTheme(sys);
      if (theme === 'system' && enableSystem && !forcedTheme) {
        applyTheme('system', true);
      }
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [applyTheme, enableSystem, forcedTheme, theme]);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === storageKey) {
        suppressTransitionsRef.current = true;
        setThemeState(e.newValue ?? defaultTheme);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [defaultTheme, storageKey]);

  useEffect(() => {
    if (!hydratedRef.current) return;
    const suppress = suppressTransitionsRef.current;
    suppressTransitionsRef.current = false;
    applyTheme(forcedTheme ?? theme, suppress);
  }, [applyTheme, forcedTheme, theme]);

  const setTheme = useCallback(
    (value: string | ((prev: string) => string)) => {
      suppressTransitionsRef.current = true;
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
