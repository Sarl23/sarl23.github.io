import type { IconType } from 'react-icons'
import {
  FaDatabase,
  FaFacebook,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaMobileAlt,
  FaPaintBrush,
  FaTwitter,
} from 'react-icons/fa'
import { FaRegWindowRestore } from 'react-icons/fa6'

export const profile = {
  name: 'Sergio Rojas',
  greeting: "Hello World! I'm",
  roles: ['Frontend Web Developer', 'Software Engineer'],
  email: 'sergioandresrojasleon@gmail.com',
  quote: '"If something can be dreamed, it can be programmed."',
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about-me', label: 'About Me' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'Services' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

export type Experience = {
  role: string
  company: string
  companyUrl?: string
  period: string
  description: string
  technologies?: string[]
}

export const experience: Experience[] = [
  {
    role: 'Lecturer – Programming and Software Development',
    company: 'Universidad Pedagógica y Tecnológica de Colombia',
    companyUrl: 'https://www.uptc.edu.co/',
    period: 'Aug 2026 – Present',
    description: 'Teaching programming and software development courses.',
  },
  {
    role: 'Sr Frontend Web Developer',
    company: 'BPSmart',
    period: 'Dec 2025 – Jul 2026',
    description:
      'Designed and built a virtual agent management system that optimizes contact center processes through a text-based channel. Built "Control Centers" for real-time conversation orchestration, smart routing and automated management of virtual assistants for large banks in Latin America.',
    technologies: ['React', 'TypeScript'],
  },
  {
    role: 'Frontend Web Developer / Software Engineer',
    company: 'Freelance',
    period: 'Aug 2025 – Nov 2025',
    description:
      'Built a complete web application end to end: requirements, architecture, frontend development and deployment. Delivered modern, responsive interfaces and integrated backend services, with a focus on performance, accessibility and scalability.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Python', 'Firebase'],
  },
  {
    role: 'Frontend Web Developer',
    company: 'Inchcape Digital',
    period: 'Jan 2024 – Jun 2025',
    description:
      'Developed modules to optimize the vehicle selection and purchase process on platforms used by global automotive brands, improving user experience and system performance.',
    technologies: ['React', 'TypeScript'],
  },
  {
    role: 'Frontend Web Developer',
    company: 'Zelline',
    period: 'Nov 2021 – Jan 2024',
    description: 'Developed modules and components for a web application to manage sports and football matches.',
    technologies: ['React', 'Material UI'],
  },
  {
    role: 'Full Stack Developer',
    company: 'BPSmart',
    period: 'May 2020 – Oct 2021',
    description:
      'Supported and developed a virtual agent management system that optimizes call center processes through a text-based channel, helping capture potential clients in BPO processes.',
    technologies: ['React', 'Node.js'],
  },
  {
    role: 'Junior Frontend Web Developer',
    company: 'CONTROLER',
    period: 'Jul 2019 – Mar 2020',
    description:
      'Developed a web application to manage agricultural processes, improving information management for one of the main agricultural trade flows in large retail chains.',
    technologies: ['React'],
  },
]

export const github = {
  user: 'Sarl23',
  projectsLimit: 6,
  excludedRepos: ['Sarl23', 'sarl23.github.io'],
}

export const socials: { label: string; href: string; icon: IconType }[] = [
  { label: 'GitHub', href: 'https://github.com/Sarl23', icon: FaGithub },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sergio-rojas-2305/', icon: FaLinkedin },
  { label: 'Twitter', href: 'https://twitter.com/Sergio_Rojas05', icon: FaTwitter },
  { label: 'Instagram', href: 'https://www.instagram.com/sergio_rojas23/', icon: FaInstagram },
  { label: 'Facebook', href: 'https://www.facebook.com/sergioandres.rojasleon', icon: FaFacebook },
]

export const services: { title: string; icon: IconType }[] = [
  { title: 'Web Designer', icon: FaPaintBrush },
  { title: 'Database Administrator', icon: FaDatabase },
  { title: 'Front End Web Development', icon: FaRegWindowRestore },
  { title: 'Mobile Design', icon: FaMobileAlt },
]

export const skills = [
  'React JS',
  'React Native',
  'HTML5/CSS3',
  'Vue JS',
  'Figma',
  'Adobe Photoshop',
  'Adobe Illustrator',
  'MySQL | MariaDB',
  'JavaScript',
  'Node JS',
  'Python',
]
