import './socialLinks.css'
import githubIcon from '../assets/socials/github.png'
import linkedinIcon from '../assets/socials/linkedin.png'

export default function SocialLinks() {
  return (
    <div className="social-links">
      <a className="social-icon" href="https://github.com/sidkhabiya" target="_blank" rel="noreferrer" aria-label="GitHub">
        <img src={githubIcon} alt="" />
      </a>
      <a className="social-icon" href="https://www.linkedin.com/in/sidharthkhabiya" target="_blank" rel="noreferrer" aria-label="LinkedIn">
        <img src={linkedinIcon} alt="" />
      </a>
    </div>
  )
}
