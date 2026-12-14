import { useState } from 'react'
import { navLinks } from '../data/profile.ts'

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="header">
      <nav className="container nav" aria-label="Main">
        <a href="#home" className="nav__brand">
          SR
        </a>
        <button
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="nav-menu"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
        <ul id="nav-menu" className={`nav__menu${open ? ' is-open' : ''}`}>
          {navLinks.map((link) => (
            <li key={link.id}>
              <a href={`#${link.id}`} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
