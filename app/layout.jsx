import './globals.css';

export const metadata = {
  title: 'MIDALCO · uPVC Windows & Doors, Wayanad',
  description: 'MIDALCO supplies and installs PlastOne uPVC window and door systems in Wayanad, measured to each opening.',
};
export const viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600&family=DM+Sans:wght@400;500&family=IBM+Plex+Mono:wght@400;500&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  );
}
