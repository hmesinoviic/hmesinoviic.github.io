'use client';
import {useEffect,useRef,useState,type ReactNode} from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {motion,useScroll,useSpring,MotionConfig} from 'motion/react';
import {ArrowDown,ArrowDownRight,ArrowRight,ArrowUpRight,BriefcaseBusiness,Check,ChevronLeft,ChevronRight,Code2,Copy,Database,ExternalLink,Github,Globe2,GraduationCap,Layers3,Linkedin,Mail,Menu,Terminal,Workflow,X} from 'lucide-react';
import {education,experience,profile,projects,skills} from './profile';

const nav=[{label:'Work',href:'#work'},{label:'About',href:'#about'},{label:'Experience',href:'#experience'},{label:'Contact',href:'#contact'}];
const ease=[.22,1,.36,1] as const;
type Project=typeof projects[number];

function Reveal({children,className='',delay=0}:{children:ReactNode;className?:string;delay?:number}){
 return <motion.div className={className} initial={{opacity:0,y:25}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.16}} transition={{duration:.72,delay,ease}}>{children}</motion.div>
}
function SectionTitle({eyebrow,title,description}:{eyebrow:string,title:string,description?:string}){
 return <Reveal className="section-heading"><div><span className="section-kicker"><span className="tiny-square"/>{eyebrow}</span><h2>{title}<span>.</span></h2></div>{description&&<p>{description}</p>}</Reveal>
}
function TechVisual(){
 return <div className="tech-visual" aria-label="Illustration of Hasan's developer profile">
 <div className="visual-grid"/>
 <div className="orbit orbit-outer"/><div className="orbit orbit-inner"/>
 <div className="orbital-dot orbital-dot-a"/><div className="orbital-dot orbital-dot-b"/>
 <motion.div className="code-window" initial={{opacity:0,y:36,rotate:3}} animate={{opacity:1,y:0,rotate:-3}} transition={{duration:1.15,ease,delay:.22}}>
  <div className="code-header"><span className="window-dots"><i/><i/><i/></span><span>developer.ts</span><Code2 size={17}/></div>
  <div className="code-content"><div className="code-line"><span className="line-number">01</span><span><span className="syntax-purple">const</span> developer = <span className="syntax-yellow">{'{'}</span></span></div>
  <div className="code-line"><span className="line-number">02</span><span className="indent">name: <span className="syntax-green">'Hasan'</span>,</span></div>
  <div className="code-line"><span className="line-number">03</span><span className="indent">role: <span className="syntax-green">'Student'</span>,</span></div>
  <div className="code-line"><span className="line-number">04</span><span className="indent">focus: <span className="syntax-green">'Full-stack'</span>,</span></div>
  <div className="code-line"><span className="line-number">05</span><span className="indent">stack: [<span className="syntax-green">'React'</span>,</span></div>
  <div className="code-line"><span className="line-number">06</span><span className="indent double-indent"><span className="syntax-green">'.NET'</span>, <span className="syntax-green">'SQL'</span>],</span></div>
  <div className="code-line"><span className="line-number">07</span><span className="indent">learning: <span className="syntax-purple">true</span></span></div>
  <div className="code-line"><span className="line-number">08</span><span><span className="syntax-yellow">{'}'}</span>;<span className="code-cursor"/></span></div>
  </div>
  <div className="code-bottom"><span><span className="status-dot"/> Ready to build</span><span>TypeScript</span></div>
 </motion.div>
 <motion.div className="visual-badge floating-badge badge-top" initial={{opacity:0,x:20}} animate={{opacity:1,x:0}} transition={{delay:.8,duration:.6,ease}}><span><Code2 size={20}/></span><div><b>Frontend</b><small>React · Next.js</small></div></motion.div>
 <motion.div className="visual-badge floating-badge badge-bottom" initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}} transition={{delay:1,duration:.6,ease}}><span><Database size={19}/></span><div><b>Backend</b><small>.NET · SQL</small></div></motion.div>
 </div>
}
function ProjectModal({project,onClose}:{project:Project;onClose:()=>void}){
 const dialog=useRef<HTMLDialogElement>(null);
 const [index,setIndex]=useState(0);
 useEffect(()=>{const el=dialog.current;el?.showModal();return()=>{el?.close()}},[]);
 const close=()=>{dialog.current?.close();onClose()};
 return <dialog ref={dialog} className="project-dialog" onCancel={e=>{e.preventDefault();close()}} onClick={e=>{if(e.target===e.currentTarget)close()}} aria-labelledby="project-modal-title">
  <div className="modal-shell"><div className="modal-header"><div><span className="section-kicker">PROJECT OVERVIEW</span><h2 id="project-modal-title">{project.title}</h2></div><button className="circle-button" aria-label="Close project" onClick={close}><X size={22}/></button></div>
  <div className="gallery"><Image src={project.gallery[index].src} alt={project.gallery[index].label} width={1440} height={1320} sizes="(max-width: 760px) 94vw, 850px"/><div className="gallery-controls"><button className="circle-button" aria-label="Previous screenshot" onClick={()=>setIndex((index+project.gallery.length-1)%project.gallery.length)}><ChevronLeft size={20}/></button><span>{project.gallery[index].label} · {index+1}/{project.gallery.length}</span><button className="circle-button" aria-label="Next screenshot" onClick={()=>setIndex((index+1)%project.gallery.length)}><ChevronRight size={20}/></button></div></div>
  <div className="modal-body"><p>{project.description}</p><ul>{project.highlights.map(h=><li key={h}><Check size={16}/>{h}</li>)}</ul><div className="modal-links"><a className="button button-accent" href={project.repository} target="_blank" rel="noreferrer"><Github size={18}/> Source code <ArrowUpRight size={16}/></a>{project.liveUrl&&<a className="button button-ghost" href={project.liveUrl} target="_blank" rel="noreferrer">Live demo <ExternalLink size={16}/></a>}</div></div>
  </div>
 </dialog>
}
export default function Portfolio(){
 const [menu,setMenu]=useState(false);
 const [selected,setSelected]=useState<Project|null>(null);
 const [copied,setCopied]=useState(false);
 const [active,setActive]=useState('');
 const {scrollYProgress}=useScroll();
 const progress=useSpring(scrollYProgress,{stiffness:130,damping:25,restDelta:.001});
 useEffect(()=>{const observer=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting)setActive('#'+e.target.id)},{rootMargin:'-18% 0px -55% 0px'});nav.forEach(n=>{const el=document.querySelector(n.href);if(el)observer.observe(el)});const onScroll=()=>{if(window.scrollY<100)setActive('')};window.addEventListener('scroll',onScroll,{passive:true});return()=>{observer.disconnect();window.removeEventListener('scroll',onScroll)}},[]);
 useEffect(()=>{if(!menu)return;const handler=(e:KeyboardEvent)=>{if(e.key==='Escape')setMenu(false)};window.addEventListener('keydown',handler);return()=>window.removeEventListener('keydown',handler)},[menu]);
 useEffect(()=>{if(!copied)return;const id=window.setTimeout(()=>setCopied(false),2200);return()=>clearTimeout(id)},[copied]);
 async function copyEmail(){try{await navigator.clipboard.writeText(profile.email);setCopied(true)}catch{window.location.href='mailto:'+profile.email}}
 return <MotionConfig reducedMotion="user"><motion.div className="progress-line" style={{scaleX:progress}}/>
 <a href="#main" className="skip-link">Skip to content</a>
 <header className="site-header"><div className="header-inner"><a className="logo" href="#main" aria-label="Hasan Mesinovic home"><span className="logo-mark">hm<span>.</span></span><span className="logo-name">hasan<br/>mesinovic</span></a>
 <nav className={menu?'navigation open':'navigation'} aria-label="Main navigation">{nav.map(n=><a key={n.href} href={n.href} onClick={()=>setMenu(false)} className={active===n.href?'active':undefined}>{n.label}</a>)}</nav>
 <div className="header-actions"><Link href="/resume" className="header-resume">Résumé <ArrowUpRight size={14}/></Link><button className="circle-button menu-button" aria-label={menu?'Close menu':'Open menu'} aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<X size={23}/>:<Menu size={23}/>}</button></div></div></header>
 <main id="main">
 <section className="hero container"><div className="hero-main">
 <motion.div className="hero-copy" initial="hidden" animate="visible" variants={{hidden:{},visible:{transition:{staggerChildren:.13,delayChildren:.1}}}}>
 <motion.div className="availability" variants={{hidden:{opacity:0,y:12},visible:{opacity:1,y:0,transition:{ease,duration:.6}}}}><span className="status-dot"/> Open to junior & remote opportunities</motion.div>
 <motion.p className="hero-intro" variants={{hidden:{opacity:0,y:16},visible:{opacity:1,y:0,transition:{ease,duration:.65}}}}>Hi, I’m <strong>Hasan Mesinovic.</strong></motion.p>
 <motion.h1 variants={{hidden:{opacity:0,y:28},visible:{opacity:1,y:0,transition:{ease,duration:.8}}}}>Building<br/>software with<br/><span>purpose<span className="dot">.</span></span></motion.h1>
 <motion.p className="hero-description" variants={{hidden:{opacity:0,y:15},visible:{opacity:1,y:0,transition:{ease,duration:.7}}}}>Software engineering student from Bosnia & Herzegovina, exploring full-stack development, clean interfaces and practical solutions.</motion.p>
 <motion.div className="hero-actions" variants={{hidden:{opacity:0,y:15},visible:{opacity:1,y:0,transition:{ease,duration:.7}}}}><a href="#work" className="button button-accent">Explore my work <ArrowDownRight size={20}/></a><a href={profile.github} className="button button-ghost" target="_blank" rel="noreferrer"><Github size={19}/> GitHub <ArrowUpRight size={15}/></a></motion.div>
 </motion.div><TechVisual/>
 </div><motion.div className="hero-bottom" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1,duration:.8}}><div className="hero-info"><Globe2 size={15}/><span>{profile.location}</span></div><div className="hero-info"><GraduationCap size={17}/><span>University of Zenica</span></div><a href="#work" className="scroll-cue"><span>Scroll to explore</span><span className="scroll-icon"><ArrowDown size={17}/></span></a></motion.div>
 </section>
 <div className="tech-band" aria-label="Selected technologies"><div className="tech-band-inner">{['React','Next.js','TypeScript','C# / .NET','PostgreSQL','SQL Server','Git'].map(name=><span key={name}><span className="tech-chip-dot"/> {name}</span>)}</div></div>
 <section className="container work-section" id="work"><SectionTitle eyebrow="SELECTED WORK" title="Projects" description="Practical applications built to explore real problems, strengthen my skills and turn ideas into working software."/>
 {projects.map(p=><Reveal className="project-card" key={p.title}><div className="project-info"><div className="project-meta"><span className="project-icon"><BriefcaseBusiness size={20}/></span><span>{p.type}</span></div><h3>{p.title}<span>.</span></h3><p>{p.description}</p><div className="tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div><div className="project-actions"><button className="button button-accent" onClick={()=>setSelected(p)}>Explore project <ArrowUpRight size={18}/></button><a className="button button-ghost icon-link" href={p.repository} target="_blank" rel="noreferrer" aria-label="JobTrack GitHub repository" title="Source code"><Github size={21}/></a>{p.liveUrl&&<a className="button button-ghost" href={p.liveUrl} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={16}/></a>}</div></div><button className="project-art" onClick={()=>setSelected(p)} aria-label={'View screenshots of '+p.title}><div className="project-halo"/><div className="app-preview"><div className="app-preview-bar"><span className="window-dots"><i/><i/><i/></span><span>jobtrack / overview</span><span className="preview-expand"><ArrowUpRight size={16}/></span></div><Image src={p.image} alt="JobTrack dark-mode dashboard, with application metrics, activity charts, and upcoming interviews" width={1440} height={1320} sizes="(max-width: 800px) 100vw, 640px" priority/></div><span className="art-caption">JOBTRACK / DASHBOARD <ArrowUpRight size={15}/></span></button></Reveal>)}
 <Reveal className="work-foot"><a href={profile.github} target="_blank" rel="noreferrer">Explore my GitHub <ArrowUpRight size={16}/></a></Reveal></section>
 <section className="container about-section" id="about"><SectionTitle eyebrow="ABOUT ME" title="Curious by nature" description="I enjoy understanding how things work — and finding a better way to build them."/>
 <div className="about-grid"><Reveal className="about-text"><h3>I’m a software engineering student who likes turning complex problems into simple experiences.</h3><p>From building web interfaces to working with relational databases, I’m developing a foundation in modern software engineering. I value clear code, reliable functionality and thoughtful design.</p><p>My time at BH Telecom and Deutsche Post has helped me develop a practical approach to problem-solving, teamwork, communication and working independently.</p><Link className="inline-link" href="/resume">View my résumé <ArrowUpRight size={17}/></Link></Reveal>
 <Reveal className="about-facts" delay={.08}><div className="fact"><span className="fact-icon"><GraduationCap size={21}/></span><div><small>Currently studying</small><b>Software Engineering</b><p>University of Zenica</p></div></div><div className="fact"><span className="fact-icon"><Globe2 size={21}/></span><div><small>Languages</small><b>Bosnian · English C1</b><p>German A2</p></div></div><div className="fact"><span className="fact-icon"><Terminal size={21}/></span><div><small>Current focus</small><b>Full-stack development</b><p>Web apps · databases · testing</p></div></div></Reveal></div>
 <Reveal className="skills-title"><h3>My toolkit<span>.</span></h3><p>Technologies I use in projects and coursework.</p></Reveal><div className="skills-grid">{skills.map((s,i)=>{const Icon=[Code2,Database,Workflow][i];return <Reveal key={s.title} className="skill-card" delay={i*.08}><span className="skill-icon"><Icon size={23}/></span><h4>{s.title}</h4><div className="tags">{s.items.map(t=><span key={t}>{t}</span>)}</div></Reveal>})}</div>
 </section>
 <section id="experience" className="container experience-section"><SectionTitle eyebrow="MY JOURNEY" title="Experience" description="Education and hands-on experience that shape the way I work."/><div className="timeline">
 {[{...education,icon:GraduationCap,kind:'Education'},...experience.map(e=>({...e,icon:BriefcaseBusiness,kind:'Work experience'}))].map((e,i)=>{const Icon=e.icon;return <Reveal key={e.title} className="timeline-card" delay={i*.06}><div className="timeline-date"><span className="timeline-icon"><Icon size={20}/></span><span>{e.period}</span></div><div className="timeline-content"><span className="timeline-kind">{e.kind}</span><h3>{e.title}</h3><b>{e.organization}</b><p>{e.description}</p></div></Reveal>})}
 </div></section>
 <section id="contact" className="container contact-section"><Reveal className="contact-panel"><div className="contact-orbit"/><div className="contact-copy"><span className="section-kicker"><span className="tiny-square"/> GET IN TOUCH</span><h2>Let’s build<br/>something <em>great.</em></h2><p>I'm open to junior roles, internships, remote opportunities and conversations about software. Feel free to reach out.</p><div className="contact-actions"><a href={'mailto:'+profile.email} className="button button-accent"><Mail size={19}/> Send me an email <ArrowUpRight size={17}/></a><button className="button button-ghost" title="Copy email address" onClick={copyEmail}>{copied?<Check size={18}/>:<Copy size={18}/>} {copied?'Copied!':'Copy email'}</button></div><a className="contact-email" href={'mailto:'+profile.email}>{profile.email}</a></div><div className="contact-social"><a href={profile.github} target="_blank" rel="noreferrer"><Github size={23}/><div><b>GitHub</b><small>Code & projects</small></div><ArrowUpRight size={19}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={23}/><div><b>LinkedIn</b><small>Let’s connect</small></div><ArrowUpRight size={19}/></a><Link href="/resume"><GraduationCap size={24}/><div><b>Résumé</b><small>Experience & skills</small></div><ArrowUpRight size={19}/></Link></div></Reveal></section>
 </main>
 <footer className="site-footer container"><a href="#main" className="logo"><span className="logo-mark">hm<span>.</span></span></a><p>© {new Date().getFullYear()} Hasan Mesinovic</p><a href="#main" className="back-top">Back to top <ArrowUpRight size={17}/></a></footer>
 {selected&&<ProjectModal project={selected} onClose={()=>setSelected(null)}/>}
 </MotionConfig>
}
