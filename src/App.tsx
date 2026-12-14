import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, ChevronDown, CircleCheck, Code2, ExternalLink, Gauge, Globe2, LayoutDashboard, Link2, Mail, MousePointerClick, Pause, Play, ShoppingBag, Sparkles, Wrench, CalendarDays } from 'lucide-react';
import fleetTrackr from './assets/img/fleetrackr-mobile-app.png';
import vouxrBanner from './assets/img/vouxr-banner.png';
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

const projects = [
  { label: 'CUSTOMER LOYALTY · WEB APP', title: 'Vouxr Rewards', description: 'Mobile-first loyalty experiences with membership accounts, points, stamp cards, and business workflows.', href: 'https://vouxr-ai.vercel.app/', image: vouxrBanner, alt: 'Vouxr rewards application preview' },
  { label: 'FLEET MANAGEMENT · PWA', title: 'FleeTracker', description: 'Rental-management application for managing vehicles, bookings, customers, and business records.', href: 'https://fleetrackr.vercel.app/', image: fleetTrackr, alt: 'FleeTracker mobile application preview' },
  { label: 'OPERATIONS · BUSINESS SYSTEM', title: 'Eagles-Wings POS', description: 'Multi-store point-of-sale system for sales, inventory, staff workflows, and operational reporting.', href: 'https://eagles-wings-pos.vercel.app/', image: null, alt: '' },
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
              <span className="eyebrow"><Sparkles size={15} aria-hidden="true" /> YOUR DIGITAL GROWTH PARTNER</span>
              <h1>Build better websites. <span>Automate smarter.</span> Grow with confidence.</h1>
              <p>One reliable partner for GoHighLevel, web development, graphic design, social media management, and technical support—solutions focused on helping your business work better and grow.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#contact">Get a Free Consultation <ArrowUpRight size={18} aria-hidden="true" /></a>
                <a className="button button-outline" href="#solutions">Explore Solutions <ArrowRight size={18} aria-hidden="true" /></a>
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
            <div className="section-head reveal"><div><span className="section-kicker">03 / SELECTED WORK</span><h2>Built for real businesses.<br /><span>Designed for real workflows.</span></h2></div><p>A few practical examples of custom systems and digital experiences I've worked on.</p></div>
            <div className="work-grid">
              {projects.map((project) => (
                <article className="project-card reveal" key={project.title}>
                  {project.image ? <div className="project-media"><img src={project.image} alt={project.alt} loading="lazy" /></div> :
                    <div className="project-media project-pos" role="img" aria-label="Illustrative point-of-sale dashboard graphic">
                      <div className="pos-browser"><span className="pos-dots">● ● ●</span><div className="pos-header">Eagles-Wings <small>POS Overview</small></div><div className="pos-tiles"><i /><i /><i /></div><div className="pos-chart"><i /><i /><i /><i /><i /><i /><i /><i /></div></div>
                    </div>}
                  <div className="project-content"><span className="project-category">{project.label}</span><h3>{project.title}</h3><p>{project.description}</p><a href={project.href} target="_blank" rel="noopener noreferrer" className="inline-link">Visit project <ExternalLink size={16} aria-hidden="true" /></a></div>
                </article>
              ))}
            </div>
          </div>
        </section>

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
