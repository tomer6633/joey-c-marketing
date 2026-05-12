import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { INDUSTRIES } from '../data/SiteData'

export default function Industries() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="industries" className="bg-surface py-28 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-14"
        >
          <span className="font-inter text-xs font-semibold uppercase tracking-[0.2em] text-accent mb-3 block">
            Industries We Serve
          </span>
          <h2
            className="font-oswald font-bold text-navy uppercase leading-tight"
            style={{ fontSize: 'clamp(1.9rem, 4.5vw, 3.2rem)' }}
          >
            No Matter What You Do,<br />
            <span className="text-accent">Your Business Needs a Website</span>
          </h2>
          <p className="font-inter text-muted mt-4 max-w-2xl mx-auto text-base leading-relaxed">
            We've built sites for businesses in every industry. If you have customers, we can help you get more of them online.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {INDUSTRIES.map((ind, i) => (
            <motion.div
              key={ind.name}
              initial={{ opacity: 0, y: 36, scale: 0.95 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.06 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4, boxShadow: '0 16px 40px rgba(3,105,161,0.12)' }}
              className="bg-white rounded-xl p-5 border border-border cursor-default transition-shadow duration-300"
            >
              <div className="text-3xl mb-3">{ind.icon}</div>
              <div className="font-oswald font-bold text-navy text-base uppercase tracking-wide mb-1 leading-tight">
                {ind.name}
              </div>
              <div className="font-oswald font-bold text-accent text-xl">{ind.stat}</div>
              <div className="font-inter text-xs text-muted mt-0.5 leading-snug">{ind.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA nudge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <p className="font-inter text-muted text-sm mb-5">
            Don't see your industry? We build for <strong className="text-navy">every type of business.</strong>
          </p>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.04, backgroundColor: '#1D4ED8' }}
            whileTap={{ scale: 0.97 }}
            className="inline-block font-inter font-semibold text-sm bg-accent text-white px-8 py-3.5 rounded-lg shadow-md"
          >
            See a Demo for Your Industry →
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
