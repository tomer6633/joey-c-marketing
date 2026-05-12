import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'motion/react'
import { FAQS } from '../data/SiteData'

function FAQItem({ faq, index, parentInView }: { faq: typeof FAQS[0]; index: number; parentInView: boolean }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={parentInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.08 + index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className="border border-border rounded-xl overflow-hidden bg-white"
    >
      <button
        onClick={() => setOpen(v => !v)}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-surface transition-colors duration-200"
      >
        <span className="font-inter font-semibold text-navy text-sm pr-4">{faq.q}</span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="flex-shrink-0 w-7 h-7 bg-accent/10 rounded-full flex items-center justify-center text-accent"
        >
          <svg className="w-3.5 h-3.5" viewBox="0 0 14 14" fill="none">
            <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
          </svg>
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 pt-1">
              <p className="font-inter text-slate-500 text-sm leading-relaxed">{faq.a}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="faq" className="bg-white py-28 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-12"
        >
          <span className="font-inter text-xs font-semibold uppercase tracking-[0.2em] text-accent mb-3 block">
            FAQ
          </span>
          <h2
            className="font-oswald font-bold text-navy uppercase leading-tight"
            style={{ fontSize: 'clamp(1.9rem, 4.5vw, 3.2rem)' }}
          >
            Common Questions, <span className="text-accent">Straight Answers</span>
          </h2>
        </motion.div>

        <div className="space-y-3">
          {FAQS.map((faq, i) => (
            <FAQItem key={faq.q} faq={faq} index={i} parentInView={isInView} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="text-center mt-10"
        >
          <p className="font-inter text-muted text-sm mb-4">Still have questions?</p>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.04, backgroundColor: '#1D4ED8' }}
            whileTap={{ scale: 0.97 }}
            className="inline-block font-inter font-semibold text-sm bg-accent text-white px-7 py-3 rounded-lg"
          >
            Ask Me Directly →
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
