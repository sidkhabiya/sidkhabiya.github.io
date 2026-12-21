import './navigation.css'
import { useEffect, useState } from 'react'
import resumeUrl from '../assets/navigation/Sidharth Khabiya Resume.pdf?url'

const menuItems = [
  { title: 'ABOUT', link: '#about' },
  { title: 'EXPERIENCE', link: '#experience' },
  { title: 'PROJECTS', link: '#projects' },
  { title: 'RESUME', link: resumeUrl },
]

export default function Navigation() {
  const [activeSection, setActiveSection] = useState('about')

  useEffect(() => {
    const updateActiveSection = () => {
      const threshold = Math.min(140, window.innerHeight * 0.22)
      let current = 'about'
      for (const id of ['about', 'experience', 'projects']) {
        const section = document.getElementById(id)
        if (section && section.getBoundingClientRect().top <= threshold) current = id
      }
      setActiveSection(current)
    }

    updateActiveSection()
    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('resize', updateActiveSection)
    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
    }
  }, [])

  return (
    <nav className="site-navigation" aria-label="Main navigation">
      {menuItems.map((item) => (
        <a
          key={item.title}
          href={item.link}
          target={item.title === 'RESUME' ? '_blank' : undefined}
          rel={item.title === 'RESUME' ? 'noreferrer' : undefined}
          aria-current={item.link === `#${activeSection}` ? 'location' : undefined}
        >
          {item.title}
        </a>
      ))}
    </nav>
  )
}
