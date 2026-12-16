import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { course, profile } from '../data/site.js'

const navItems = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About Me' },
  // Deliverables stays active while reading a deliverable (e.g. the article).
  { to: '/deliverables', label: 'Deliverables', alsoActive: `${course.path}/articles/`, button: true },
]

function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link to="/" className="brand" aria-label={`${profile.name}, ePortfolio home`}>
          {profile.name}
          <span className="amp" aria-hidden="true">·</span>
          <span>ePortfolio</span>
        </Link>

        <button
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? 'Close' : 'Menu'}
        </button>

        <nav id="site-nav" className={`site-nav${open ? ' open' : ''}`} aria-label="Main">
          <ul className="nav-list">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) => {
                    const extra = item.alsoActive && pathname.startsWith(item.alsoActive)
                    return `nav-link${item.button ? ' btn-link' : ''}${isActive || extra ? ' active' : ''}`
                  }}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p className="footer-mark">{profile.name}</p>
        <p className="footer-sub">
          {profile.yearLevel} {profile.programShort} ·{' '}
          <span translate="no">{course.code}</span> {course.title}
        </p>
        <nav aria-label="Footer">
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Me</Link></li>
            <li><Link to={course.path}><span translate="no">{course.shortCode}</span>{' '}Course Overview</Link></li>
            <li><Link to="/deliverables">Deliverables</Link></li>
            <li><Link to={`${course.path}/articles/predictive-modeling-2026`}>Research Article</Link></li>
          </ul>
        </nav>
        <p className="fine">© 2026 {profile.name}. Written and designed for academic use.</p>
      </div>
    </footer>
  )
}

// Moves focus and scroll to the new page on route change, or to a hash target.
function RouteFocus({ mainRef }) {
  const { pathname, hash } = useLocation()
  const first = useRef(true)

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (el) {
        el.scrollIntoView()
        return
      }
    }
    window.scrollTo(0, 0)
    if (first.current) {
      first.current = false
      return
    }
    mainRef.current?.focus({ preventScroll: true })
  }, [pathname, hash, mainRef])

  return null
}

export default function Layout() {
  const mainRef = useRef(null)
  return (
    <>
      <a className="skip-link" href="#main">Skip to main content</a>
      <Header />
      <RouteFocus mainRef={mainRef} />
      <main id="main" ref={mainRef} tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
