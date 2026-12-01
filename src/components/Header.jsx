import { useState } from 'react'
import './Header.css'

// Links to the sections of the home page and to my CV.
// external – the link goes to another site, opens in a new tab and is shown as a lime button.
const navLinks = [
  { href: '/#about', label: 'About' },
  { href: '/#skills', label: 'Skills' },
  { href: '/#work', label: 'Projects' },
  { href: '/#journey', label: 'Experience' },
  { href: '/#contact', label: 'Contact' },
  { href: 'https://alakhmakova.github.io/cv-page/', label: 'My CV', external: true },
]

// Site header: a rounded bar with the name and the navigation.
// On small screens the navigation opens and closes with the menu button.
function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  function toggleMenu() {
    setIsMenuOpen(!isMenuOpen)
  }

  function closeMenu() {
    setIsMenuOpen(false)
  }

  return (
    <header className="header">
      <div className="container">
        <div className="header-bar">
          <a href="/" className="logo">Anastasiya Lakhmakova</a>

          <button className="menu-button" onClick={toggleMenu} aria-expanded={isMenuOpen}>
            {isMenuOpen ? 'Close' : 'Menu'}
          </button>

          <nav className={isMenuOpen ? 'nav nav-open' : 'nav'}>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className={link.external ? 'nav-cv' : undefined}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noreferrer' : undefined}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header
