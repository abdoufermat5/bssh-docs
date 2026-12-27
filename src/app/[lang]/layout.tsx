import { Provider } from '@/components/provider';
import { locales } from '@/lib/i18n';
import { i18nUI } from '@/lib/layout.shared';
import type { ReactNode } from 'react';

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function LangLayout({
  params,
  children,
}: {
  params: Promise<{ lang: string }>;
  children: ReactNode;
}) {
  const { lang } = await params;

  return (
    <html lang={lang === 'zh-cn' ? 'zh-CN' : lang} suppressHydrationWarning>
      <body className="flex min-h-screen flex-col bg-fd-background text-fd-foreground antialiased">
        <Provider i18n={i18nUI.provider(lang)}>{children}</Provider>
      </body>
    </html>
  );
}
