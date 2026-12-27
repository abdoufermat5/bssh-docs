import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Bayesian SSH — Documentation',
  robots: { index: false },
};

const REDIRECT_SCRIPT = `
(function() {
  var lang = (navigator.language || 'en').toLowerCase();
  var target = '/en/';
  if (lang.startsWith('fr')) target = '/fr/';
  else if (lang.startsWith('es')) target = '/es/';
  else if (lang.startsWith('zh')) target = '/zh-cn/';
  window.location.replace(target);
})();
`;

export default function RootRedirectPage() {
  return (
    <html lang="en" className="dark">
      <head>
        <meta httpEquiv="refresh" content="0;url=/en/" />
        <script dangerouslySetInnerHTML={{ __html: REDIRECT_SCRIPT }} />
      </head>
      <body className="flex min-h-screen items-center justify-center bg-[#090B0F] text-[#ECEFF4]">
        <p className="text-sm text-[#96A0B3]">
          Redirecting to{' '}
          <a href="/en/" className="text-[#67A89E] underline">
            Bayesian SSH Documentation
          </a>
          …
        </p>
      </body>
    </html>
  );
}
