import type {Metadata} from 'next';
import Link from 'next/link';
import {ArrowLeft} from 'lucide-react';
import {profile,education,experience,skills,projects} from '@/components/profile';
import PrintButton from '@/components/print-button';
export const metadata: Metadata = {
  title: 'Resume & CV - Software Engineering',

  description:
    'View the resume of Hasan Mesinovic (Hasan Mešinović), including education, technical skills, IT internship experience, software development projects and professional experience.',

  alternates: {
    canonical: '/resume/',
  },

  openGraph: {
    title: 'Hasan Mesinovic | Resume & CV',
    description:
      'Education, technical skills, projects and professional experience.',
    url: '/resume/',
    type: 'website',
  },
};
export default function Resume(){
 return <main className="resume-page">
 <div className="resume-actions"><Link href="/"><ArrowLeft size={16}/> Back to portfolio</Link><PrintButton/></div>
 <article className="resume-paper">
 <header><h1>{profile.name}</h1><p className="resume-role">Software Engineering Student</p><p className="resume-contact">{profile.location} · <a href={'mailto:'+profile.email}>{profile.email}</a></p><p className="resume-contact"><a href={profile.github}>GitHub</a> · <a href={profile.linkedin}>LinkedIn</a></p></header>
 <section><h2>Profile</h2><p>Software engineering student with academic practice in programming and relational databases, IT internship experience, and seasonal work in Germany. Interested in entry-level software development, QA, and IT opportunities.</p></section>
 <section><h2>Selected projects</h2>{projects.map(p=><div className="resume-entry" key={p.title}><h3>{p.title} — {p.type}</h3><p>{p.title==='DocuMind AI'?'Built a document search app that ranks passages with pgvector and generates answers with source citations.':p.description}</p><p>{p.tags.join(' · ')}</p>{p.repository&&<a href={p.repository}>{p.repository}</a>}{p.liveUrl&&<>{p.repository&&" · "}<a href={p.liveUrl}>Live demo</a></>}</div>)}</section>
 <section><h2>Experience</h2>{experience.map(e=><div className="resume-entry" key={e.title}><div><h3>{e.title}</h3><span>{e.period}</span></div><p><strong>{e.organization}</strong></p><p>{e.description}</p></div>)}</section>
 <section><h2>Education</h2><div className="resume-entry"><div><h3>{education.title}</h3><span>{education.period}</span></div><p><strong>{education.organization}</strong></p><p>{education.description}</p></div></section>
 <section><h2>Technical skills</h2>{skills.map(s=><p key={s.title}><strong>{s.title}:</strong> {s.items.join(', ')}</p>)}</section>
 <section><h2>Languages</h2><p>Bosnian — Native · English — C1 · German — A2</p></section>
 </article></main>
}
