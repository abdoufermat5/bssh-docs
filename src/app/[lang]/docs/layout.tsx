import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { docsOptions, SidebarVersionBanner } from '@/lib/layout.shared';
import { getRepoMeta } from '@/lib/github';
import { source } from '@/lib/source';
import type { ReactNode } from 'react';

export default async function Layout({
  params,
  children,
}: {
  params: Promise<{ lang: string }>;
  children: ReactNode;
}) {
  const [{ lang }, { version }] = await Promise.all([params, getRepoMeta()]);

  return (
    <DocsLayout
      tree={source.getPageTree(lang)}
      {...docsOptions(lang, version)}
      sidebar={{
        collapsible: true,
        defaultOpenLevel: 1,
        banner: <SidebarVersionBanner lang={lang} version={version} />,
      }}
    >
      {children}
    </DocsLayout>
  );
}
