import './sidebar.css'
import Navigation from './navigation'
import SocialLinks from './socialLinks'

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-content">
        <div className="wordmark" aria-label="Sidharth Khabiya">SK<span>.</span></div>
        <h1>Sidharth<br />Khabiya</h1>
        <p className="intro">Software engineer and maker at heart.</p>
        <Navigation />
        <SocialLinks />
      </div>
    </aside>
  )
}
