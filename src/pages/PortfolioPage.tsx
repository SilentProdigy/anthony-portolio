import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import PageLayout from '../components/PageLayout';
import ProjectCard from '../components/ProjectCard';
import { projects } from '../data/projects';
const filters = ['All projects', ...new Set(projects.map(project => project.category))];
export default function PortfolioPage() {
  const [filter, setFilter] = useState('All projects');
  const visible = filter === 'All projects' ? projects : projects.filter(project => project.category === filter);
  return <PageLayout title="Portfolio — Selected Projects" description="Explore Anthony Mark Lopez’s WordPress and Shopify websites, web applications and business systems.">
    <section className="v2-hero"><div className="container"><span className="section-kicker">SELECTED WORK / PORTFOLIO</span><h1>Built around <span>real workflows.</span></h1><p className="v2-lead">Explore how business requirements become practical digital experiences, from WordPress and Shopify websites to custom applications and operational systems.</p></div></section>
    <section className="section v2-project-list"><div className="container"><div className="v2-filters" aria-label="Filter projects">{filters.map(item => <button key={item} type="button" aria-pressed={filter === item} onClick={()=>setFilter(item)}>{item} <span className="v2-filter-count">{item === 'All projects' ? projects.length : projects.filter(project => project.category === item).length}</span></button>)}</div><p className="v2-result" role="status">{visible.length} {visible.length===1?'project':'projects'}</p><div className="work-grid">{visible.map(project => <ProjectCard key={project.slug} project={project}/>)}</div></div></section>
    <section className="section v2-cta"><div className="container"><h2>Have a workflow that needs a better solution?</h2><a href="/contact" className="button button-primary">Discuss your project <ArrowUpRight size={18}/></a></div></section>
  </PageLayout>;
}
