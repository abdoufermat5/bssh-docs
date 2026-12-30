import localFont from 'next/font/local';

export const archivo = localFont({
  src: [
    {
      path: '../../node_modules/@fontsource-variable/archivo/files/archivo-latin-wght-normal.woff2',
      weight: '100 900',
      style: 'normal',
    },
  ],
  variable: '--font-archivo',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
  adjustFontFallback: 'Arial',
});
