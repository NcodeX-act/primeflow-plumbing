import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Menu, Phone } from 'lucide-react'
import MobileNav from './MobileNav'

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Services', href: '#services' },
  { name: 'About', href: '#about' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'FAQ', href: '#faq' },
  { name: 'Contact', href: '#contact' },
]

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-navy/95 backdrop-blur-lg shadow-lg' : 'bg-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="container-custom">
          <div className="flex items-center justify-between h-20 lg:h-24">
            <motion.a href="#home" className="flex items-center space-x-2" whileHover={{ scale: 1.05 }}>
              <div className="w-10 h-10 bg-orange rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">P</span>
              </div>
              <span className="text-2xl font-bold text-white">PrimeFlow</span>
            </motion.a>

            <nav className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-white/90 hover:text-orange transition-colors duration-200 font-medium"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            <div className="hidden lg:flex items-center space-x-4">
              <a href="tel:+18005551234" className="flex items-center space-x-2 text-white hover:text-orange transition-colors">
                <Phone className="w-5 h-5" />
                <span className="font-semibold">(800) 555-1234</span>
              </a>
              <a
                href="#contact"
                className="bg-orange text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-dark transition-colors"
              >
                Book Now
              </a>
            </div>

            <button onClick={() => setIsMobileMenuOpen(true)} className="lg:hidden p-2 text-white">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </motion.header>

      <MobileNav isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} navLinks={navLinks} />
    </>
  )
}

export default Header
