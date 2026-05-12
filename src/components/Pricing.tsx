import { useRef } from 'react'
import { motion, useInView } from 'motion/react'

const INCLUDES = [
  'Custom website design — zero templates',
  'Mobile-first, tested on every screen size',
  'SEO-ready structure & Google indexing',
  'Free domain setup & hosting configuration',
  'Booking & contact form integration',
  'Ongoing monthly updates & support',
  'First 3 months completely free',
]

export default function Pricing() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="pricing" className="bg-white py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-14"
        >
          <span className="font-inter text-xs font-semibold uppercase tracking-[0.2em] text-accent mb-3 block">Pricing</span>
          <h2
            className="font-oswald font-bold text-navy uppercase leading-tight"
            style={{ fontSize: 'clamp(1.9rem, 4.5vw, 3.2rem)' }}
          >
            Simple, Honest Pricing.{' '}
            <span className="text-accent">No Surprises.</span>
          </h2>
          <p className="font-inter text-muted mt-4 max-w-lg mx-auto text-base">
            One price. Everything included. You don't pay until you love the demo.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-4xl mx-auto items-stretch">
          {/* Main card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="bg-white rounded-2xl border border-border shadow-lg overflow-hidden"
          >
            <div className="bg-gradient-to-br from-navy to-[#0369A1] p-8 text-center">
              <div className="font-inter text-white/60 text-sm mb-2">One-time setup fee</div>
              <div className="font-oswald font-bold text-white text-7xl tracking-tight">$499</div>
              <div className="font-inter text-white/60 text-sm mt-3">
                then just <strong className="text-white">$49/month</strong> after 3 free months
              </div>
            </div>
            <div className="bg-emerald-50 border-b border-emerald-100 px-6 py-3 flex items-center justify-center gap-2">
              <svg className="w-4 h-4 text-emerald-500" viewBox="0 0 16 12" fill="none">
                <path d="M1.5 6l4 4L14.5 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span className="font-inter font-semibold text-emerald-700 text-sm">First 3 months completely FREE</span>
            </div>
            <div className="p-7">
              <div className="font-inter text-xs uppercase tracking-widest text-muted mb-5">What's included</div>
              <ul className="space-y-3">
                {INCLUDES.map(item => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 flex-shrink-0 w-5 h-5 bg-accent/10 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-accent" viewBox="0 0 10 8" fill="none">
                        <path d="M1 4l2.5 2.5L9 1" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </span>
                    <span className="font-inter text-sm text-slate-600">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right — risk removal + CTA */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-5"
          >
            {[
              { icon: '🎯', title: 'Demo First, Pay Later', desc: 'We build your full demo site before you pay anything. You only commit when you love what you see.' },
              { icon: '🔄', title: 'Unlimited Revisions', desc: "We keep refining until it's exactly right. No extra charges, no hourly rates — just until you're happy." },
              { icon: '🛡️', title: 'Cancel Anytime', desc: 'After your free period, month-to-month only. No long-term contracts, no cancellation fees.' },
              { icon: '📞', title: 'Always Reachable', desc: "One person, one number. Not a ticket system — a real conversation whenever you need it." },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="bg-surface rounded-xl p-5 border border-border flex gap-4"
              >
                <span className="text-2xl flex-shrink-0">{item.icon}</span>
                <div>
                  <div className="font-oswald font-bold text-navy text-base uppercase tracking-wide">{item.title}</div>
                  <div className="font-inter text-xs text-muted mt-1 leading-relaxed">{item.desc}</div>
                </div>
              </motion.div>
            ))}

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.03, boxShadow: '0 12px 32px rgba(37,99,235,0.35)' }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="block w-full text-center font-inter font-bold text-base bg-accent text-white py-4 rounded-xl shadow-md mt-2"
            >
              See Your Demo — Free
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
