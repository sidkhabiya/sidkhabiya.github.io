import './experienceCard.css'
import type { Experience } from '../data/portfolioData'

interface ExperienceCardProps {
  experience: Experience
}

export default function ExperienceCard({ experience }: ExperienceCardProps) {
  return (
    <article className="experience-card">
      <p className="date">{experience.date}</p>
      <div>
        <h3>{experience.title} <span className="at">at</span> {experience.company}</h3>
        <p className="card-copy">{experience.description}</p>
        <ul className="tags">
          {experience.skills.map((skill) => <li key={skill}>{skill}</li>)}
        </ul>
      </div>
    </article>
  )
}
