import { useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { properties } from '../data/properties.js'
import { site } from '../data/site.js'
import AccountLink from './AccountLink.jsx'
import Footer from './Footer.jsx'
import ThemeToggle from './ThemeToggle.jsx'

export default function Layout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <header className="site-header">
        <div className="container site-header__row">
          <Link to="/" className="brand">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 11l9-8 9 8M5 9.5V21h14V9.5M10 21v-6h4v6" />
            </svg>
            {site.name}
          </Link>
          <nav aria-label="Main">
            {properties.map((p) => (
              <NavLink key={p.slug} to={`/stays/${p.slug}`}>{p.name}</NavLink>
            ))}
            <NavLink to="/contact">Contact</NavLink>
            <NavLink to="/calendar" className="nav-book">Book</NavLink>
          </nav>
        </div>
        <AccountLink />
        <ThemeToggle />
      </header>
      <main className="container">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
