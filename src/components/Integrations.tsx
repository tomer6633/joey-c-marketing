import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { INTEGRATIONS } from '../data/SiteData'

export default function Integrations() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="integrations" className="bg-surface py-28 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header — matches Industries exactly */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-14"
        >
          <span className="font-inter text-xs font-semibold uppercase tracking-[0.2em] text-accent mb-3 block">
            Payments & Integrations
          </span>
          <h2
            className="font-oswald font-bold text-navy uppercase leading-tight"
            style={{ fontSize: 'clamp(1.9rem, 4.5vw, 3.2rem)' }}
          >
            Everything Your Site <span className="text-accent">Needs to Run</span>
          </h2>
          <p className="font-inter text-muted mt-4 max-w-2xl mx-auto text-base leading-relaxed">
            From taking payments to booking calls — we integrate the tools that make your site do real work for your business.
          </p>
        </motion.div>

        {/* Grid — same layout as Industries */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {INTEGRATIONS.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 36, scale: 0.95 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.06 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4, boxShadow: '0 16px 40px rgba(3,105,161,0.12)' }}
              className="bg-white rounded-xl p-5 border border-border cursor-default transition-shadow duration-300"
            >
              <div className="text-3xl mb-3">{item.icon}</div>
              <div className="font-oswald font-bold text-navy text-base uppercase tracking-wide mb-1 leading-tight">
                {item.name}
              </div>
              <div className="font-inter text-xs text-muted mt-0.5 leading-snug">{item.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
