import { ArrowUpRight, LayoutDashboard, Globe2, ShoppingBag, ExternalLink } from 'lucide-react';
import type { Project } from '../data/projects';
export function ProjectVisual({ project }: { project: Project }) {
  if (project.category === 'WordPress' || project.category === 'Shopify') {
    const Icon = project.category === 'Shopify' ? ShoppingBag : Globe2;
    return <div className={`project-media website-project-visual ${project.category === 'Shopify' ? 'website-shopify' : 'website-wordpress'}`}>
      <div className="website-project-top"><span className="website-browser-dots" aria-hidden="true">● ● ●</span><span>{new URL(project.href).hostname}</span></div>
      <div className="website-project-body"><Icon size={34} aria-hidden="true"/><strong>{project.title}</strong><span>{project.category} development</span></div>
      <small>Website project overview · not a screenshot</small>
    </div>;
  }
  return project.image ? <div className="project-media"><img src={project.image} alt={project.alt} loading="lazy" decoding="async"/></div> :
    <div className="project-media project-diagram" aria-label="Illustrative business workflow, not a screenshot"><LayoutDashboard size={34} aria-hidden="true"/><strong>{project.title}</strong><div>{project.workflow.map(step => <span key={step}>{step}</span>)}</div><small>Illustrative system overview</small></div>;
}
export default function ProjectCard({ project }: { project: Project }) {
  return <article className="project-card"><ProjectVisual project={project}/><div className="project-content"><span className="project-category">{project.label}</span><h3>{project.title}</h3><p>{project.description}</p><div className="project-card-links"><a className="inline-link" href={'/portfolio/' + project.slug}>View case study <ArrowUpRight size={16} aria-hidden="true"/></a><a className="inline-link project-live-link" href={project.href} target="_blank" rel="noopener noreferrer">Visit website <ExternalLink size={15} aria-hidden="true"/></a></div></div></article>;
}
