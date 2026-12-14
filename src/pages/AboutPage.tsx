import { ArrowUpRight, Download, Github } from 'lucide-react';
import PageLayout from '../components/PageLayout';
import SkillsSection from '../components/SkillsSection';
import { profile, experienceAreas } from '../data/profile';
import portrait from '../assets/img/profile-photo.png';
export default function AboutPage() {
  return <PageLayout title="About me — Full-Stack Developer" description="Meet Anthony Mark Lopez, a full-stack developer and digital solutions specialist.">
    <section className="v2-hero"><div className="container v2-about-grid"><div><span className="section-kicker">ABOUT ME / ANTHONY MARK LOPEZ</span><h1>Connecting design, technology <span>and business.</span></h1><p className="v2-lead">{profile.summary}</p><div className="v2-actions"><a className="button button-primary" href="/portfolio">Explore my work <ArrowUpRight size={18}/></a><a className="button button-outline" href="/professional-profile.txt" download><Download size={18}/> Download profile</a><a className="inline-link" href={profile.github} target="_blank" rel="noopener noreferrer"><Github size={18}/> GitHub</a></div></div><div className="v2-portrait"><img src={portrait} alt="Anthony Mark Lopez" decoding="async"/><div><strong>{profile.name}</strong><span>{profile.title}</span></div></div></div></section>
    <section className="section"><div className="container"><div className="section-head"><div><span className="section-kicker">PROFESSIONAL FOCUS</span><h2>Experience across the digital lifecycle.</h2></div><p>From planning and implementation to integration, maintenance and iteration.</p></div><div className="v2-skill-grid">{experienceAreas.map((area,i)=><article key={area.title} className="v2-panel"><span className="section-kicker">0{i+1}</span><h3>{area.title}</h3><p>{area.text}</p></article>)}</div></div></section>
    <SkillsSection/><section className="section v2-cta"><div className="container"><h2>Looking for a technical partner?</h2><p>Let's discuss your project or a potential collaboration.</p><a href="/contact" className="button button-primary">Get in touch <ArrowUpRight size={18}/></a></div></section>
  </PageLayout>;
}
