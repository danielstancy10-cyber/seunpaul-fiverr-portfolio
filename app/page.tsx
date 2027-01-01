import Link from "next/link";

const services = [
  ["01", "Web development", "Responsive websites, business platforms, landing pages and digital experiences built around clear business goals."],
  ["02", "AI automation", "Practical AI-assisted workflows that reduce repetitive work, organise operations and improve response speed."],
  ["03", "Digital business systems", "Connected tools and workflows for lead capture, follow-up, customer management and day-to-day operations."],
  ["04", "Recruitment landing pages", "Focused recruitment pages that explain an opportunity, qualify interest and guide suitable prospects toward the next step."],
  ["05", "Lead generation systems", "Research, lead capture and qualification processes designed to prioritise fit and genuine interest."],
  ["06", "Conversion funnels", "Clear journeys from first impression to enquiry, registration and onboarding."],
];

const projects = [
  { name: "Autoproptor.pro", type: "AI / software platform", detail: "Engineering-team experience contributing to a digital product. Project details and contribution scope can be discussed.", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85", alt: "Analytics dashboard on a computer screen" },
  { name: "PURE Yoga", type: "Digital brand reference", detail: "Selected brand reference. This image is illustrative, not a project screenshot.", image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1200&q=85", alt: "Yoga and wellness studio" },
  { name: "SoulCycle", type: "Digital brand reference", detail: "Selected brand reference. This image is illustrative, not a project screenshot.", image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=85", alt: "Indoor cycling and fitness studio" },
  { name: "Equinox Fitness Club", type: "Digital brand reference", detail: "Selected brand reference. This image is illustrative, not a project screenshot.", image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1200&q=85", alt: "Modern premium fitness club" },
];

const process = [
  ["Discover", "Understand the business, audience, current tools and the outcome that matters."],
  ["Plan", "Map the user journey, scope, content and technical approach before building."],
  ["Build", "Develop the agreed website, automation or digital system with practical execution."],
  ["Improve", "Review performance, fix friction and identify the next useful improvement."],
];

export default function HomePage() {
  return (
    <main id="top">
      <nav className="nav"><div className="container nav-inner">
        <Link className="brand" href="#top"><span className="brand-mark">S</span><span>STANCY GROUP</span></Link>
        <div className="nav-links"><a href="#services">Services</a><a href="#work">Projects</a><a href="#about">About</a><a href="#contact">Contact</a></div>
        <a className="nav-cta" href="https://github.com/danielstancy10-cyber" target="_blank" rel="noreferrer">Connect ↗</a>
      </div></nav>

      <header className="hero"><div className="container hero-grid">
        <div className="reveal visible">
          <span className="eyebrow">STANCY GROUP · DIGITAL SYSTEMS · TECHNOLOGY</span>
          <h1><span className="gradient">Building digital experiences that move businesses forward.</span></h1>
          <p>I'm Stancy Daniel, Founder of Stancy Group. I work across web development, AI automation, digital business systems, recruitment landing pages and lead-generation experiences.</p>
          <div className="actions"><a className="btn btn-primary" href="#contact">Discuss a project ↗</a><a className="btn btn-secondary" href="#work">Explore selected work ↓</a></div>
        </div>
        <aside className="hero-card reveal visible">
          <div className="profile-top"><div className="profile-id"><div className="avatar">SD</div><div><strong>Stancy Daniel</strong><small>Founder · Stancy Group</small></div></div><span className="status">● Open to projects</span></div>
          <div className="stat-grid"><div className="stat"><strong>Web</strong><span>Development</span></div><div className="stat"><strong>AI</strong><span>Automation</span></div><div className="stat"><strong>Growth</strong><span>Digital systems</span></div></div>
          <div className="ticker"><span className="pill">Web Development</span><span className="pill">AI Automation</span><span className="pill">Recruitment Funnels</span><span className="pill">Lead Generation</span></div>
        </aside>
      </div></header>

      <section><div className="container"><div className="trust">
        <div className="trust-card"><strong>Business-minded</strong><span>Start with the problem and the outcome, not just the technology.</span></div>
        <div className="trust-card"><strong>Systems thinking</strong><span>Connect pages, data, follow-up and automation into one journey.</span></div>
        <div className="trust-card"><strong>Practical delivery</strong><span>Build useful digital tools with clear scope and next steps.</span></div>
        <div className="trust-card"><strong>Based in Nigeria</strong><span>Available for remote collaboration across locations.</span></div>
      </div></div></section>

      <section id="services" className="section-anchor"><div className="container">
        <div className="section-head"><div><span className="eyebrow">What we do</span><h2>Digital services built around real work.</h2></div><p>Stancy Group brings technology and practical business thinking together to help teams create better digital experiences and workflows.</p></div>
        <div className="services">{services.map(([number,title,description])=><article className="service" key={number}><div className="service-icon">{number}</div><h3>{title}</h3><p>{description}</p></article>)}</div>
      </div></section>

      <section id="work" className="section-anchor"><div className="container">
        <div className="section-head"><div><span className="eyebrow">Selected experience</span><h2>Projects and platforms.</h2></div><p>A selection of project references and experience. Specific responsibilities and deliverables can be clarified for each engagement.</p></div>
        <div className="work-index-grid">{projects.map((project,index)=><article className="work-index-card" key={project.name}><div style={{position:"relative",overflow:"hidden",borderRadius:"14px",marginBottom:"22px",aspectRatio:"16 / 9",background:"#142033"}}><img src={project.image} alt={project.alt} loading="lazy" style={{width:"100%",height:"100%",objectFit:"cover",display:"block"}}/><span style={{position:"absolute",left:"12px",bottom:"12px",padding:"6px 10px",borderRadius:"999px",background:"rgba(5,10,18,.78)",color:"#dcecff",fontSize:"11px",letterSpacing:".08em"}}>ILLUSTRATIVE VISUAL</span></div><span className="project-num">0{index+1} / {project.type}</span><h2>{project.name}</h2><p>{project.detail}</p></article>)}</div>
      </div></section>

      <section id="about" className="section-anchor"><div className="container">
        <div className="section-head"><div><span className="eyebrow">Meet the founder</span><h2>Technology with a business-first mindset.</h2></div></div>
        <div className="cta-card compact"><div><h2>Stancy Daniel</h2><p>Founder of Stancy Group · Nigeria · English</p><p>I focus on web development, AI automation, digital systems and recruitment landing pages. I enjoy turning complex business needs into clear, useful digital solutions and collaborating with teams to deliver practical outcomes.</p></div><a className="btn btn-secondary" href="https://github.com/danielstancy10-cyber" target="_blank" rel="noreferrer">View GitHub ↗</a></div>
      </div></section>

      <section id="process" className="section-anchor"><div className="container">
        <div className="section-head"><div><span className="eyebrow">How we work</span><h2>From idea to a working system.</h2></div></div>
        <div className="process">{process.map(([title,description],index)=><article className="step" key={title}><div className="step-number">0{index+1}</div><h3>{title}</h3><p>{description}</p></article>)}</div>
      </div></section>

      <section id="contact" className="cta"><div className="container"><div className="cta-card"><div><h2>Have a project in mind?</h2><p>Tell me what you're building, where you're getting stuck and what outcome you want to achieve. Let's explore the right next step.</p></div><a className="btn btn-primary" href="https://github.com/danielstancy10-cyber" target="_blank" rel="noreferrer">Start a conversation ↗</a></div></div></section>

      <footer><div className="container footer-inner"><span>© {new Date().getFullYear()} Stancy Group. All rights reserved.</span><span><a href="https://github.com/danielstancy10-cyber" target="_blank" rel="noreferrer">GitHub</a> · <a href="#top">Back to top ↑</a></span></div></footer>
    </main>
  );
}
