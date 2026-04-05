import '../styles/globals.css';
import { Analytics } from '@vercel/analytics/next';

export const metadata = {
  title: 'DepthStudio — Build Futuristic 3D Websites',
  description:
    'The most advanced 3D website builder. Create stunning interactive websites without a single line of code.',
  keywords: 'website builder, 3D, no-code, futuristic, interactive',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link
          href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="noise">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
