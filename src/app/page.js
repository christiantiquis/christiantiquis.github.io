import Image from "next/image";
import Particles from "./components/Particles/Particles";

const dayToDay = ["TypeScript", "React", "Next.js", "Java", "Spring Boot", "Python"];

const projects = [
  {
    kicker: "BST / BROWSER TOOLKIT",
    title: "Small tools. Useful every day.",
    body: "BST Tools is my collection of 13 browser-based utilities for text, code, JSON, and design. Format JSON, compare text, convert CSV, and more. Processing stays on your device.",
    tools: ["TypeScript", "Next.js", "React"],
    href: "/tools/",
    cta: "Explore BST Tools",
    image: "/work/bst-tools.png",
    alt: "BST Tools, a directory of browser utilities for text, JSON, and code",
  },
  {
    kicker: "TODOLIZT / TASK MANAGER",
    title: "Your tasks, a little clearer.",
    body: "TodoLizt is a personal task manager for planning the day, custom lists, due dates, notes, and priorities. Tasks stay in the browser, with exportable backups and a 30-day trash.",
    tools: ["TypeScript", "Next.js", "React"],
    href: "https://christiantiquis.github.io/todo-list-react/",
    source: "https://github.com/christiantiquis/todo-list-react",
    cta: "Open TodoLizt",
    image: "/work/todolizt.png",
    alt: "TodoLizt, a daily task list saved in the browser",
  },
  {
    kicker: "ICHON / LOGO WORKSHOP",
    title: "A mark, made from icons.",
    body: "Ichon is a browser workshop for logos. Search thousands of icons, combine them with shapes and type, then export SVG or PNG. Editing stays on your device.",
    href: "https://github.com/christiantiquis/ichon",
    cta: "View Ichon",
    symbol: "◇",
  },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="brand-header">
        <a className="brand-home" href="#" aria-label="Chris — BST home">
          {/* Pre-generated variants work on static hosting without an image server. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="brand-logo-image" src="/brand/bst-300.webp" srcSet="/brand/bst-150.webp 150w, /brand/bst-300.webp 300w, /brand/bst-450.webp 450w" sizes="(max-width: 720px) 121px, 150px" alt="BST" width={999} height={1009} decoding="async" />
        </a>
        <nav className="brand-nav" aria-label="Main navigation">
          <a href="#about">About</a><a href="#stack">Stack</a><a href="#work">Work</a><a href="/tools/">Tools</a>
          <a className="brand-contact" href="#contact">Let&apos;s connect <span aria-hidden="true">↗</span></a>
        </nav>
      </header>
      <main id="main">
        <div className="hero-stage">
          <Particles />
        <section className="hero container" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> Open to remote opportunities</p>
            <h1 id="hero-title">Hello, I&apos;m <span className="hero-name">Chris.</span><br /><span>I build for<br className="desktop-break" /> the web.</span></h1>
            <p className="hero-description">Software engineer building small web tools with TypeScript and React. I prefer software that stays on your machine when it can.</p>
            <div className="hero-actions"><a className="button button-primary" href="#work">See selected work</a><a className="text-link" href="https://www.linkedin.com/in/christiantiquis/">Connect on LinkedIn <span aria-hidden="true">↗</span></a></div>
          </div>
          <div className="hero-visual" aria-hidden="true">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <div className="code-window">
              <div className="window-bar"><span /><span /><span /><span className="window-label">a little about me</span></div>
              <pre><code><span className="code-muted">{"// Small tools. On your machine."}</span>{'\n\n'}<span className="code-purple">const</span> developer = {'{\n'}{'  '}name: <span className="code-green">&quot;Chris Tiquis&quot;</span>,{'\n'}{'  '}focus: <span className="code-green">&quot;Web tools&quot;</span>,{'\n'}{'  '}prefers: <span className="code-green">&quot;Local-first when it can&quot;</span>,{'\n'}{'};'}</code></pre>
              <div className="window-footer"><span className="status-dot" /> Learning never stops.</div>
            </div>
            <span className="visual-caption">SMALL TOOLS / ON YOUR MACHINE</span>
          </div>
          <a className="scroll-cue" href="#about"><span aria-hidden="true">↓</span> A little more about me</a>
        </section>
        </div>
        <section className="about-section section container" id="about" aria-labelledby="about-title">
          <div><p className="eyebrow">01 / About</p><h2 id="about-title">Small tools,<br />used for real.</h2></div>
          <div className="about-copy">
            <p>I&apos;m Christian Tiquis. I build utilities I actually open, and I prefer work that stays on your machine when it can.</p>
            <p className="now"><span className="now-label">Now</span> Extending BST Tools, and keeping TodoLizt in daily use.</p>
            <p className="availability">Currently open to remote full-stack developer opportunities.</p>
          </div>
        </section>
        <section className="section stack-section container" id="stack" aria-labelledby="stack-title">
          <div className="section-heading">
            <div><p className="eyebrow">02 / Toolkit</p><h2 id="stack-title">Day to day.</h2></div>
            <p>TypeScript, React, and Next.js for the work below. Java and Spring Boot when the work is on the server. Python for small scripts.</p>
          </div>
          <ul className="tags stack-tags">{dayToDay.map((tool) => <li key={tool}>{tool}</li>)}</ul>
        </section>
        <section className="section work-section container" id="work" aria-labelledby="work-title">
          <div className="section-heading">
            <div><p className="eyebrow">03 / Selected work</p><h2 id="work-title">Projects I keep using.</h2></div>
            <p>Browser tools I built for everyday work.</p>
          </div>
          <div className="work-list">
            {projects.map((project) => (
              <article className="work-panel" key={project.kicker}>
                <div>
                  <span className="small-label">{project.kicker}</span>
                  <h3>{project.title}</h3>
                  <p>{project.body}</p>
                  {project.tools ? <ul className="tags">{project.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul> : null}
                  <div className="work-actions">
                    <a className="button button-primary" href={project.href}>{project.cta} <span aria-hidden="true">↗</span></a>
                    {project.source ? <a className="text-link" href={project.source}>Source <span aria-hidden="true">↗</span></a> : null}
                  </div>
                </div>
                {project.image ? (
                  <figure className="work-shot">
                    <Image src={project.image} alt={project.alt} width={1440} height={900} />
                  </figure>
                ) : (
                  <figure className="work-shot work-shot-symbol" aria-hidden="true">
                    <span className="work-symbol">{project.symbol}</span>
                  </figure>
                )}
              </article>
            ))}
          </div>
        </section>
        <section className="contact-section container" id="contact" aria-labelledby="contact-title"><p className="eyebrow">04 / Get in touch</p><h2 id="contact-title">Let&apos;s build<br /><span>something together.</span></h2><p>Have a full-stack opportunity or want to connect? Email me, or say hello on LinkedIn.</p><div className="hero-actions contact-actions"><a className="button button-primary" href="mailto:christian.tiquis@gmail.com">Email Chris</a><a className="text-link" href="https://www.linkedin.com/in/christiantiquis/">Say hello on LinkedIn <span aria-hidden="true">↗</span></a></div></section>
      </main>
      <footer className="site-footer container"><p>Christian Tiquis <span> / Software Engineer</span></p><div><a href="https://github.com/christiantiquis">GitHub ↗</a><a href="https://www.linkedin.com/in/christiantiquis/">LinkedIn ↗</a><a href="mailto:christian.tiquis@gmail.com">Email</a><a href="#">Back to top ↑</a></div></footer>
    </>
  );
}
