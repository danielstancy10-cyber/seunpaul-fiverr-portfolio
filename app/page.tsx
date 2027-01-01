import Link from "next/link";
import { prisma } from "@/lib/prisma";

const wa = "https://wa.me/2349072988982";
const services = [
  ["01", "Talent sourcing", "Find and connect with qualified people who match your role, culture and business goals."],
  ["02", "Recruitment campaigns", "Build focused recruitment pages and application journeys that attract and organise candidates."],
  ["03", "Candidate screening", "Use structured questions and AI-assisted workflows to make early screening more organised."],
  ["04", "Executive search", "Support targeted searches for experienced professionals and key leadership roles."],
  ["05", "HR & workforce solutions", "Improve hiring processes, candidate communication and workforce coordination."],
  ["06", "Digital solutions & automation", "Websites, business systems and automations that help teams work smarter."],
];
const fallbackProjects = [
  {id:"fallback-autoprospector",title:"AutoProspector Pro",category:"AI prospecting & CRM",description:"Engineering-team experience on an AI prospecting and CRM platform. Specific contributions can be discussed.",imageUrl:"https://autoprospector.pro/favicon.ico",videoUrl:"https://autoprospector.pro/",tags:["AI","Prospecting","CRM"]},
  {id:"fallback-pure-yoga",title:"PURE Yoga",category:"Wellness digital reference",description:"A digital brand reference for the wellness and fitness space; visual reference, not a claim of ownership.",imageUrl:"https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1200&q=85",videoUrl:null,tags:["Wellness","Digital"]},
  {id:"fallback-soulcycle",title:"SoulCycle",category:"Fitness digital reference",description:"Official brand imagery used as a visual reference, not presented as our own work.",imageUrl:"https://images.ctfassets.net/u860i9c783wb/5spiBVg5kYtXQ05tVwihsh/a3d38c8e1ac6b06e1722d0f90c43206e/ImageryUpdates-04.jpg?f=bottom&fit=fill&q=75&w=1200",videoUrl:"https://www.soul-cycle.com/",tags:["Fitness","Brand"]},
  {id:"fallback-equinox",title:"Equinox Connect",category:"Member portal reference",description:"Official login portal reference for a premium fitness membership experience.",imageUrl:"https://equinox.interactgo.com/resourceFiles/3ea14724-ec5b-41ab-bdf6-75c940cfc644/themes/48d222cc-f4ef-45ab-a097-a9c04d7410c4/images/loginbackground.png?tv=54",videoUrl:"https://equinox.interactgo.com/login",tags:["Portal","Fitness"]},
];
async function getProjects(){
  try{
    const records=await prisma.project.findMany({where:{published:true},orderBy:[{sortOrder:"asc"},{createdAt:"desc"}],select:{id:true,title:true,category:true,description:true,imageUrl:true,videoUrl:true,tags:true,visualType:true,animation:true}});
    if(records.length)return {projects:records,source:"Live project library"};
  }catch(error){console.error("Unable to load portfolio projects from Neon:",error);}
  return {projects:fallbackProjects,source:"Featured references"};
}
export default async function HomePage(){
 const {projects,source}=await getProjects();
 return <main id="top">
  <nav className="nav"><div className="container nav-inner">
   <Link className="brand" href="#top"><span className="brand-mark">S</span><span className="brand-name">Stancy <b>Group</b></span></Link>
   <div className="nav-links"><a href="#recruitment">Recruitment</a><a href="#services">Solutions</a><a href="#work">Projects</a><a href="#about">Founder</a><a href="#contact">Contact</a></div>
   <a className="nav-cta" href={wa} target="_blank" rel="noreferrer">WhatsApp ↗</a>
  </div></nav>
  <header className="creative-hero"><div className="hero-orb orb-one"/><div className="hero-orb orb-two"/><div className="container creative-hero-grid">
   <div className="hero-copy"><span className="eyebrow">Global recruitment · Digital solutions</span><h1>Recruit the best.<br/><em>Grow bigger.</em></h1><p>Stancy Group helps businesses connect with talent, improve recruitment journeys and build smarter digital operations.</p><div className="actions"><a className="btn btn-primary" href={wa} target="_blank" rel="noreferrer">Discuss your hiring needs ↗</a><a className="btn btn-secondary" href="#services">Explore our solutions ↓</a></div><div className="hero-proof"><span>Talent first</span><i/> <span>Technology enabled</span><i/> <span>Growth focused</span></div></div>
   <div className="founder-visual"><div className="founder-glow"/><div className="founder-monogram"><img src="/stancy-founder.webp" alt="Stancy Daniel, founder of Stancy Group"/></div><div className="founder-label"><small>FOUNDER & LEAD</small><strong>Stancy Daniel</strong><span>Stancy Group</span></div><div className="hero-sticker">People<br/>power<br/><b>progress.</b></div></div>
  </div></header>
  <section id="recruitment" className="recruit-band"><div className="container recruit-band-inner"><div><span className="eyebrow">Recruitment solutions</span><h2>Find. Hire. Retain.</h2><p>Practical support for every stage of the talent journey.</p></div><div className="recruit-pill-grid"><span>Talent sourcing</span><span>Candidate screening</span><span>Executive search</span><span>Recruitment campaigns</span><span>Workforce support</span></div></div></section>
  <section id="services" className="section-anchor"><div className="container"><div className="section-head"><div><span className="eyebrow">What we do</span><h2>People, process and technology — working together.</h2></div><p>Recruitment is at the heart of our offer, supported by digital tools that make business growth easier to manage.</p></div><div className="creative-services">{services.map(([n,t,d])=><article className="creative-service" key={n}><span>{n}</span><div><h3>{t}</h3><p>{d}</p></div><b>↗</b></article>)}</div></div></section>
  <section id="work" className="section-anchor work-section"><div className="container"><div className="section-head"><div><span className="eyebrow">Selected experience · {source}</span><h2>Projects, platforms & references.</h2></div><p>A selection of platforms and digital brand references. Each item is described transparently so visitors can understand the context.</p></div><div className="creative-projects">{projects.map((project,index)=><article className="creative-project" key={project.id||project.title}><div className="project-image">{project.imageUrl?<img src={project.imageUrl} alt={project.title+" visual"} loading="lazy"/>:<span>{project.title.slice(0,2)}</span>}<small>0{index+1}</small></div><div className="project-copy"><span>{project.category}</span><h3>{project.title}</h3><p>{project.description}</p>{project.tags?.length?<div className="project-tags">{project.tags.map(tag=><i key={tag}>{tag}</i>)}</div>:null}{project.videoUrl?.startsWith("http")?<a href={project.videoUrl} target="_blank" rel="noreferrer">Explore reference ↗</a>:null}</div></article>)}</div></div></section>
  <section id="about" className="section-anchor founder-section"><div className="container founder-panel"><div className="founder-photo-frame"><img className="founder-portrait" src="/stancy-founder.webp" alt="Stancy Daniel, founder of Stancy Group"/><span>THE FOUNDER</span></div><div className="founder-bio"><span className="eyebrow">Meet the founder</span><h2>Stancy <em>Daniel.</em></h2><h3>Founder, Stancy Group</h3><p>Stancy Daniel is building Stancy Group around a simple belief: the right people, supported by the right systems, help businesses move forward. The agency focuses on recruitment support, talent connection and digital solutions that make hiring and business operations more effective.</p><a className="text-link" href={wa} target="_blank" rel="noreferrer">Connect with Stancy ↗</a></div><div className="founder-values"><div><b>01</b><strong>People first</strong><span>Better connections between talent and opportunity.</span></div><div><b>02</b><strong>Smart systems</strong><span>Practical technology for modern teams.</span></div><div><b>03</b><strong>Growth mindset</strong><span>Build for lasting business progress.</span></div></div></div></section>
  <section className="cta"><div className="container"><div className="creative-cta"><div><span className="eyebrow">Let's build your next chapter</span><h2>Ready to build a winning team?</h2><p>Tell us about the roles you need to fill or the business system you want to improve.</p></div><a className="btn btn-dark" href={wa} target="_blank" rel="noreferrer">Chat with us on WhatsApp ↗</a></div></div></section>
  <a className="whatsapp-float" href={wa} target="_blank" rel="noreferrer" aria-label="Chat with Stancy Group on WhatsApp">WhatsApp ↗</a>
  <footer><div className="container footer-inner"><span>© {new Date().getFullYear()} Stancy Group · Recruit · Innovate · Grow</span><span><a href="#recruitment">Recruitment</a> · <a href={wa} target="_blank" rel="noreferrer">WhatsApp</a> · <a href="#top">Back to top ↑</a></span></div></footer>
 </main>;
}
