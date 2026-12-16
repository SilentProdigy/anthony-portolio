import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, ChevronDown, CircleCheck, Code2, Gauge, Globe2, LayoutDashboard, Link2, Mail, MousePointerClick, Pause, Play, ShoppingBag, Sparkles, Wrench, CalendarDays } from 'lucide-react';
import { contentValue, homeHeadline, homeIntro } from './lib/publicContent';
import ProjectCard from './components/ProjectCard';
import SkillsSection from './components/SkillsSection';
import { projects } from './data/projects';
import Header from './components/Header';
import Footer from './components/Footer';
import ContactForm from './components/ContactForm';
import FlowDiagram from './components/FlowDiagram';
import { services } from './data/services';
import './landing.css';
import './solutions.css';
import { solutionHref } from './solutionContent';

const EMAIL = 'lopez.anthonymark16@gmail.com';

const webServices = [
  { icon: Code2, name: 'Custom Web Development', text: 'Responsive websites and modern front-end experiences using React, Next.js, and clean code.' },
  { icon: Globe2, name: 'WordPress & WooCommerce', text: 'Custom WordPress sites, Elementor builds, plugin features, and online stores.' },
  { icon: ShoppingBag, name: 'Shopify Development', text: 'Theme and Liquid customization, product experiences, storefront improvements, and CRO.' },
  { icon: LayoutDashboard, name: 'Custom Web Apps & PWAs', text: 'Business dashboards, point-of-sale systems, loyalty apps, and workflow tools.' },
  { icon: MousePointerClick, name: 'Landing Pages & Funnels', text: 'Lead-generation pages, clear user journeys, conversion-focused layouts, and forms.' },
  { icon: Link2, name: 'Integrations & Automation', text: 'Connect services, workflows, APIs, webhooks, and back-office systems.' },
  { icon: Gauge, name: 'Performance & SEO', text: 'Speed improvements, technical SEO foundations, accessibility, and UX refinements.' },
  { icon: Wrench, name: 'Maintenance & Troubleshooting', text: 'Bug fixes, updates, platform migrations, domain setup, and technical upkeep.' },
];

const faqs = [
  { question: 'Can I hire you for a single solution?', answer: 'Yes. You can request one solution or combine capabilities depending on your goals. We can define a clear scope before starting.' },
  { question: 'Do you work with existing websites or GHL accounts?', answer: 'Yes. I can review your existing setup to identify improvements, troubleshoot issues, and plan development or maintenance work. Access and scope are agreed upon first.' },
  { question: 'Can you handle design and development together?', answer: 'Yes. I work across visual design and implementation, so projects can include both the user experience and the technical build.' },
  { question: 'What do projects typically cost?', answer: 'Pricing depends on complexity, deliverables, integrations, and the level of ongoing support. Share your requirements and I can propose a suitable scope.' },
  { question: 'Can we work together remotely?', answer: 'Yes. I support remote collaboration with clear milestones, progress updates, and handover documentation where appropriate.' },
];

