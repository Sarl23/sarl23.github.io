import type { IconType } from 'react-icons'
import { FaDatabase, FaFacebook, FaGithub, FaInstagram, FaMobileAlt, FaPaintBrush, FaTwitter } from 'react-icons/fa'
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
  { id: 'services', label: 'Services' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

export const socials: { label: string; href: string; icon: IconType }[] = [
  { label: 'GitHub', href: 'https://github.com/Sarl23', icon: FaGithub },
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
