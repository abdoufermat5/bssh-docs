'use client';

import { RootProvider } from 'fumadocs-ui/provider/next';
import type { I18nProviderProps } from 'fumadocs-ui/contexts/i18n';
import type { ReactNode } from 'react';
import StaticSearchDialog from '@/components/search-dialog';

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
        SearchDialog: StaticSearchDialog,
      }}
    >
      {children}
    </RootProvider>
  );
}
