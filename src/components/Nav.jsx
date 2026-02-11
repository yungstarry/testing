import { useState } from 'react'
import Button from './Button.jsx'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const items = [
    { href: '#hero', label: 'Home' },
    { href: '#overview', label: 'Overview' },
    { href: '#services', label: 'Services' },
    { href: '#philosophy', label: 'Philosophy' },
    { href: '#doula-vs-midwife', label: 'Doula vs Midwife' },
    { href: '#booking', label: 'Booking' },
  ]
  return (
    <header className="nav">
      <div className="container-lg nav-inner">
        <a href="#hero" className="nav-brand">
          <span className="nav-dot" />
          <span>Mide Birth Doula</span>
        </a>
        <nav className="nav-links">
          {items.map((i) => (
            <a key={i.href} href={i.href}>
              {i.label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <Button href="#booking">Book Now</Button>
        </div>
        <button
          className="nav-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            width="20"
            height="20"
          >
            <path d="M3 6h18M3 12h18M3 18h18" />
          </svg>
        </button>
      </div>
      <div className={`mobile-menu ${open ? 'open' : ''}`}>
        <div className="mobile-actions">
          <Button href="#booking">Book Now</Button>
        </div>
        {items.map((i) => (
          <a
            className="mobile-item"
            key={i.href}
            href={i.href}
            onClick={() => setOpen(false)}
          >
            {i.label}
          </a>
        ))}
      </div>
    </header>
  )
}
