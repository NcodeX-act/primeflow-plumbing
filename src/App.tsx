import Header from './components/Layout/Header'
import Footer from './components/Layout/Footer'
import StickyMobileCTA from './components/Sections/StickyMobileCTA'
import Hero from './components/Sections/Hero'
import TrustBar from './components/Sections/TrustBar'
import Services from './components/Sections/Services'
import WhyChooseUs from './components/Sections/WhyChooseUs'
import Process from './components/Sections/Process'
import Gallery from './components/Sections/Gallery'
import Testimonials from './components/Sections/Testimonials'
import ServiceAreas from './components/Sections/ServiceAreas'
import Team from './components/Sections/Team'
import FAQ from './components/Sections/FAQ'
import Contact from './components/Sections/Contact'
import CTA from './components/Sections/CTA'

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <WhyChooseUs />
        <Process />
        <Gallery />
        <Testimonials />
        <ServiceAreas />
        <Team />
        <FAQ />
        <Contact />
        <CTA />
      </main>
      <Footer />
      <StickyMobileCTA />
    </div>
  )
}

export default App
