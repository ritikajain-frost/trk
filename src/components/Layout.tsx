import { useEffect, useMemo, useState } from 'react'
import { Link, useRouter } from '../lib/router'

function useActivePath() {
  const { pathname } = useRouter()
  return pathname === '/' ? '/' : pathname.replace(/\/+$/, '')
}

function NavLink({
  to,
  label,
  onNavigate,
}: {
  to: string
  label: string
  onNavigate?: () => void
}) {
  const activePath = useActivePath()
  const isActive = useMemo(() => activePath === to, [activePath, to])
  return (
    <Link
      to={to}
      className={`nav__link ${isActive ? 'is-active' : ''}`}
      aria-label={label}
    >
      <span onClick={onNavigate}>{label}</span>
    </Link>
  )
}

export function Layout({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useRouter()

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || window.pageYOffset
      setScrolled(y > 32)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const hasDarkHero = pathname === '/' || pathname === '/about' || pathname === '/news'
  const headerClass =
    'header ' + (hasDarkHero && !scrolled ? 'header--top' : 'header--scrolled')

  return (
    <div className="app">
      <header className={headerClass}>
        <div className="container header__inner">
          <Link to="/" className="brand" aria-label="TRK Home">
            <span className="brand__mark">TRK</span>
            <span className="brand__text">
              <span className="brand__name">TRK</span>
              <span className="brand__tag">Real Estate</span>
            </span>
          </Link>

          <nav className="nav nav--desktop" aria-label="Primary navigation">
            <NavLink to="/" label="Home" />
            <NavLink to="/projects" label="Projects" />
            <NavLink to="/about" label="About" />
            <NavLink to="/news" label="News" />
            <NavLink to="/contact" label="Contact" />
          </nav>

          <div className="header__actions">
            <Link to="/contact" className="btn btn--primary btn--sm" aria-label="Get in touch">
              Get in touch
            </Link>
            <button
              className="icon-btn nav__toggle"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
              type="button"
            >
              <span className="icon-btn__lines" />
            </button>
          </div>
        </div>

        <div className={`nav nav--mobile ${menuOpen ? 'is-open' : ''}`} aria-label="Mobile navigation">
          <div className="container nav__mobileInner">
            <NavLink to="/" label="Home" onNavigate={() => setMenuOpen(false)} />
            <NavLink to="/projects" label="Projects" onNavigate={() => setMenuOpen(false)} />
            <NavLink to="/about" label="About" onNavigate={() => setMenuOpen(false)} />
            <NavLink to="/news" label="News" onNavigate={() => setMenuOpen(false)} />
            <NavLink to="/contact" label="Contact" onNavigate={() => setMenuOpen(false)} />
          </div>
        </div>
      </header>

      <main className="main">
        <div key={pathname} className="pageTransition">
          {children}
        </div>
      </main>

      <footer className="footer">
        <div className="container footer__grid">
          <div className="footer__brand">
            <div className="footer__logo">TRK</div>
            <p className="muted">
              Modern real estate development — design-forward homes, thoughtful communities, and
              long-term value.
            </p>
          </div>

          <div className="footer__col">
            <div className="footer__title">Explore</div>
            <Link to="/projects" className="footer__link" aria-label="Projects">
              Projects
            </Link>
            <Link to="/about" className="footer__link" aria-label="About">
              About
            </Link>
            <Link to="/news" className="footer__link" aria-label="News">
              News
            </Link>
          </div>

          <div className="footer__col">
            <div className="footer__title">Contact</div>
            <div className="footer__meta">hello@trk-estate.com</div>
            <div className="footer__meta">+1 (555) 012-TRK</div>
            <div className="footer__meta">Mon–Fri · 9:00–18:00</div>
          </div>

          <div className="footer__col">
            <div className="footer__title">Office</div>
            <div className="footer__meta">TRK Tower</div>
            <div className="footer__meta">Downtown District</div>
            <div className="footer__meta">Your City</div>
          </div>
        </div>

        <div className="container footer__bottom">
          <div className="muted">© {new Date().getFullYear()} TRK Real Estate. All rights reserved.</div>
          <div className="footer__bottomLinks">
            <a className="footer__miniLink" href="#" onClick={(e) => e.preventDefault()}>
              Privacy
            </a>
            <a className="footer__miniLink" href="#" onClick={(e) => e.preventDefault()}>
              Terms
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}

