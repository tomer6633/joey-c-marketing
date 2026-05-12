import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { TESTIMONIALS } from '../data/SiteData'

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="testimonials" className="bg-surface py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-14"
        >
          <span className="font-inter text-xs font-semibold uppercase tracking-[0.2em] text-accent mb-3 block">
            Client Results
          </span>
          <h2
            className="font-oswald font-bold text-navy uppercase leading-tight"
            style={{ fontSize: 'clamp(1.9rem, 4.5vw, 3.2rem)' }}
          >
            Real Businesses. <span className="text-accent">Real Results.</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4, boxShadow: '0 20px 48px rgba(3,105,161,0.1)' }}
              className="bg-white rounded-2xl p-7 border border-border shadow-sm transition-shadow duration-300"
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {[...Array(5)].map((_, j) => (
                  <svg key={j} className="w-4 h-4 text-amber-400" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M8 1l1.8 3.6L14 5.5l-3 2.9.7 4.1L8 10.4l-3.7 2.1.7-4.1-3-2.9 4.2-.9z"/>
                  </svg>
                ))}
              </div>
              {/* Quote */}
              <p className="font-inter text-slate-600 text-sm leading-relaxed italic mb-6">
                "{t.quote}"
              </p>
              {/* Author */}
              <div className="flex items-center gap-3">
                <img
                  src={t.img}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover border-2 border-border"
                />
                <div>
                  <div className="font-inter font-semibold text-navy text-sm">{t.name}</div>
                  <div className="font-inter text-xs text-accent">{t.business}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
