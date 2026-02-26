
import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Karya Digital | Digital Creative Agency Indonesia',
  description: 'Karya Digital adalah agency kreatif digital terkemuka yang menyediakan layanan Web, Mobile App, dan UI/UX Design inovatif di Indonesia.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased selection:bg-accent selection:text-white">
        {children}
      </body>
    </html>
  );
}
