import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { navLinks } from '../data/content'
import { IconMenu, IconClose } from './Icons'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30)
      const sections = navLinks.map((l) => l.href.slice(1))
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && el.getBoundingClientRect().top <= 120) {
          setActiveSection(sections[i])
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${scrolled ? 'py-3' : 'py-5'}`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className={`flex items-center justify-between px-6 py-3.5 rounded-full transition-all duration-400 ${
            scrolled
              ? 'bg-white/95 backdrop-blur-md border border-gold-100 shadow-lg shadow-gold-500/5'
              : 'bg-white/80 backdrop-blur-sm border border-white/50'
          }`}>
            <a href="#home" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full gradient-gold flex items-center justify-center text-white font-serif font-bold text-lg">
                A
              </div>
              <div className="hidden sm:block">
                <span className="block font-serif text-base font-semibold text-ink leading-tight">Aurum Legal</span>
                <span className="block text-[9px] uppercase tracking-[0.3em] text-gold-600">Solutions</span>
              </div>
            </a>

            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.slice(1)
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                      isActive ? 'text-gold-700' : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 bg-gold-50 rounded-full -z-10 border border-gold-100"
                      />
                    )}
                  </a>
                )
              })}
            </nav>

            <div className="flex items-center gap-3">
              <motion.a
                href="#inquiry"
                whileHover={{ scale: 1.03 }}
                className="hidden sm:inline-flex px-5 py-2.5 gradient-gold text-white text-sm font-semibold rounded-full shadow-md shadow-gold-500/20"
              >
                Book a Consultation
              </motion.a>
              <button
                type="button"
                onClick={() => setMenuOpen(!menuOpen)}
                className="lg:hidden p-2 text-ink rounded-full hover:bg-gold-50"
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              >
                {menuOpen ? <IconClose /> : <IconMenu />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lg:hidden fixed inset-0 z-40 bg-white"
          >
            <motion.nav className="flex flex-col justify-center h-full px-10 gap-2">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setMenuOpen(false)}
                  className="py-4 text-2xl font-serif text-ink hover:text-gold-600 border-b border-gold-50"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="#inquiry"
                onClick={() => setMenuOpen(false)}
                className="mt-6 text-center px-8 py-4 gradient-gold text-white font-semibold rounded-full"
              >
                Book a Consultation
              </motion.a>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
