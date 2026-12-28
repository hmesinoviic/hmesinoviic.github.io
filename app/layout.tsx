import type { Metadata } from 'next';
import '@fontsource-variable/space-grotesk';
import '@fontsource-variable/manrope';
import './globals.css';
import Script from 'next/script';

export const metadata: Metadata = {
  metadataBase: new URL(
    'https://hmesinoviic.github.io'
  ),

  title: {
    default: 'Hasan Mesinovic | Software Developer & Portfolio',
    template: '%s | Hasan Mesinovic',
  },

  description:
    'Hasan Mesinovic (Hasan Mešinović) is a Software Engineering student at the University of Zenica, Bosnia and Herzegovina, focused on web development, React, Next.js, C#, .NET and databases. Explore his projects, experience and resume.',

  authors: [{ name: 'Hasan Mesinovic' }],
  creator: 'Hasan Mesinovic',
  publisher: 'Hasan Mesinovic',

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Hasan Mesinovic Portfolio',
    title: 'Hasan Mesinovic | Software Developer',
    description:
      'Explore the projects, technical skills and professional experience of Hasan Mesinovic.',
  },

  twitter: {
    card: 'summary',
    title: 'Hasan Mesinovic | Software Developer',
    description:
      'Software Engineering student, developer and portfolio.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}

        <Script
          src="https://metricflow-self.vercel.app/metricflow.js"
          data-site="mf_c6ea4640c193bb329d46f1e80e6fce53"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
