import './projectCard.css'
import type { Project } from '../data/portfolioData'

interface ProjectCardProps {
  project: Project
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const logoClass = project.name.toLowerCase().replace(/ /g, '-')

  return (
    <a className="project-card" href={project.url} target="_blank" rel="noreferrer">
      <span className={`project-logo project-logo-${logoClass}`} aria-hidden="true">
        <img src={project.image} alt="" />
      </span>
      <div>
        <p className="project-kind">{project.kind}</p>
        <h3>{project.name}</h3>
        <p className="card-copy">{project.description}</p>
      </div>
      <span className="project-arrow" aria-hidden="true">↗</span>
    </a>
  )
}
