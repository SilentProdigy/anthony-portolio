import { useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../landing.css';
import '../solutions.css';
export default function UtilityPage({ privacy = false }: { privacy?: boolean }) {
  useEffect(() => { document.title = (privacy ? 'Privacy Notice' : 'Page Not Found') + ' | Anthony Mark Lopez'; }, [privacy]);
  return <div className="site-shell"><a className="skip-link" href="#main-content">Skip to content</a><Header/><main id="main-content" className="section"><div className="container"><div style={{ maxWidth: 760, margin: '0 auto', lineHeight: 1.8 }}>
    {privacy ? <><h1>Privacy notice</h1><p>This notice describes the handling of project inquiries submitted to Anthony Mark Lopez.</p><h2>Information collected</h2><p>Your name, email, optional business information, service selection, project details, consent and limited source attribution are collected to respond to your request. Please do not submit sensitive personal information.</p><h2>How information is used</h2><p>Inquiries are processed for consultation and follow-up, not unrelated marketing. Hosting and database services (Vercel and Supabase) process inquiries; Resend may send email notifications. Cloudflare Turnstile may process technical information for abuse prevention. A salted network fingerprint is used for rate limiting.</p><h2>Retention and requests</h2><p>Information should be retained only as needed for inquiry follow-up, legitimate recordkeeping and security. Contact <a href="mailto:lopez.anthonymark16@gmail.com">lopez.anthonymark16@gmail.com</a> to ask about access, correction or deletion of your inquiry data.</p></> : <><h1>Page not found.</h1><p>The page you requested is not available.</p><a className="button button-primary" href="/">Back to home</a></>}
  </div></div></main><Footer/></div>;
}
