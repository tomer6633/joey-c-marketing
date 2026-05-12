import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { SITE } from '../data/SiteData'

const NAV = [
  { label: 'About', href: '#about' },
  { label: 'Industries', href: '#industries' },
  { label: 'Process', href: '#process' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <>
      <motion.nav
        initial={{ y: -72, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/96 backdrop-blur-md shadow-sm border-b border-slate-100'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-1.5">
            <span className={`font-oswald font-bold text-lg uppercase tracking-widest transition-colors ${scrolled ? 'text-navy' : 'text-white'}`}>
              Joey C
            </span>
            <span className={`font-oswald font-bold text-lg uppercase tracking-widest transition-colors ${scrolled ? 'text-accent' : 'text-blue-200'}`}>
              Marketing
            </span>
          </a>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-7">
            {NAV.map(l => (
              <a
                key={l.label}
                href={l.href}
                className={`font-inter text-sm font-medium transition-colors ${scrolled ? 'text-slate-600 hover:text-accent' : 'text-white/75 hover:text-white'}`}
              >
                {l.label}
              </a>
            ))}
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.04, backgroundColor: '#1D4ED8' }}
              whileTap={{ scale: 0.97 }}
              className="font-inter text-sm font-semibold bg-accent text-white px-5 py-2.5 rounded-lg shadow"
            >
              Book a Free Demo
            </motion.a>
          </div>

          {/* Hamburger */}
          <button
            onClick={() => setOpen(v => !v)}
            className={`md:hidden p-2 ${scrolled ? 'text-navy' : 'text-white'}`}
          >
            <div className="w-5 space-y-1.5">
              <span className={`block h-0.5 transition-all duration-300 ${scrolled?'bg-navy':'bg-white'} ${open?'rotate-45 translate-y-2':''}`}/>
              <span className={`block h-0.5 transition-all duration-300 ${scrolled?'bg-navy':'bg-white'} ${open?'opacity-0':''}`}/>
              <span className={`block h-0.5 transition-all duration-300 ${scrolled?'bg-navy':'bg-white'} ${open?'-rotate-45 -translate-y-2':''}`}/>
            </div>
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="fixed top-16 inset-x-0 z-40 bg-white border-b border-slate-100 shadow-lg md:hidden"
          >
            <div className="flex flex-col px-6 py-5 gap-4">
              {NAV.map(l => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="font-inter text-sm font-medium text-slate-700 hover:text-accent transition-colors"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="w-full text-center font-inter font-semibold text-sm bg-accent text-white py-3 rounded-lg"
              >
                Book a Free Demo
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
