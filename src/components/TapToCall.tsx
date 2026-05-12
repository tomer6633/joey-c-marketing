import { motion } from 'motion/react'
import { SITE } from '../data/SiteData'

export default function TapToCall() {
  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ delay: 1.8, type: 'spring', stiffness: 200, damping: 28 }}
      className="fixed bottom-0 inset-x-0 z-50 md:hidden"
    >
      <a
        href="#contact"
        className="flex items-center justify-center gap-2 bg-accent text-white font-inter font-bold text-sm py-4 w-full shadow-2xl"
        style={{ paddingBottom: 'max(1rem, env(safe-area-inset-bottom))' }}
      >
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.62 3.38 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 6 6l.96-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
        </svg>
        Book a Free Demo — {SITE.phoneDisplay}
      </a>
    </motion.div>
  )
}
