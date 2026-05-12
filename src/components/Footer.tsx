import { SITE } from '../data/SiteData'

const NAV = ['About','Industries','Process','Pricing','FAQ','Contact']

export default function Footer() {
  return (
    <footer className="bg-[#0A0F1C] py-12 px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="font-oswald font-bold text-xl text-white uppercase tracking-widest mb-1">
              Joey C <span className="text-accent">Marketing</span>
            </div>
            <div className="font-inter text-xs text-white/35">{SITE.location}</div>
            <div className="font-inter text-xs text-white/35 mt-0.5">Websites that generate real leads</div>
          </div>

          {/* Links */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {NAV.map(l => (
              <a key={l} href={`#${l.toLowerCase()}`} className="font-inter text-sm text-white/40 hover:text-white transition-colors">
                {l}
              </a>
            ))}
          </div>

          {/* Contact */}
          <div className="text-center md:text-right space-y-1">
            <a href={`tel:${SITE.phone}`} className="block font-inter text-sm text-white/50 hover:text-white transition-colors">
              {SITE.phoneDisplay}
            </a>
            <a href={`mailto:${SITE.email}`} className="block font-inter text-sm text-white/50 hover:text-white transition-colors">
              {SITE.email}
            </a>
          </div>
        </div>

        <div className="border-t border-white/5 pt-6 text-center">
          <p className="font-inter text-xs text-white/20">
            © {SITE.year} Joey C Marketing. All rights reserved. · London, Ontario, Canada
          </p>
        </div>
      </div>
    </footer>
  )
}
