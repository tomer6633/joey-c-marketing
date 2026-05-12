import { useRef, useState } from 'react'
import { motion, useInView } from 'motion/react'
import { SITE } from '../data/SiteData'

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  const [form, setForm] = useState({ name: '', email: '', phone: '', business: '', message: '' })
  const [sent, setSent] = useState(false)

  const INPUT = 'w-full bg-white border border-border rounded-lg font-inter text-sm text-navy px-4 py-3.5 placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all duration-200'

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Website Inquiry — ${form.name} (${form.business})`)
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nBusiness: ${form.business}\n\n${form.message}`)
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <section id="contact" className="bg-navy py-28 px-6 relative overflow-hidden">
      {/* BG pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{backgroundImage:'linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)',backgroundSize:'50px 50px'}}/>
      <div className="absolute top-0 right-[10%] w-96 h-96 rounded-full bg-accent/15 blur-[100px] pointer-events-none"/>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-14"
        >
          <span className="font-inter text-xs font-semibold uppercase tracking-[0.2em] text-blue-300 mb-3 block">
            Let's Work Together
          </span>
          <h2
            className="font-oswald font-bold text-white uppercase leading-tight"
            style={{ fontSize: 'clamp(1.9rem, 4.5vw, 3.2rem)' }}
          >
            Ready to Get More Clients?
          </h2>
          <p className="font-inter text-white/50 mt-4 max-w-md mx-auto text-base">
            Book a free call, fill out the form, or just send a text. We'll have your demo ready in 48 hours.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-start max-w-4xl mx-auto">
          {/* Left — contact methods */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-4"
          >
            {[
              { icon: '📞', label: 'Call or Text', value: SITE.phoneDisplay, href: `tel:${SITE.phone}`, sub: 'Mon–Fri, 9am–7pm ET' },
              { icon: '✉️', label: 'Email', value: SITE.email, href: `mailto:${SITE.email}`, sub: 'Reply within 4 hours' },
              { icon: '📍', label: 'Location', value: SITE.location, href: null, sub: 'Serving clients worldwide' },
            ].map(item => (
              <div key={item.label} className="bg-white/6 backdrop-blur-sm border border-white/10 rounded-xl p-5">
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 bg-accent/20 rounded-xl flex items-center justify-center text-xl flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <div className="font-inter text-xs text-white/40 uppercase tracking-widest">{item.label}</div>
                    {item.href
                      ? <a href={item.href} className="font-oswald font-bold text-white text-lg uppercase tracking-wide hover:text-blue-300 transition-colors">{item.value}</a>
                      : <div className="font-oswald font-bold text-white text-lg uppercase tracking-wide">{item.value}</div>
                    }
                    <div className="font-inter text-xs text-white/35 mt-0.5">{item.sub}</div>
                  </div>
                </div>
              </div>
            ))}

            {/* Big call button */}
            <motion.a
              href={`tel:${SITE.phone}`}
              whileHover={{ scale: 1.02, boxShadow: '0 12px 32px rgba(37,99,235,0.5)' }}
              whileTap={{ scale: 0.98 }}
              className="block w-full text-center font-inter font-bold text-base bg-accent text-white py-5 rounded-xl shadow-lg"
            >
              📞 Call Now — {SITE.phoneDisplay}
            </motion.a>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white/6 border border-white/10 rounded-2xl p-10 text-center"
              >
                <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-emerald-400" viewBox="0 0 24 24" fill="none">
                    <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h3 className="font-oswald font-bold text-white text-2xl uppercase mb-2">Message Sent!</h3>
                <p className="font-inter text-white/50 text-sm">I'll be in touch within a few hours.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white/6 backdrop-blur-sm border border-white/10 rounded-2xl p-7 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="font-inter text-xs uppercase tracking-wider text-white/40 block mb-1.5">Your Name *</label>
                    <input type="text" required placeholder="John Smith" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className={INPUT}/>
                  </div>
                  <div>
                    <label className="font-inter text-xs uppercase tracking-wider text-white/40 block mb-1.5">Phone *</label>
                    <input type="tel" required placeholder="(519) 555-0100" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className={INPUT}/>
                  </div>
                </div>
                <div>
                  <label className="font-inter text-xs uppercase tracking-wider text-white/40 block mb-1.5">Email *</label>
                  <input type="email" required placeholder="john@business.com" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className={INPUT}/>
                </div>
                <div>
                  <label className="font-inter text-xs uppercase tracking-wider text-white/40 block mb-1.5">Business Name</label>
                  <input type="text" placeholder="Your Business" value={form.business} onChange={e => setForm({...form, business: e.target.value})} className={INPUT}/>
                </div>
                <div>
                  <label className="font-inter text-xs uppercase tracking-wider text-white/40 block mb-1.5">What do you need?</label>
                  <textarea rows={4} placeholder="Tell me about your business and what you're looking for..." value={form.message} onChange={e => setForm({...form, message: e.target.value})} className={INPUT + ' resize-none'}/>
                </div>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02, backgroundColor: '#1D4ED8' }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="w-full font-inter font-semibold text-base bg-accent text-white py-4 rounded-xl shadow-md"
                >
                  Send My Inquiry →
                </motion.button>
                <p className="font-inter text-xs text-white/25 text-center">No spam. I reply personally within a few hours.</p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
