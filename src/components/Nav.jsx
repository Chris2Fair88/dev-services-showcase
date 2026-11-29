import { useEffect, useRef } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { scrollOrNavigate } from '../utils/sectionLink'

function NavLinkItems({ navigate, location }) {
  return (
    <>
      <li><a href="#work" onClick={scrollOrNavigate(navigate, location, 'work')}>Work</a></li>
      <li><Link to="/services/">Services</Link></li>
      <li><a href="#about" onClick={scrollOrNavigate(navigate, location, 'about')}>About</a></li>
      <li><a href="#contact" onClick={scrollOrNavigate(navigate, location, 'contact')}>Contact</a></li>
      <li><Link to="/recruiters/">For recruiters</Link></li>
    </>
  )
}

export default function Nav() {
  const navigate = useNavigate()
  const location = useLocation()
  const menuRef = useRef(null)

  // Nav renders outside <Routes> and never remounts, so the disclosure menu
  // would otherwise stay open across a same-SPA navigation.
  useEffect(() => {
    if (menuRef.current) menuRef.current.open = false
  }, [location.pathname])

  return (
    <nav className="nav">
      <div className="container">
        <div className="nav-inner">
          <div className="nav-logo">Chris <span>Fairbanks</span></div>
          <ul className="nav-links">
            <NavLinkItems navigate={navigate} location={location} />
          </ul>
          <details className="nav-menu" ref={menuRef}>
            <summary className="nav-menu-trigger">Menu</summary>
            <ul className="nav-menu-list">
              <NavLinkItems navigate={navigate} location={location} />
            </ul>
          </details>
          <a href="#contact" className="nav-cta" onClick={scrollOrNavigate(navigate, location, 'contact')}>
            Work With Me
          </a>
        </div>
      </div>
    </nav>
  )
}
