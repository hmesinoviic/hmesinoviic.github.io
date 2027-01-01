import type { Metadata } from 'next';
import '@fontsource-variable/space-grotesk';
import '@fontsource-variable/manrope';
import './globals.css';
const isPreview = process.env.PORTFOLIO_PREVIEW === 'true';

export const metadata: Metadata = {
  metadataBase: new URL(
    'https://hmesinovic.dev'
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
    index: !isPreview,
    follow: !isPreview,
    googleBot: {
      index: !isPreview,
      follow: !isPreview,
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

        {!isPreview && <script defer src="https://metricflow-self.vercel.app/metricflow.js" data-site="mf_8c336c1e538e73deafcecfeb84c5958c"></script>}
      </body>
    </html>
  );
}
