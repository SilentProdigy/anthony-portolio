import { Mail, Check } from 'lucide-react';
import PageLayout from '../components/PageLayout';
import BookingLink from '../components/BookingLink';
import ContactForm from '../components/ContactForm';
import { profile } from '../data/profile';
export default function ContactPage() {
  return <PageLayout title="Contact & Consultation" description="Discuss website development, custom systems and digital automation with Anthony Mark Lopez." contact={false}><section className="contact-section v2-contact"><div className="container contact-grid"><div className="contact-copy"><span className="section-kicker light">CONTACT / CONSULTATION</span><h1>Tell me what you're building.</h1><p>Share your project goals, existing setup and the challenges you want to solve. We can identify a practical scope and next steps together.</p><div className="contact-steps"><span><Check size={17}/> Business websites and custom applications</span><span><Check size={17}/> CRM, automation and integrations</span><span><Check size={17}/> Design, maintenance and technical support</span></div><div className="contact-email"><Mail size={19}/><a href={'mailto:'+profile.email}>{profile.email}</a></div><div className="v2-actions"><BookingLink/></div><p>For employment or contract opportunities, email me directly or select multiple services in the inquiry form.</p></div><ContactForm/></div></section></PageLayout>;
}
