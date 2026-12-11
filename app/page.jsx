'use client';
import {useState,useRef,useEffect} from 'react';
import {motion,useScroll,useTransform,useReducedMotion,useMotionValueEvent} from 'motion/react';
import {ArrowDown,ArrowUpRight,ArrowRight,X,Menu,Sun,Moon,Play,Pause,ChevronLeft,ChevronRight,Download} from 'lucide-react';
import Lanyard from '../components/lanyard';
import {projects,imagePath} from '../components/projects';
import {cases} from '../components/cases';
const github='https://github.com/Zreecraft';
const cvPath=(process.env.NEXT_PUBLIC_BASE_PATH||'')+'/Difka-Fauzan-CV.pdf';
const hasCV=process.env.NEXT_PUBLIC_HAS_CV==='true';
const links=[['Work','work'],['About','about'],['Experience','experience'],['Contact','contact']];
function Reveal({children,className=''}){const reduce=useReducedMotion();return <motion.div className={className} initial={reduce?false:{opacity:0,y:35}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.8,ease:[.22,1,.36,1]}}>{children}</motion.div>}
function Header({dark,setDark}){const [open,setOpen]=useState(false),[hidden,setHidden]=useState(false);const {scrollY}=useScroll();useMotionValueEvent(scrollY,'change',v=>{setHidden(!open&&v>130&&v>(scrollY.getPrevious()??0));});return <motion.header className="header" animate={{y:hidden?'-130%':0}} transition={{duration:.35}}><a className="brand" href="#home">Difka Fauzan</a><nav className={open?'nav open':'nav'} aria-label="Main navigation">{links.map(([name,id])=><a key={id} href={'#'+id} onClick={()=>setOpen(false)}>{name}</a>)}</nav><div className="nav-tools"><button className="theme-toggle" onClick={()=>setDark(v=>!v)} aria-label={dark?'Switch to light mode':'Switch to dark mode'} title={dark?'Light mode':'Dark mode'}>{dark?<Sun size={19}/>:<Moon size={19}/>}</button><a className="header-link" href={github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15}/></a><button className="menu" onClick={()=>{setOpen(!open);setHidden(false)}} aria-expanded={open} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button></div></motion.header>}
function Hero(){const ref=useRef(null);const {scrollYProgress}=useScroll({target:ref,offset:['start start','end start']});const y=useTransform(scrollYProgress,[0,1],[0,95]);const opacity=useTransform(scrollYProgress,[0,1],[1,.15]);return <section className="hero shell" id="home" ref={ref}><div className="hero-top"><span>Software Engineering & UI/UX</span><span>Based in Indonesia</span></div><motion.div className="hero-main" style={{y,opacity}}><h1 className="hero-name"><span className="clip"><motion.span initial={{y:'110%'}} animate={{y:0}} transition={{duration:1.1,ease:[.22,1,.36,1]}}>Difka</motion.span></span><span className="clip"><motion.span initial={{y:'110%'}} animate={{y:0}} transition={{duration:1.1,delay:.12,ease:[.22,1,.36,1]}}>Fauzan.</motion.span></span></h1><Lanyard/></motion.div><div className="hero-bottom"><p>Building thoughtful digital products, where engineering meets design.</p><a href="#work" className="round-link" aria-label="Explore projects"><ArrowDown size={27}/></a><div className="hero-availability"><span>Available for full-time<br/>opportunities.</span>{hasCV&&<a className="cv-text" href={cvPath} download>Download CV <Download size={16}/></a>}</div></div></section>}
function ProjectImage({p}){return p.image?<img src={imagePath(p.image)} alt={p.name+' project screenshot'} loading="lazy" decoding="async"/>:<div className="pending-image"><span>{p.name}</span><small>Preview coming soon</small></div>}
const floatingArt={
 'cineverse':{name:'Cineverse',background:'#34383e',tilt:-9,offset:28,light:false},
 'MarketRadar':{name:'MarketRadar',background:'#dce9e4',tilt:7,offset:-35,light:true},
 'gym-management-iot':{name:'Smart Gym',background:'#414447',tilt:-5,offset:58,light:false},
 'photobooth':{name:'AI Frame Photobooth',background:'#e1e9e9',tilt:10,offset:-20,light:true},
 'sistem-splitbill':{name:'SyncTrip',background:'#313744',tilt:-7,offset:35,light:false},
 'photobooth-ai':{name:'PhotoBrut AI',background:'#e9e5db',tilt:5,offset:-42,light:true},
 'predik-soccer':{name:'Predik Soccer',background:'#273647',tilt:-10,offset:32,light:false},
 'ArsenaStudio':{name:'Arsena Studio',background:'#d8d5c9',tilt:8,offset:-20,light:true}
};
function Train({onOpen}){
 const items=Object.keys(floatingArt).map(repo=>projects.find(p=>p.repo===repo)).filter(p=>p?.image);
 const [paused,setPaused]=useState(false);
 const ref=useRef(null),stageRef=useRef(null),trackRef=useRef(null);
 const reduced=useReducedMotion();
 const inView=useRef(true),groupWidth=useRef(0),position=useRef(0),drag=useRef(null),hover=useRef(false),pauseRef=useRef(false),velocity=useRef(0),suppressClick=useRef(false),cooldown=useRef(0);
 const [grabbing,setGrabbing]=useState(false);
 const draw=()=>{
  const track=trackRef.current,group=track?.firstElementChild;
  if(!track||!group)return;
  const width=groupWidth.current||group.offsetWidth;
  if(!width)return;
  position.current=((position.current%width)+width)%width;
  track.style.transform='translate3d('+(-position.current)+'px,0,0)';
 };
 useEffect(()=>{pauseRef.current=paused},[paused]);
 useEffect(()=>{
  if(reduced){if(trackRef.current)trackRef.current.style.transform='';return}
  let frame=0,last=0;
  const group=trackRef.current?.firstElementChild;
  const resize=new ResizeObserver(()=>{groupWidth.current=group?.offsetWidth||0;draw()});
  const visibility=new IntersectionObserver(([entry])=>{inView.current=entry.isIntersecting;stageRef.current?.classList.toggle('offscreen',!entry.isIntersecting)});
  if(group)resize.observe(group);
  if(stageRef.current)visibility.observe(stageRef.current);
  const tick=(now)=>{
   const dt=last?Math.min(now-last,40):0;last=now;
   if(inView.current&&!document.hidden&&!document.querySelector('dialog[open]')&&!drag.current){
    if(Math.abs(velocity.current)>.018){
     position.current+=velocity.current*dt;velocity.current*=Math.exp(-dt/180);
    }else if(!pauseRef.current&&!hover.current&&now>cooldown.current&&!stageRef.current?.querySelector(':focus-visible')){
     position.current+=.045*dt;
    }
   }
   if(inView.current)draw();frame=requestAnimationFrame(tick);
  };
  frame=requestAnimationFrame(tick);return()=>{cancelAnimationFrame(frame);resize.disconnect();visibility.disconnect()};
 },[reduced]);
 const pointerDown=e=>{
  if(!e.isPrimary||e.button!==0)return;
  suppressClick.current=false;velocity.current=0;
  drag.current={id:e.pointerId,x:e.clientX,y:e.clientY,lastX:e.clientX,lastT:performance.now(),active:false};
 };
 const pointerMove=e=>{
  const d=drag.current;if(!d||d.id!==e.pointerId)return;
  const dx=e.clientX-d.x,dy=e.clientY-d.y;
  if(!d.active){
   if(Math.abs(dy)>Math.abs(dx)&&Math.abs(dy)>8){drag.current=null;return}
   if(Math.abs(dx)<7)return;
   d.active=true;suppressClick.current=true;setGrabbing(true);
   e.currentTarget.setPointerCapture(e.pointerId);
  }
  const now=performance.now(),step=d.lastX-e.clientX;
  if(reduced)stageRef.current.scrollLeft+=step;
  else{position.current+=step;velocity.current=.65*velocity.current+.35*Math.max(-2.5,Math.min(2.5,step/Math.max(8,now-d.lastT)));draw()}
  d.lastX=e.clientX;d.lastT=now;
 };
 const pointerEnd=e=>{
  const d=drag.current;if(!d||d.id!==e.pointerId)return;
  if(d.active){if(performance.now()-d.lastT>100||reduced)velocity.current=0;cooldown.current=performance.now()+1100;setGrabbing(false)}
  drag.current=null;
  if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId);
 };
 const shift=direction=>{
  velocity.current=0;cooldown.current=performance.now()+1300;
  const group=trackRef.current?.firstElementChild,first=group?.firstElementChild;
  const amount=first?first.offsetWidth+parseFloat(getComputedStyle(group).gap):320;
  if(reduced){stageRef.current?.scrollBy({left:direction*amount,behavior:'auto'});return}
  position.current+=direction*amount;draw();
 };
 const {scrollYProgress}=useScroll({target:ref,offset:['start end','end start']});
 const titleY=useTransform(scrollYProgress,[0,1],[-20,20]);
 return <section className="floating-work" id="work" ref={ref}>
  <div className="shell floating-heading">
   <Reveal><p className="small-label">Selected work / Portfolio</p><h2>Built to<br/>move.</h2></Reveal>
   <Reveal><p>From software engineering to thoughtful digital experiences. A collection of projects made through internship, school and independent work.</p></Reveal>
  </div>
  <motion.div className="floating-word" aria-hidden="true" style={reduced?{}:{y:titleY}}>PROJECTS</motion.div>
  <div ref={stageRef} className={'floating-stage'+(paused?' is-paused':'')+(grabbing?' is-grabbing':'')} onPointerEnter={e=>{if(e.pointerType==='mouse')hover.current=true}} onPointerLeave={e=>{hover.current=false;if(drag.current&&!drag.current.active)drag.current=null}} onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={pointerEnd} onPointerCancel={pointerEnd} onLostPointerCapture={pointerEnd} onDragStart={e=>e.preventDefault()} onClickCapture={e=>{if(suppressClick.current&&e.detail!==0){e.preventDefault();e.stopPropagation();suppressClick.current=false}}}>
   <div className="floating-track" ref={trackRef}>
    {[0,1,2].map(copy=><div className="floating-group" key={copy} aria-hidden={copy!==0}>
      {items.map((p,i)=>{const a=floatingArt[p.repo];return <div className="floating-slot" key={p.repo} style={{'--tilt':a.tilt+'deg','--offset':a.offset+'px','--phase':(-i*1.7)+'s','--art':a.background}}>
       <button className={'floating-card'+(a.light?' is-light':' is-dark')} data-project={p.repo} tabIndex={copy===0?0:-1} aria-label={'Open '+a.name} onFocus={e=>{if(e.currentTarget.matches(':focus-visible')&&!reduced&&copy===0){const slot=e.currentTarget.parentElement;position.current=slot.offsetLeft-(stageRef.current.clientWidth-slot.offsetWidth)/2;draw()}}} onClick={()=>onOpen(p)}>
        <div className="floating-art"><div className="floating-screen"><ProjectImage p={p}/></div></div>
        <div className="floating-caption"><span className="floating-type">{p.featured?'Createch internship':p.category}</span><h3>{a.name}</h3><div className="floating-meta"><span>{p.stack.slice(0,2).join(' · ')}</span><ArrowUpRight size={21} strokeWidth={1.6}/></div></div>
       </button>
      </div>})}
    </div>)}
   </div>
  </div>
  <div className="shell floating-controls"><span>Drag or swipe to explore · Click for details</span><div className="float-control-group"><button className="float-arrow" type="button" aria-label="Previous project" onClick={()=>shift(-1)}><ChevronLeft size={20}/></button><button className="float-arrow" type="button" aria-label="Next project" onClick={()=>shift(1)}><ChevronRight size={20}/></button><button className="float-toggle" type="button" aria-pressed={paused} onClick={()=>setPaused(v=>!v)}>{paused?'Play gallery':'Pause gallery'} {paused?<Play size={14}/>:<Pause size={14}/>}</button></div></div>
 </section>
}
const words='I believe good software should be useful, intuitive, and thoughtfully built.'.split(' ');
function Word({word,index,total,progress}){const opacity=useTransform(progress,[index/total,(index+1)/total],[.16,1]);return <motion.span style={{opacity}}>{word} </motion.span>}
function About(){const target=useRef(null);const {scrollYProgress}=useScroll({target,offset:['start .85','end .35']});return <section id="about" className="about shell" ref={target}><p className="small-label">A little about me</p><div className="about-words">{words.map((word,i)=><Word key={i} word={word} index={i} total={words.length} progress={scrollYProgress}/>)}</div><div className="about-detail"><Reveal><div className="about-stack"><motion.div className="paper one" initial={{rotate:0,x:0}} whileInView={{rotate:-11,x:-22}} viewport={{once:true}} transition={{delay:.1,duration:.8}}>{process.env.NEXT_PUBLIC_PRIVATE_PHOTOS==='true'?<img src={imagePath('working.webp')} alt="Working on a laptop" loading="lazy"/>:<span>Engineering</span>}</motion.div><motion.div className="paper two" initial={{rotate:0,x:0}} whileInView={{rotate:10,x:25}} viewport={{once:true}} transition={{delay:.25,duration:.8}}>{process.env.NEXT_PUBLIC_PRIVATE_PHOTOS==='true'?<img src={imagePath('candid.webp')} alt="Difka at school" loading="lazy"/>:<span>Design</span>}</motion.div><motion.div className="paper three" initial={{y:60,opacity:0}} whileInView={{y:0,opacity:1}} viewport={{once:true}} transition={{delay:.45,duration:.8}}><img src={imagePath(process.env.NEXT_PUBLIC_PORTRAIT||'Mukasaya.jpeg')} alt="Portrait of Difka Fauzan" loading="lazy"/></motion.div></div></Reveal><Reveal><p className="intro">Hi, I'm Difka. A final-year Software Engineering student with a curiosity for technology and a love for great interfaces.</p><p>My internship at Createch gave me hands-on experience exploring AI, web development, data scraping and machine learning. I also explore UI/UX and build projects with my friends in Berwang, an independent community for collaboration and freelance work.</p><a className="text-link" href="#experience">More about my experience <ArrowRight size={18}/></a></Reveal></div></section>}
function Archive({onOpen}){const [filter,setFilter]=useState('All');const visible=projects.filter(p=>filter==='All'||(filter==='Internship'?p.featured:!p.featured));return <section className="archive-section shell"><div className="section-head"><Reveal><p className="small-label">Project directory</p><h2>Behind the work.</h2></Reveal><div className="filters">{['All','Internship','Other projects'].map(f=><button key={f} aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f}</button>)}</div></div><div className="project-list">{visible.map((p,i)=><motion.button layout key={p.repo} onClick={()=>onOpen(p)} className="project-row" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:i*.035}}><span className="row-index">{String(projects.indexOf(p)+1).padStart(2,'0')}</span><span className="row-title">{p.name}<small>{p.featured?'Createch internship':p.category}</small></span><span className="row-stack">{p.stack.slice(0,3).join(' · ')}</span><ArrowUpRight size={23}/></motion.button>)}</div></section>}
function Experience(){return <section className="experience shell" id="experience"><Reveal><p className="small-label">Experience & education</p><h2>Always learning.</h2></Reveal><div className="experience-grid"><Reveal><span className="muted">Internship / PKL · 2026</span><h3>Createch Software House</h3><p>Software development internship with four practical projects in AI applications, marketplace data collection, and machine learning.</p></Reveal><Reveal><span className="muted">Community / collaboration</span><h3>Berwang</h3><p>A community of friends building projects and exploring freelance work together. I contribute through UI/UX design and digital product exploration.</p></Reveal><Reveal><span className="muted">Education</span><h3>Rekayasa Perangkat Lunak (RPL)</h3><p>Final-year vocational school student. Developing practical skills through school projects, independent learning, and internship experience.</p></Reveal></div><div className="skills"><Reveal><h3>Tools & technologies</h3></Reveal><div>{[['Software development','JavaScript, Python, PHP, OOP'],['Frontend','React, Next.js, Vue 3, Vite, Tailwind CSS'],['Backend & databases','FastAPI, Laravel, SQL, SQLite, Supabase'],['AI & data','Machine learning, scikit-learn, XGBoost, generative AI, crawling & scraping'],['UI/UX & interaction design','Figma, prototyping, visual design, responsive interfaces'],['Development tools','Git, GitHub, Docker']].map(([a,b])=><Reveal key={a}><div className="skill"><span>{a}</span><span>{b}</span></div></Reveal>)}</div></div><div className="certs"><Reveal><h3>Certificates & achievements</h3><p className="mage-achievement">UI/UX Finalist — MAGE 12, ITS (2026)</p></Reveal><div className="cert-grid">{[['mage12-finalist.webp','MAGE 12 ITS — UI/UX Competition Finalist'],['Simetri.jpg','Simetri 2025'],['bali.jpg','Bali Project'],['sertifpjbl.jpeg','PJBL'],['mage12-workshop.webp','MAGE 12 ITS — Multimedia Workshop']].map(([img,label])=><Reveal key={img}><a href={imagePath(img)} target="_blank" rel="noreferrer"><img src={imagePath(img)} alt={label+' certificate'} loading="lazy"/><span>{label} <ArrowUpRight size={16}/></span></a></Reveal>)}</div></div></section>}
function Dialog({p,onClose}){
 const ref=useRef(null),study=cases[p.repo];
 useEffect(()=>{ref.current?.showModal();const previous=document.body.style.overflow;document.body.style.overflow='hidden';return()=>{document.body.style.overflow=previous}},[]);
 const branch=p.repo==='photobooth-ai'?'master':'main';
 return <dialog ref={ref} onCancel={e=>{e.preventDefault();onClose()}} onClick={e=>{if(e.target===e.currentTarget)onClose()}} className="dialog case-dialog" aria-label={p.name+' details'}>
  <div className="dialog-content">
   <button className="close" onClick={onClose} aria-label="Close project"><X/></button>
   <div className={'dialog-image'+(p.repo==='cineverse'?' cineverse-preview':'')+(p.featured&&p.image?' wide-preview':'')}><ProjectImage p={p}/></div>
   <div className="dialog-body case-body">
    <span className="small-label">{p.featured?'Createch internship':p.category} / Case study</span><h2>{p.name}</h2><p className="case-lead">{p.description}</p>
    <div className="case-summary"><div><span className="small-label">Project context</span><p>{study?.role}</p></div><div><span className="small-label">Technology</span><p>{p.stack.join(' · ')}</p></div></div>
    {study&&<>
      <div className="case-section"><h3>The problem</h3><p>{study.problem}</p></div>
      <div className="case-section"><h3>Technical approach</h3><p>{study.approach}</p><div className="case-flow" aria-label="High-level system architecture">{study.flow.map((step,i)=><div className="case-flow-step" key={step}><span>{step}</span>{i<study.flow.length-1&&<ArrowRight size={15} aria-hidden="true"/>}</div>)}</div></div>
      <div className="case-section"><h3>Engineering challenge</h3><p>{study.challenge}</p></div>
      <div className="case-section"><h3>Implemented features</h3><ul>{p.details.map(d=><li key={d}>{d}</li>)}</ul><p>{study.result}</p></div>
      {study.evidence.length>0&&<div className="case-section"><h3>Explore the implementation</h3><div className="evidence-list">{study.evidence.map(([label,path])=><a key={path} href={github+'/'+p.repo+'/blob/'+branch+'/'+path} target="_blank" rel="noreferrer"><span>{label}</span><ArrowUpRight size={17}/></a>)}</div></div>}
    </>}
    <div className="dialog-links"><a className="pill dark" href={github+'/'+p.repo} target="_blank" rel="noreferrer">View source <ArrowUpRight size={17}/></a>{p.demo&&<a className="pill" href={p.demo} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={17}/></a>}</div>
   </div>
  </div>
 </dialog>
}
function MagneticLink({children,...props}){
 const reduced=useReducedMotion(),[offset,setOffset]=useState({x:0,y:0});
 return <motion.a {...props} animate={offset} transition={{type:'spring',stiffness:240,damping:22}} onPointerMove={e=>{if(reduced||e.pointerType!=='mouse')return;const r=e.currentTarget.getBoundingClientRect();setOffset({x:(e.clientX-r.left-r.width/2)*.18,y:(e.clientY-r.top-r.height/2)*.18})}} onPointerLeave={()=>setOffset({x:0,y:0})}>{children}</motion.a>
}
export default function Home(){const [active,setActive]=useState(null);const [dark,setDark]=useState(false);useEffect(()=>{setDark(localStorage.getItem('portfolio-theme')==='dark')},[]);useEffect(()=>{document.documentElement.dataset.theme=dark?'dark':'light';localStorage.setItem('portfolio-theme',dark?'dark':'light')},[dark]);return <><a className="skip" href="#main">Skip to content</a><Header dark={dark} setDark={setDark}/><main id="main"><Hero/><Train onOpen={setActive}/><About/><Archive onOpen={setActive}/><Experience/>{process.env.NEXT_PUBLIC_UZANN==='true'&&<section className="identity shell"><Reveal><div className="identity-copy"><p className="small-label">Beyond the work</p><h2>Also known<br/>as Uzann.</h2><p>A creative identity for my personal experiments and independent projects.</p></div></Reveal><Reveal><img src={imagePath('uzann.webp')} alt="Uzann and Zreecraft personal artwork" loading="lazy"/></Reveal></section>}<section className="contact" id="contact"><div className="shell"><Reveal><p className="small-label">Get in touch</p><h2>Let's make<br/>something good.</h2><p>Open to full-time software engineering opportunities and meaningful collaborations.</p><div className="contact-actions"><MagneticLink className="pill light" href="mailto:difkafauzan27@gmail.com">difkafauzan27@gmail.com <ArrowUpRight size={18}/></MagneticLink>{hasCV&&<a className="pill contact-cv" href={cvPath} download>Download CV <Download size={18}/></a>}</div></Reveal><footer><span>© {new Date().getFullYear()} Difka Fauzan</span><a href={github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15}/></a><a href="#home">Back to top ↑</a></footer></div></section></main>{active&&<Dialog p={active} onClose={()=>setActive(null)}/>}</>}
