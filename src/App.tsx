import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Industries from './components/Industries'
import Process from './components/Process'
import Integrations from './components/Integrations'
import Pricing from './components/Pricing'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'
import TapToCall from './components/TapToCall'

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Industries />
      <Process />
      <Integrations />
      <Pricing />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
      <TapToCall />
    </div>
  )
}
