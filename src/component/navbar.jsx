import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import './navbar.css'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="navbar-wrapper">
      <div className="navbar">
        <div className="left">
          <a className="brand-link" href="#">
            Teejay <span>Technology</span>
          </a>
        </div>
        <button
          className="nav-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
        <nav className={`right${menuOpen ? ' is-open' : ''}`} id="primary-navigation">
          <a href="#About" onClick={closeMenu}>About</a>
          <a href="#work" onClick={closeMenu}>Work</a>
          <a href="#service" onClick={closeMenu}>Services</a>
          <a href="#process" onClick={closeMenu}>Process</a>
          <a href="#faq" onClick={closeMenu}>FAQ</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
          <a href="#contact" className="hire" onClick={closeMenu}>Hire Me</a>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
