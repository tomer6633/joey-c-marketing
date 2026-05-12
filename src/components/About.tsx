import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'motion/react'

const DIFFS = [
  { n: '6+', label: 'Years of Experience' },
  { n: '50+', label: 'Sites Delivered' },
  { n: '100%', label: 'Client Satisfaction' },
  { n: '48hr', label: 'Demo Turnaround' },
]

export default function About() {
  const ref = useRef<HTMLDivElement>(null)
  const imgRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  const { scrollYProgress } = useScroll({ target: imgRef, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])

  return (
    <section id="about" className="bg-white py-28 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
        {/* Image column */}
        <motion.div
          ref={imgRef}
          initial={{ opacity: 0, x: -60 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/5] max-w-md mx-auto lg:mx-0">
            <motion.img
              style={{ y: imgY }}
              src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800&q=80"
              alt="Joey C Marketing"
              className="w-full h-[110%] object-cover -mt-[5%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />
          </div>
          {/* Floating credential card */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.5, type: 'spring', bounce: 0.3 }}
            className="absolute -right-4 bottom-8 lg:-right-10 bg-white border border-border rounded-xl shadow-xl px-5 py-4 max-w-[180px]"
          >
            <div className="font-oswald font-bold text-accent text-3xl">6+</div>
            <div className="font-inter text-xs text-muted mt-0.5 leading-snug">Years building sites that convert</div>
          </motion.div>
          {/* Blue accent bar */}
          <div className="absolute -left-3 top-12 bottom-12 w-1.5 bg-gradient-to-b from-accent to-blue rounded-full hidden lg:block" />
        </motion.div>

        {/* Text column */}
        <div ref={ref}>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="font-inter text-xs font-semibold uppercase tracking-[0.2em] text-accent mb-4 block"
          >
            About Joey C Marketing
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-oswald font-bold text-navy uppercase leading-tight mb-6"
            style={{ fontSize: 'clamp(1.9rem, 4vw, 3rem)' }}
          >
            We Build Sites That <span className="text-accent">Fill Your Calendar</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="font-inter text-slate-500 text-base leading-relaxed mb-5"
          >
            With over 6 years building custom websites for businesses across North America, I've learned one thing: most agencies build pretty sites. I build sites that actually generate calls, bookings, and revenue.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.22 }}
            className="font-inter text-slate-500 text-base leading-relaxed mb-10"
          >
            My approach is simple: I research your business, build a live demo before you pay anything, and only charge when you love what you see. No agencies to deal with, no templates, no runarounds — just clean, fast, conversion-focused websites built to grow with you.
          </motion.p>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-4 mb-10">
            {DIFFS.map((d, i) => (
              <motion.div
                key={d.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                className="bg-surface rounded-xl px-4 py-4 border border-border"
              >
                <div className="font-oswald font-bold text-accent text-2xl">{d.n}</div>
                <div className="font-inter text-xs text-muted mt-0.5">{d.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Why choose */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.6 }}
          >
            {[
              'Demo site built before you commit to anything',
              'Unlimited revisions — you pay when you\'re happy',
              'First 3 months of hosting and support, free',
              'One person, one phone number — always available',
            ].map((item) => (
              <div key={item} className="flex items-start gap-3 mb-3">
                <span className="mt-1 flex-shrink-0 w-4 h-4 bg-accent/15 rounded-full flex items-center justify-center">
                  <svg className="w-2.5 h-2.5 text-accent" viewBox="0 0 10 8" fill="none">
                    <path d="M1 4l2.5 2.5L9 1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
                <span className="font-inter text-sm text-slate-600">{item}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
