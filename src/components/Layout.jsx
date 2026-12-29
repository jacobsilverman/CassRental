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
          <Link to="/" className="brand">{site.name}</Link>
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
