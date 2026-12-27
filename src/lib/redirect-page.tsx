import type { Metadata } from 'next';

export function makeRedirectPage(to: string) {
  const metadata: Metadata = {
    title: 'Redirecting…',
    robots: { index: false },
  };

  function RedirectPage() {
    return (
      <html lang="en" className="dark">
        <head>
          <meta httpEquiv="refresh" content={`0;url=${to}`} />
          <link rel="canonical" href={to} />
          <script
            dangerouslySetInnerHTML={{
              __html: `window.location.replace(${JSON.stringify(to)});`,
            }}
          />
        </head>
        <body className="flex min-h-screen items-center justify-center bg-[#090B0F] text-[#ECEFF4]">
          <p className="text-sm text-[#96A0B3]">
            Moved to{' '}
            <a href={to} className="text-[#67A89E] underline">
              {to}
            </a>
            .
          </p>
        </body>
      </html>
    );
  }

  return { metadata, RedirectPage };
}
