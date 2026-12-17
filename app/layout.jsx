import './globals.css';
import { SITE_URL } from '../lib/config';

const TITLE = 'MIDALCO · uPVC Windows & Doors in Wayanad';
const DESCRIPTION =
  'MIDALCO specifies, supplies, and installs PlastOne uPVC window and door systems in Wayanad. Explore T-62, P-60, T-60, P-55, and P-39 sliding and casement profiles.';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'MIDALCO',
    'uPVC windows Wayanad',
    'uPVC doors Wayanad',
    'PlastOne uPVC profiles',
    'uPVC windows Kerala',
    'sliding uPVC windows',
    'casement uPVC windows',
    'T-62 sliding system',
    'P-60 uPVC system',
    'T-60 casement system',
    'P-55 sliding and casement',
    'P-39 compact casement',
    'mosquito mesh uPVC windows',
  ],
  authors: [{ name: 'MIDALCO' }],
  creator: 'MIDALCO',
  publisher: 'MIDALCO',
  category: 'Home & Architecture',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: '/',
    siteName: 'MIDALCO',
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#f4f1ea',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600&family=DM+Sans:wght@400;500&family=IBM+Plex+Mono:wght@400;500&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
