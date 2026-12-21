import codeculeLogo from '../assets/projects/codecule.svg'
import grabcadLogo from '../assets/projects/grabcad.png'
import impulseLogo from '../assets/projects/project-impulse.png'
import snapcycleLogo from '../assets/projects/snapcycle.png'
import tetherLogo from '../assets/projects/tether.png'

export interface Experience {
  date: string
  title: string
  company: string
  description: string
  skills: string[]
}

export interface Project {
  name: string
  description: string
  url: string
  image: string
  kind: string
}

export const experiences: Experience[] = [
  {
    date: 'JUL 2023 — PRESENT',
    title: 'Fullstack Software Engineer',
    company: 'Goldman Sachs',
    description: 'Building and supporting full stack software for financial products, working across user interfaces, services, and cloud infrastructure.',
    skills: ['TypeScript', 'Java', 'Python', 'AWS', 'React', "C++"],
  },
  {
    date: 'FEB — JUN 2023',
    title: 'Data Structures and Algorithms Tutor',
    company: 'Baskin Engineering at UCSC',
    description: 'Part-time tutor for CSE 101, supporting students as they learned data structures and algorithms.',
    skills: ['Data Structures', 'Algorithms'],
  },
  {
    date: 'JUN — AUG 2022',
    title: 'Software Engineer Intern',
    company: 'Goldman Sachs',
    description: 'Contributed to application development and delivery workflows as part of an engineering team.',
    skills: ['TypeScript', 'REST APIs', 'Docker', 'CI/CD'],
  },
  {
    date: 'JUN — SEP 2021',
    title: 'Software Engineer Intern',
    company: 'Yahoo!',
    description: 'Worked on software and data tooling with a focus on Python and Java.',
    skills: ['Python', 'Java', 'Pandas', 'NumPy'],
  },
  {
    date: 'SEP 2015 — JUN 2019',
    title: 'Programmer / Designer',
    company: 'Irvington Robotics Academy',
    description: 'Competed in VEX Robotics competitions, designing in Fusion 360 and programming in RobotC.',
    skills: ['VEX Robotics', 'Fusion 360', 'RobotC'],
  },
]

export const projects: Project[] = [
  {
    name: 'Tether',
    description: 'An interactive study-group dashboard that visualizes classmates’ activity as a live network. Set your status, find others studying or relaxing, then connect through chat or group calls.',
    url: 'https://devpost.com/software/tether-2c8lxi',
    image: tetherLogo,
    kind: 'WEB APP',
  },
  {
    name: 'Codecule',
    description: 'A VS Code extension for graph-based development planning. Organize work as nodes, map relationships with directed or undirected links, and attach notes and files to each item.',
    url: 'https://github.com/nealpointerexception/codecule',
    image: codeculeLogo,
    kind: 'VS CODE EXTENSION',
  },
  {
    name: 'SnapCycle',
    description: 'An iOS app that classifies whether an object can be recycled, built with Swift and Core ML.',
    url: 'https://devpost.com/software/snapcycle-2o19hz',
    image: snapcycleLogo,
    kind: 'IOS APP',
  },
  {
    name: 'Project Impulse',
    description: 'A robotic hand designed and programmed from scratch. Parts were modeled in Fusion 360 and an Arduino was programmed in C++.',
    url: 'https://www.instructables.com/id/PROJECT-Impulse',
    image: impulseLogo,
    kind: 'ROBOTICS',
  },
  {
    name: 'GrabCAD',
    description: 'A collection of my 3D models, available for the public to download.',
    url: 'https://grabcad.com/sid-61',
    image: grabcadLogo,
    kind: '3D MODELS',
  },
]
