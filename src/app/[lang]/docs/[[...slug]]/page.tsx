import { source } from '@/lib/source';
import { docsRepoUrl } from '@/lib/github';
import { locales, type Locale } from '@/lib/i18n';
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
  EditOnGitHub,
} from 'fumadocs-ui/layouts/docs/page';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getMDXComponents } from '@/components/mdx-components';

interface PageProps {
  params: Promise<{ lang: string; slug?: string[] }>;
}

export default async function DocPage({ params }: PageProps) {
  const { lang, slug } = await params;
  const page = source.getPage(slug, lang);
  if (!page) notFound();

  const locale: Locale = (locales as readonly string[]).includes(lang)
    ? (lang as Locale)
    : 'en';
  const { body: MDX, toc } = await page.data.load();

  return (
    <DocsPage
      toc={toc}
      full={page.data.full}
      tableOfContent={{
        style: 'normal',
      }}
    >
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription>{page.data.description}</DocsDescription>
      <DocsBody>
        <MDX components={getMDXComponents(undefined, locale)} />
      </DocsBody>
      <div className="mt-10 border-t border-[var(--color-bssh-hairline)] pt-5">
        <EditOnGitHub href={`${docsRepoUrl}/edit/main/content/docs/${page.path}`} />
      </div>
    </DocsPage>
  );
}

export function generateStaticParams() {
  return source.generateParams('slug', 'lang');
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang, slug } = await params;
  const page = source.getPage(slug, lang);
  if (!page) notFound();

  return {
    title: page.data.title,
    description: page.data.description,
  };
}
