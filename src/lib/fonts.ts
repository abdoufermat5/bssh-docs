import localFont from 'next/font/local';

export const ibmPlexSans = localFont({
  src: [
    {
      path: '../../node_modules/@fontsource-variable/ibm-plex-sans/files/ibm-plex-sans-latin-wght-normal.woff2',
      weight: '100 700',
      style: 'normal',
    },
  ],
  variable: '--font-ibm-plex-sans',
  display: 'swap',
  fallback: ['system-ui', '-apple-system', 'Segoe UI', 'PingFang SC', 'Noto Sans SC', 'sans-serif'],
  adjustFontFallback: 'Arial',
});

export const jetbrainsMono = localFont({
  src: [
    {
      path: '../../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2',
      weight: '100 800',
      style: 'normal',
    },
  ],
  variable: '--font-jetbrains-mono',
  display: 'swap',
  fallback: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
  adjustFontFallback: false,
});
