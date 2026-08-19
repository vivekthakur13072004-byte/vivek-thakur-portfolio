import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMenu, FiX, FiSun, FiMoon, FiDownload } from 'react-icons/fi'
import { scrollToSection } from '../utils/scrollTo'
import { profile } from '../data/portfolioData'

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -45% 0px' }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  const handleNav = (id) => {
    setOpen(false)
    scrollToSection(id)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-2' : 'py-4'
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <nav
          className={`glass flex items-center justify-between rounded-2xl px-4 py-3 shadow-glass transition-all ${
            scrolled ? 'shadow-glow/20' : ''
          }`}
          aria-label="Primary"
        >
          <button
            onClick={() => handleNav('hero')}
            className="font-display text-lg font-semibold tracking-tight text-ink"
          >
            VT<span className="text-violet">.</span>
          </button>

          <ul className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => handleNav(link.id)}
                  className={`mono-label rounded-full px-3 py-2 transition-colors ${
                    active === link.id
                      ? 'text-cyan'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-3 md:flex">
            <button
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="flex h-9 w-9 items-center justify-center rounded-full glass text-ink hover:text-cyan transition-colors"
            >
              {theme === 'dark' ? <FiSun /> : <FiMoon />}
            </button>
            <a
              href={profile.resumeUrl}
              download
              className="flex items-center gap-2 rounded-full bg-gradient-to-r from-violet to-cyan px-4 py-2 text-sm font-semibold text-void shadow-glow transition-transform hover:scale-105"
            >
              <FiDownload /> Resume
            </a>
          </div>

          <button
            className="flex h-9 w-9 items-center justify-center rounded-full glass text-ink md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="mx-5 mt-2 sm:mx-8"
          >
            <div className="glass flex flex-col gap-1 rounded-2xl p-3">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNav(link.id)}
                  className={`mono-label rounded-xl px-4 py-3 text-left transition-colors ${
                    active === link.id ? 'text-cyan' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <div className="mt-1 flex items-center gap-3 px-4">
                <button
                  onClick={toggleTheme}
                  className="flex h-9 w-9 items-center justify-center rounded-full glass text-ink"
                  aria-label="Toggle color theme"
                >
                  {theme === 'dark' ? <FiSun /> : <FiMoon />}
                </button>
                <a
                  href={profile.resumeUrl}
                  download
                  className="flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet to-cyan px-4 py-2 text-sm font-semibold text-void"
                >
                  <FiDownload /> Resume
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
