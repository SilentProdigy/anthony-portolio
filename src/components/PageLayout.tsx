import type { ReactNode } from 'react';
import { useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import Header from './Header';
import Footer from './Footer';
export default function PageLayout({ title, description, children, contact = true }: { title: string; description: string; children: ReactNode; contact?: boolean }) {
  useEffect(() => {
    document.title = title + ' | Anthony Mark Lopez';
    const entries = [['meta[name="description"]', description], ['meta[property="og:title"]', document.title], ['meta[property="og:description"]', description]];
    for (const [selector, value] of entries) { const tag = document.querySelector<HTMLMetaElement>(selector); if (tag) tag.content = value; }
  }, [title, description]);
  return <div className="site-shell portfolio-v2"><a className="skip-link" href="#main-content">Skip to content</a><Header/><main id="main-content">{children}</main><Footer/>{contact && <a className="mobile-sticky-cta" href="/contact">Discuss your project <ArrowUpRight size={16} aria-hidden="true"/></a>}</div>;
}
