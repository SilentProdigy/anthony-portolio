import { ArrowUpRight } from 'lucide-react';
import { skillGroups } from '../data/profile';
export default function SkillsSection({ compact = false }: { compact?: boolean }) {
  return <section className="section v2-skills"><div className="container"><div className="section-head"><div><span className="section-kicker">CAPABILITIES & TECHNOLOGY</span><h2>From interface to infrastructure.</h2></div><p>A practical toolkit for building, integrating and maintaining digital products.</p></div><div className="v2-skill-grid">{skillGroups.slice(0, compact ? 4 : skillGroups.length).map(group => <article className="v2-panel" key={group.title}><h3>{group.title}</h3><div className="v2-tags">{group.skills.map(skill => <span key={skill}>{skill}</span>)}</div></article>)}</div>{compact && <a className="inline-link v2-more" href="/about">Explore my experience <ArrowUpRight size={16}/></a>}</div></section>;
}
