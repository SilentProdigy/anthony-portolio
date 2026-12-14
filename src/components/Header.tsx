import { useState, useEffect } from 'react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import profilePhoto from '../assets/img/anthony-portrait.webp';
import { solutions, solutionHref } from '../solutionContent';
import { inquirySlug } from '../../shared/portfolio.ts';
const nav = [
  { href: '#solutions', title: 'Solutions' },
  { href: '/portfolio', title: 'Portfolio' },
  { href: '/about', title: 'About' },
  { href: '/contact', title: 'Contact' },
];


export default function Header({ home = false, activeSlug }: { home?: boolean; activeSlug?: string }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const contactUrl = activeSlug ? `/contact?solution=${encodeURIComponent(inquirySlug(activeSlug))}&interest=${encodeURIComponent(activeSlug)}` : '/contact';
  useEffect(() => {
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setMobileMenuOpen(false); };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, []);
  return (<header className="site-header">
        <div className="container header-inner">
          <a href={home ? "#top" : "/"} className="brand" aria-label="Anthony Mark Lopez — Home" onClick={() => setMobileMenuOpen(false)}>
            <img src={profilePhoto} alt="" className="brand-avatar" />
            <span className="brand-copy"><strong>Anthony Mark Lopez</strong><small>Full-Stack Developer</small></span>
          </a>
          <nav className={`main-nav ${mobileMenuOpen ? 'open' : ''}`} id="main-navigation" aria-label="Main navigation">
            {nav.map((item) => item.title === 'Solutions' ? (
              <details className="solutions-nav-menu" key={item.href}>
                <summary>Solutions <ChevronDown size={15} aria-hidden="true" /></summary>
                <div className="solutions-nav-panel">
                  <a href={home ? "#solutions" : "/#solutions"} onClick={() => setMobileMenuOpen(false)}>View all solutions</a>
                  {solutions.map(s => <a key={s.slug} href={solutionHref(s.slug)} aria-current={activeSlug===s.slug ? "page" : undefined} onClick={() => setMobileMenuOpen(false)}>{s.name}</a>)}
                </div>
              </details>
            ) : <a key={item.href} href={item.href} aria-current={window.location.pathname.replace(/\/$/, '') === item.href ? 'page' : undefined} onClick={() => setMobileMenuOpen(false)}>{item.title}</a>)}
            <a className="nav-mobile-contact" href={contactUrl} onClick={() => setMobileMenuOpen(false)}>Discuss Your Project <ArrowUpRight size={16} /></a>
          </nav>
          <div className="header-actions">
            <a className="button button-primary nav-contact" href={contactUrl}>Get a Free Consultation <ArrowUpRight size={17} aria-hidden="true" /></a>
            <button className="menu-button" type="button" aria-controls="main-navigation" aria-expanded={mobileMenuOpen} aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMobileMenuOpen((previous) => !previous)}>
              {mobileMenuOpen ? <X size={25} /> : <Menu size={25} />}
            </button>
          </div>
        </div>
      </header>);
}
