import { useState, useRef, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { nav, company, tel, whatsappLink } from '../data/site.js'
import { Icon } from './Icons.jsx'
import Logo from './Logo.jsx'

export default function Navbar() {
  const [open, setOpen] = useState(null)      // desktop mega-menu key
  const [mobile, setMobile] = useState(false)  // mobile drawer
  const [mobileSection, setMobileSection] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const closeTimer = useRef(null)
  const location = useLocation()

  useEffect(() => { setMobile(false); setOpen(null) }, [location.pathname])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll(); window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(null); setMobile(false) } }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const enter = (key) => { clearTimeout(closeTimer.current); setOpen(key) }
  const leave = () => { closeTimer.current = setTimeout(() => setOpen(null), 120) }

  const active = nav.find(n => n.key === open)

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''} ${open ? 'nav--open' : ''}`}>
      <div className="nav__bar container">
        <Logo />

        <nav className="nav__links" onMouseLeave={leave} aria-label="Primary">
          {nav.map(item => (
            <div key={item.key} className="nav__item" onMouseEnter={() => enter(item.key)}>
              <button
                className={`nav__trigger ${open === item.key ? 'is-open' : ''}`}
                aria-expanded={open === item.key}
                onClick={() => setOpen(open === item.key ? null : item.key)}
              >
                {item.label}
                <Icon name="arrow" size={15} className="nav__chev" />
              </button>
            </div>
          ))}
          <Link to="/contact" className="nav__plain">Contact</Link>
        </nav>

        <div className="nav__cta">
          <a href={tel(company.phone)} className="nav__phone"><Icon name="phone" size={17} /> {company.phoneLocal}</a>
          <Link to="/contact" className="btn btn--navy nav__get">Request a quote</Link>
        </div>

        <button className="nav__burger" aria-label="Menu" aria-expanded={mobile} onClick={() => setMobile(v => !v)}>
          <Icon name={mobile ? 'close' : 'menu'} />
        </button>
      </div>

      {/* Desktop mega-menu */}
      {active && (
        <div className="mega" onMouseEnter={() => enter(active.key)} onMouseLeave={leave}>
          <div className="container mega__inner">
            <div className="mega__intro">
              <h3>{active.intro.title}</h3>
              <p className="muted">{active.intro.text}</p>
              <Link to={active.intro.to} className="textlink">
                Explore {active.label.toLowerCase()} <Icon name="arrow" size={16} className="arw" />
              </Link>
            </div>
            <div className="mega__cols">
              {active.columns.map((col, i) => (
                <div key={i} className="mega__col">
                  <div className="mega__heading">{col.heading}</div>
                  <ul>
                    {col.links.map((l, j) => (
                      <li key={j}>
                        <Link to={l.to} className="mega__link">
                          <span className="mega__link-label">{l.label}</span>
                          {l.desc && <span className="mega__link-desc">{l.desc}</span>}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile drawer */}
      <div className={`drawer ${mobile ? 'is-open' : ''}`}>
        {nav.map(item => (
          <div key={item.key} className="drawer__group">
            <button className="drawer__trigger" onClick={() => setMobileSection(s => s === item.key ? null : item.key)} aria-expanded={mobileSection === item.key}>
              {item.label}
              <Icon name="arrow" size={16} style={{ transform: mobileSection === item.key ? 'rotate(90deg)' : 'none', transition: 'transform .2s' }} />
            </button>
            {mobileSection === item.key && (
              <div className="drawer__panel">
                {item.columns.flatMap(c => c.links).map((l, i) => (
                  <Link key={i} to={l.to} className="drawer__link">{l.label}</Link>
                ))}
              </div>
            )}
          </div>
        ))}
        <Link to="/contact" className="drawer__trigger">Contact</Link>
        <div className="drawer__cta">
          <a href={tel(company.phone)} className="btn btn--navy"><Icon name="phone" size={17} /> Call {company.phoneLocal}</a>
          <a href={whatsappLink()} className="btn btn--ghost" target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={17} /> WhatsApp</a>
          <Link to="/contact" className="btn">Request a quote</Link>
        </div>
      </div>
      {mobile && <div className="drawer__scrim" onClick={() => setMobile(false)} />}
    </header>
  )
}
