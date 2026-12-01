import { useLanguage } from '../i18n/LanguageContext'
import { useEffect, useState } from 'react'
import LanguageToggle from './LanguageToggle'

const LINKS = [
  { href: '#about', key: 'about' },
  { href: '#case-studies', key: 'caseStudies' },
  { href: '#projects', key: 'projects' },
  { href: '#experience', key: 'experience' },
  { href: '#education', key: 'education' },
  { href: '#skills', key: 'skills' },
  { href: '#contact', key: 'contact' },
]

export default function Navbar() {
  const { t } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('modal-open', open)
  }, [open])

  return (
    <>
      <nav
        className={`fixed top-0 inset-x-0 z-40 flex items-center justify-between px-6 md:px-12 py-4 bg-white/90 backdrop-blur-md border-b border-hairline transition-shadow ${
          scrolled ? 'shadow-card' : ''
        }`}
      >
        <a href="#hero" className="font-display font-extrabold text-indigo text-lg tracking-tight">
          RS
        </a>
        <ul className="hidden lg:flex items-center gap-1">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm font-semibold text-muted hover:text-indigo hover:bg-offwhite rounded-full px-3 py-2 transition-colors"
              >
                {t.nav[l.key]}
              </a>
            </li>
          ))}
          <li>
            <a
              href="https://drive.google.com/file/d/1-2igf2luJsMVtNlFo-W2X5kLxV7RHmle/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 inline-block px-4 py-2 rounded-full bg-indigo text-white text-sm font-bold hover:bg-indigo-dark transition-colors"
            >
              {'Resum\u00e9 \u2197'}
            </a>
          </li>
          <li className="ml-2">
            <LanguageToggle />
          </li>
        </ul>
        <div className="flex items-center gap-3 lg:hidden">
          <LanguageToggle />
          <button
          onClick={() => setOpen(true)}
          aria-label={t.openMenu}
          className="flex flex-col justify-center gap-1.5 w-9 h-9 bg-offwhite rounded-lg"
        >
          <span className="h-0.5 bg-indigo rounded mx-2" />
          <span className="h-0.5 bg-indigo rounded mx-2" />
          <span className="h-0.5 bg-indigo rounded mx-2" />
          </button>
        </div>
      </nav>

      {/* mobile overlay */}
      <div
        className={`fixed inset-0 z-50 bg-indigo flex flex-col justify-center items-start px-8 gap-6 transition-all duration-300 lg:hidden ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <button
          onClick={() => setOpen(false)}
          aria-label={t.closeMenu}
          className="absolute top-6 right-6 text-white bg-white/10 rounded-lg px-3 py-2"
        >
          ✕
        </button>
        {LINKS.map((l) => (
          <a
            key={l.href}
            href={l.href}
            onClick={() => setOpen(false)}
            className="font-display text-2xl font-bold text-white/70 hover:text-amber transition-colors"
          >
            {t.nav[l.key]}
          </a>
        ))}
      </div>
    </>
  )
}
