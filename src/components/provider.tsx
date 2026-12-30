'use client';

import dynamic from 'next/dynamic';
import { RootProvider } from 'fumadocs-ui/provider/next';
import type { I18nProviderProps } from 'fumadocs-ui/contexts/i18n';
import type { SharedProps } from 'fumadocs-ui/contexts/search';
import { useEffect, useState, type ReactNode } from 'react';

const StaticSearchDialog = dynamic(() => import('@/components/search-dialog'), {
  ssr: false,
});

function LazySearchDialog(props: SharedProps) {
  const [hasOpened, setHasOpened] = useState(props.open);

  useEffect(() => {
    if (props.open && !hasOpened) {
      setHasOpened(true);
    }
  }, [props.open, hasOpened]);

  if (!hasOpened && !props.open) return null;
  return <StaticSearchDialog {...props} />;
}

interface ProviderProps {
  i18n: Omit<I18nProviderProps, 'children'>;
  children: ReactNode;
}

export function Provider({ i18n, children }: ProviderProps) {
  return (
    <RootProvider
      i18n={i18n}
      theme={{
        defaultTheme: 'dark',
        enableSystem: true,
      }}
      search={{
        SearchDialog: LazySearchDialog,
      }}
    >
      {children}
    </RootProvider>
  );
}
