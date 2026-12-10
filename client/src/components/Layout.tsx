import { useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'

export default function Layout() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header shell">
      <Link className="wordmark" to="/" aria-label="Daniel Allison, home">DA<span>Daniel Allison</span></Link>
      <nav aria-label="Main navigation">
        <NavLink to="/" end>Overview</NavLink><NavLink to="/projects">Work</NavLink><NavLink to="/about">About</NavLink><NavLink to="/contact">Contact <span aria-hidden="true">↗</span></NavLink>
      </nav>
    </header>
    <div id="main" tabIndex={-1}><Outlet /></div>
    <footer className="site-footer shell"><Link className="footer-name" to="/">Daniel T. Allison</Link><p>Backend development. London, Ontario.</p><a href="https://github.com/Duonye" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/daniel-allison-219818256/" target="_blank" rel="noreferrer">LinkedIn ↗</a><span className="footer-year">2026</span></footer>
  </>
}
