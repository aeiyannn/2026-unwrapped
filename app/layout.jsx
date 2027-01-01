import './globals.css';

export const metadata = {
  metadataBase: new URL('https://2026unwrapped.vercel.app'),
  title: '2026 Unwrapped – your year in code',
  description:
    'Turn your 2026 GitHub activity into a holographic collectible trading card. Open the pack, tilt the foil, battle a friend.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: '2026 Unwrapped – your year in code',
    description:
      'Turn your 2026 GitHub activity into a holographic collectible trading card. Open the pack, tilt the foil, battle a friend.',
    url: 'https://2026unwrapped.vercel.app/',
    siteName: '2026 Unwrapped',
    type: 'website',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#f4f2ea',
  colorScheme: 'light',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;600;700&family=Space+Grotesk:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
