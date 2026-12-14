import { ArrowUpRight, LayoutDashboard } from 'lucide-react';
import type { Project } from '../data/projects';
export function ProjectVisual({ project }: { project: Project }) {
  return project.image ? <div className="project-media"><img src={project.image} alt={project.alt} loading="lazy" decoding="async"/></div> :
    <div className="project-media project-diagram" aria-label="Illustrative business workflow, not a screenshot"><LayoutDashboard size={34} aria-hidden="true"/><strong>{project.title}</strong><div>{project.workflow.map(step => <span key={step}>{step}</span>)}</div><small>Illustrative system overview</small></div>;
}
export default function ProjectCard({ project }: { project: Project }) {
  return <article className="project-card"><ProjectVisual project={project}/><div className="project-content"><span className="project-category">{project.label}</span><h3>{project.title}</h3><p>{project.description}</p><a className="inline-link" href={'/portfolio/' + project.slug}>View case study <ArrowUpRight size={16} aria-hidden="true"/></a></div></article>;
}
