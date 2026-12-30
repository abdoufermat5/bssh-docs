import { source } from '@/lib/source';
import { locales } from '@/lib/i18n';
import { createSearchAPI } from 'fumadocs-core/search/server';

export const revalidate = false;
export const dynamic = 'force-static';

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function GET(
  _req: Request,
  context: { params: Promise<{ lang: string }> },
) {
  const { lang } = await context.params;
  const pages = source.getPages(lang);
  const indexes = await Promise.all(
    pages.map(async (page) => {
      const loaded = await page.data.load();
      return {
        id: `${lang}:${page.url}`,
        title: page.data.title,
        description: page.data.description,
        url: page.url,
        structuredData: loaded.structuredData,
      };
    }),
  );

  const server = createSearchAPI('advanced', {
    indexes,
  });

  return server.staticGET();
}
