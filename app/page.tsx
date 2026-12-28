import type { Metadata } from 'next';
import Portfolio from '@/components/portfolio';
import { profile } from '@/components/profile';

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
  openGraph: {
    url: '/',
    title: 'Hasan Mesinovic | Software Developer & Portfolio',
    description:
      'Software Engineering student and developer. Explore projects, skills and experience.',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',

  '@id': 'https://hmesinoviic.github.io/#person',

  name: 'Hasan Mesinovic',
  alternateName: 'Hasan Mešinović',

  url: 'https://hmesinoviic.github.io/',

  jobTitle: 'Software Engineering Student',

  description:
    'Software Engineering student focused on full-stack web development, databases and software testing.',

  sameAs: [
    profile.github,
    profile.linkedin,
  ],

  affiliation: {
    '@type': 'CollegeOrUniversity',
    name: 'University of Zenica',
  },

  knowsAbout: [
    'Software Engineering',
    'Web Development',
    'React',
    'Next.js',
    'TypeScript',
    'JavaScript',
    'C#',
    '.NET',
    'SQL',
    'PostgreSQL',
    'Supabase',
    'Software Testing',
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd)
            .replace(/</g, '\\u003c'),
        }}
      />

      <Portfolio />
    </>
  );
}
