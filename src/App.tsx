import './App.css'
import AboutSection from './components/aboutSection'
import ExperienceCard from './components/experienceCard'
import ProjectCard from './components/projectCard'
import Sidebar from './components/sidebar'
import { experiences, projects } from './data/portfolioData'

function App() {
  return (
    <div className="portfolio">
      <Sidebar />

      <main className="content">
        <AboutSection />

        <section id="experience" className="section">
          <h2 className="section-title">Experience</h2>
          <div className="experience-list">
            {experiences.map((experience) => (
              <ExperienceCard key={experience.title + experience.date} experience={experience} />
            ))}
          </div>
        </section>

        <section id="projects" className="section projects-section">
          <h2 className="section-title">Projects</h2>
          <div className="project-list">
            {projects.map((project) => <ProjectCard key={project.name} project={project} />)}
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
