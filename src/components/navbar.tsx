import './navbar.css'

interface menuItemsProps {
  title: string;
  link: string;
}

const menuItems: Array<menuItemsProps> = [
  {
    title: 'ABOUT',
    link: '/'
  },
  {
    title: 'EXPERIENCE',
    link: '/experience'
  },
  {
    title: 'PROJECTS',
    link: '/projects'
  },
  {
    title: 'RESUME',
    link: '/Sidharth Khabiya Resume.pdf'
  }
]

export default function Navbar() {
  return (
    <div className='navBar'>
      {menuItems.map(menuItem => 
        <li><a href={menuItem.link}>{menuItem.title}</a></li>
      )}
    </div>
  )
}