export default function App() {
  const [motionPaused, setMotionPaused] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduce.matches || !('IntersectionObserver' in window)) return;
    document.documentElement.classList.add('motion-enabled');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .12, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.reveal').forEach((node) => observer.observe(node));
    return () => { observer.disconnect(); document.documentElement.classList.remove('motion-enabled'); };
  }, []);

  return (
    <div className={`site-shell ${motionPaused ? 'motion-paused' : ''}`}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header home />

      <main id="main-content">
        <section className="hero" id="top">
          <div className="hero-glow hero-glow-one" aria-hidden="true" />
          <div className="hero-glow hero-glow-two" aria-hidden="true" />
          <div className="container hero-grid">
            <div className="hero-copy">
              <span className="eyebrow"><Sparkles size={15} aria-hidden="true" /> FULL-STACK DEVELOPER / DIGITAL SOLUTIONS</span>
              <h1>{contentValue('home.headline',homeHeadline)===homeHeadline?<>I build digital experiences, <span>intelligent systems</span> and automated workflows.</>:contentValue('home.headline',homeHeadline)}</h1>
              <p>{contentValue('home.intro',homeIntro)}</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#contact">Get a Free Consultation <ArrowUpRight size={18} aria-hidden="true" /></a>
                <a className="button button-outline" href="/portfolio">Explore my work <ArrowRight size={18} aria-hidden="true" /></a>
              </div>
              <div className="hero-assurances">
                <span><CircleCheck size={17} />Business-focused solutions</span>
                <span><CircleCheck size={17} />End-to-end support</span>
                <span><CircleCheck size={17} />Remote collaboration</span>
              </div>
            </div>
            <div className="hero-visual">
              <div className="flow-topline"><span>FROM SOLUTIONS TO GROWTH</span><button type="button" aria-pressed={motionPaused} className="motion-toggle" onClick={() => setMotionPaused((value) => !value)}>{motionPaused ? <Play size={15} /> : <Pause size={15} />}{motionPaused ? 'Play motion' : 'Pause motion'}</button></div>
              <FlowDiagram paused={motionPaused} />
            </div>
          </div>
        </section>

        <section className="capability-strip" aria-label="Platforms and capabilities">
          <div className="container strip-inner">
            <span>TOOLS & PLATFORMS</span>
            <div className="strip-tools"><b>GoHighLevel</b><b>WordPress</b><b>Shopify</b><b>React / Next.js</b><b>Supabase</b><b>Canva / Adobe</b></div>
          </div>
        </section>

        <section className="section services-section" id="solutions">
          <div className="container">
            <div className="section-head reveal"><div><span className="section-kicker">01 / BUSINESS SOLUTIONS</span><h2>Solutions designed for growth.<br /><span>One dependable partner.</span></h2></div><p>Explore practical solutions to attract customers, improve operations, and grow with confidence.</p></div>
            <div className="service-grid">
              {services.map((service) => {
                const Icon = service.icon;
                return <article className={`service-card reveal ${service.featured ? 'featured' : ''}`} key={service.name}>
                  <div className="service-top"><span className="service-icon"><Icon size={26} aria-hidden="true" /></span>{service.featured && <span className="featured-tag">CORE SERVICE</span>}</div>
                  <h3>{service.name}</h3><p>{service.description}</p>
                  <a href={solutionHref(service.slug)} className="inline-link">Explore Solution <ArrowUpRight size={17} aria-hidden="true" /></a>
                </article>;
              })}
            </div>
            <div className="v2-expertise-grid"><a className="v2-panel" href="/solutions/business-systems"><LayoutDashboard size={25}/><h3>Custom Business Systems</h3><p>Purpose-built apps, dashboards, POS and inventory workflows.</p><span className="inline-link">Explore solution <ArrowUpRight size={17}/></span></a><a className="v2-panel" href="/solutions/ai-integrations"><Sparkles size={25}/><h3>AI Solutions & Integrations</h3><p>Useful AI capabilities and approval-based business automation.</p><span className="inline-link">Explore solution <ArrowUpRight size={17}/></span></a></div>
          </div>
        </section>

        <section className="web-section" id="web">
          <div className="container web-layout">
            <div className="web-intro reveal">
              <span className="section-kicker light">02 / WEB SPECIALIST</span>
              <h2>Your website should do more than <em>look good.</em></h2>
              <p>Whether you need an online storefront, a high-converting landing page, or a custom system built around your team, I handle the strategy, development, and technical details.</p>
              <a href="/solutions/web-development" className="button button-white">Explore Web Solutions <ArrowUpRight size={18} aria-hidden="true" /></a>
            </div>
            <div className="web-services-grid">
              {webServices.map((service) => {
                const Icon = service.icon;
                return <article className="web-card reveal" key={service.name}><span className="web-card-icon"><Icon size={23} aria-hidden="true" /></span><h3>{service.name}</h3><p>{service.text}</p></article>;
              })}
            </div>
          </div>
        </section>

        <section className="section work-section" id="work">
          <div className="container">
            <div className="section-head reveal"><div><span className="section-kicker">03 / SELECTED WORK</span><h2>Built for real businesses.<br /><span>Designed for real workflows.</span></h2></div><p>Explore client websites, ecommerce experiences and custom business applications I have built.</p></div>
            <div className="v2-work-heading"><a href="/portfolio" className="inline-link">View all projects <ArrowUpRight size={17}/></a></div>
            <div className="portfolio-home-group"><h3>WordPress & Shopify websites</h3><div className="work-grid">{projects.filter(project => project.category === 'WordPress' || project.category === 'Shopify').map(project => <ProjectCard project={project} key={project.slug}/>)}</div></div>
            <div className="portfolio-home-group"><h3>Web applications & business systems</h3><div className="work-grid">{projects.filter(project => project.category !== 'WordPress' && project.category !== 'Shopify').map(project => <ProjectCard project={project} key={project.slug}/>)}</div></div>
          </div>
        </section>

        <section className="v2-about-strip"><div className="container"><div><span className="section-kicker">MEET YOUR TECHNICAL PARTNER</span><h2>One developer. A connected set of capabilities.</h2><p>My work spans user experience, development, integration and digital operations.</p></div><a className="button button-outline" href="/about">More about me <ArrowUpRight size={17}/></a></div></section>
        <SkillsSection compact/>
        <section className="section process-section" id="process">
          <div className="container">
            <div className="section-head reveal"><div><span className="section-kicker">04 / HOW WE WORK</span><h2>Clear steps.<br /><span>Less friction.</span></h2></div><p>A straightforward process that starts with your business problem and ends with a practical deliverable.</p></div>
            <div className="process-grid">
              {[
                ['01', 'Discover', 'Share your goals, pain points, existing tools, and what success looks like.'],
                ['02', 'Plan', 'Define the solution, deliverables, timeline, and checkpoints before building.'],
                ['03', 'Build', 'Design, develop, integrate, and refine with clear communication.'],
                ['04', 'Launch & support', 'Test the outcome, hand over the work, and plan any continued support.'],
              ].map(([number, title, description]) => <article className="process-card reveal" key={number}><span className="process-number">{number}</span><h3>{title}</h3><p>{description}</p><span className="process-arrow"><ArrowUpRight size={20} aria-hidden="true" /></span></article>)}
            </div>
          </div>
        </section>

        <section className="section faq-section" id="faq">
          <div className="container faq-grid">
            <div className="reveal"><span className="section-kicker">05 / COMMON QUESTIONS</span><h2>Answers before we get started.</h2><p>Everything you need to know about solutions, how we can work together, and what happens next.</p><a href="#contact" className="inline-link">Still have questions? Let's talk <ArrowUpRight size={17} aria-hidden="true" /></a></div>
            <div className="faq-items reveal">{faqs.map((faq, i) => <details key={faq.question} open={i === 0}><summary>{faq.question}<ChevronDown size={18} aria-hidden="true" /></summary><p>{faq.answer}</p></details>)}</div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container contact-grid">
            <div className="contact-copy reveal">
              <span className="section-kicker light">06 / LET'S WORK TOGETHER</span>
              <h2>Have something in mind?<br /><span>Let's make it happen.</span></h2>
              <p>Tell me what you're trying to build, improve, or automate. We'll discuss the most practical next step for your business.</p>
              <div className="contact-steps"><span><Check size={17} /> Share your goals</span><span><Check size={17} /> Identify the right solutions</span><span><Check size={17} /> Define the next steps</span></div>
              <div className="contact-email"><Mail size={19} /><a href={`mailto:${EMAIL}`}>{EMAIL}</a></div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <Footer />
      <a href="#contact" className="mobile-sticky-cta"><CalendarDays size={17} aria-hidden="true" /> Discuss Your Project <ArrowUpRight size={16} aria-hidden="true" /></a>
    </div>
  );
}
