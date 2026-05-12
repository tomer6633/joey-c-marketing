import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'motion/react'
import { PROCESS } from '../data/SiteData'

function ProcessCard({ step, index, totalInView }: { step: typeof PROCESS[0]; index: number; totalInView: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  const show = totalInView && isInView

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60, scale: 0.94 }}
      animate={show ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, boxShadow: '0 24px 48px rgba(3,105,161,0.14)' }}
      className="relative bg-white rounded-2xl p-7 border border-border shadow-sm group cursor-default transition-shadow duration-300"
    >
      {/* Step number watermark */}
      <div className="absolute top-5 right-5 font-oswald font-bold text-6xl text-navy/[0.04] leading-none select-none">
        {step.step}
      </div>

      {/* Icon circle */}
      <motion.div
        whileHover={{ scale: 1.12, backgroundColor: '#2563EB' }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center mb-5 text-accent group-hover:text-white transition-colors duration-300"
        style={{ transition: 'background-color 0.3s, color 0.3s' }}
      >
        <span
          className="w-6 h-6"
          dangerouslySetInnerHTML={{ __html: step.icon }}
        />
      </motion.div>

      {/* Progress bar */}
      <div className="h-1 bg-border rounded-full mb-5 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={show ? { width: `${25 * (index + 1)}%` } : {}}
          transition={{ duration: 0.9, delay: 0.4 + index * 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="h-full bg-gradient-to-r from-accent to-blue rounded-full"
        />
      </div>

      {/* Step label */}
      <div className="font-inter text-xs font-semibold text-accent uppercase tracking-widest mb-2">
        Step {step.step}
      </div>
      <h3 className="font-oswald font-bold text-navy text-xl uppercase tracking-wide mb-3">
        {step.title}
      </h3>
      <p className="font-inter text-slate-500 text-sm leading-relaxed">
        {step.desc}
      </p>
    </motion.div>
  )
}

export default function Process() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-40px' })

  // Connecting line progress
  const lineRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: lineRef, offset: ['start 80%', 'end 20%'] })
  const lineWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <section id="process" className="bg-white py-28 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-6"
        >
          <span className="font-inter text-xs font-semibold uppercase tracking-[0.2em] text-accent mb-3 block">
            My Process
          </span>
          <h2
            className="font-oswald font-bold text-navy uppercase leading-tight"
            style={{ fontSize: 'clamp(1.9rem, 4.5vw, 3.2rem)' }}
          >
            From Zero to{' '}
            <span className="text-accent">Live Website</span>
            {' '}in Days
          </h2>
          <p className="font-inter text-muted mt-4 max-w-xl mx-auto text-base">
            Four simple steps. No tech knowledge needed. You see the site before you pay a cent.
          </p>
        </motion.div>

        {/* Connecting line (desktop) */}
        <div ref={lineRef} className="hidden lg:block relative h-1 bg-border rounded-full mx-16 mb-10 overflow-hidden">
          <motion.div
            style={{ width: lineWidth }}
            className="absolute left-0 top-0 h-full bg-gradient-to-r from-accent via-blue to-accent rounded-full"
          />
          {/* Dots at each quarter */}
          {[0, 1, 2, 3].map(i => (
            <motion.div
              key={i}
              initial={{ scale: 0 }}
              animate={isInView ? { scale: 1 } : {}}
              transition={{ delay: 0.3 + i * 0.15, type: 'spring', bounce: 0.5 }}
              className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-accent rounded-full border-2 border-white shadow"
              style={{ left: `${i * 33.33}%` }}
            />
          ))}
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PROCESS.map((step, i) => (
            <ProcessCard key={step.step} step={step} index={i} totalInView={isInView} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="text-center mt-14"
        >
          <p className="font-inter text-muted text-sm mb-5">Ready to start? Step 1 is a free 20-minute call.</p>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.04, boxShadow: '0 12px 32px rgba(37,99,235,0.35)' }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 font-inter font-semibold text-sm bg-accent text-white px-8 py-3.5 rounded-lg shadow-md"
          >
            Start Step 1 — Book a Call
            <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
