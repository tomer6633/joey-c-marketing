import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { SITE } from '../data/SiteData'

const TRUST = ['30+ Custom Sites Built', '4 Industries Served', 'London, Ontario', 'Always Mobile-First']

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const fade = useTransform(scrollYProgress, [0, 0.55], [1, 0])

  return (
    <section id="hero" ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Parallax BG */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1800&q=80"
          alt="Modern office"
          className="w-full h-full object-cover scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A]/93 via-[#0F172A]/85 to-[#0369A1]/70" />
        {/* Subtle grid overlay */}
        <div className="absolute inset-0 opacity-[0.04]" style={{backgroundImage:'linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)',backgroundSize:'60px 60px'}}/>
      </motion.div>

      {/* Glow orbs */}
      <div className="absolute top-1/3 right-[8%] w-72 h-72 rounded-full bg-accent/20 blur-[80px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-[5%] w-96 h-96 rounded-full bg-blue/10 blur-[100px] pointer-events-none" />

      {/* Content */}
      <motion.div style={{ y: contentY, opacity: fade }} className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/15 rounded-full px-4 py-1.5 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-inter text-xs text-white/80 tracking-widest uppercase">Now accepting new clients</span>
        </motion.div>

        {/* Headline — word by word */}
        <div className="overflow-hidden mb-4">
          {'Your Business Deserves a'.split(' ').map((word, i) => (
            <motion.span
              key={i}
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.35 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block mr-3 font-oswald font-bold text-white uppercase"
              style={{ fontSize: 'clamp(2.4rem, 6vw, 5.5rem)', lineHeight: 1 }}
            >
              {word}
            </motion.span>
          ))}
        </div>
        <div className="overflow-hidden mb-8">
          {'Website That Sells'.split(' ').map((word, i) => (
            <motion.span
              key={i}
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.7 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className={`inline-block mr-3 font-oswald font-bold uppercase ${word === 'Sells' ? 'text-accent' : 'text-white'}`}
              style={{ fontSize: 'clamp(2.4rem, 6vw, 5.5rem)', lineHeight: 1 }}
            >
              {word === 'Sells'
                ? <span className="relative">
                    {word}
                    <motion.span
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ delay: 1.3, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute bottom-0 left-0 right-0 h-[5px] bg-accent/50 origin-left"
                    />
                  </span>
                : word}
            </motion.span>
          ))}
        </div>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.05 }}
          className="font-inter text-white/65 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-light"
        >
          {SITE.sub}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 1.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.04, boxShadow: '0 12px 32px rgba(37,99,235,0.5)' }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="w-full sm:w-auto font-inter font-semibold text-base bg-accent text-white px-10 py-4 rounded-lg shadow-xl flex items-center justify-center gap-2"
          >
            Book a Free Demo
            <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </motion.a>
          <motion.a
            href={`tel:${SITE.phone}`}
            whileHover={{ scale: 1.04, backgroundColor: 'rgba(255,255,255,0.12)' }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="w-full sm:w-auto font-inter font-semibold text-base border-2 border-white/30 text-white px-10 py-4 rounded-lg flex items-center justify-center gap-2"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.62 3.38 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 6 6l.96-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            {SITE.phoneDisplay}
          </motion.a>
        </motion.div>

        {/* Trust strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.8 }}
          className="mt-16 flex flex-wrap justify-center gap-x-8 gap-y-3"
        >
          {TRUST.map((t, i) => (
            <div key={i} className="flex items-center gap-2">
              <svg className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" viewBox="0 0 12 10" fill="none">
                <path d="M1 5l3 3.5L11 1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span className="font-inter text-xs text-white/50 tracking-wide">{t}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
      >
        <span className="font-inter text-[10px] tracking-widest text-white/25 uppercase">Scroll</span>
        <motion.div animate={{ y: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}>
          <svg width="12" height="7" viewBox="0 0 12 7" fill="none">
            <path d="M1 1l5 4.5L11 1" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </motion.div>
      </motion.div>
    </section>
  )
}
