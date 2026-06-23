import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin, Clock, Shield, Award } from 'lucide-react'

const Footer = () => {
  const year = new Date().getFullYear()

  const services = [
    'Emergency Plumbing', 'Drain Cleaning', 'Water Heater Repair',
    'Leak Detection', 'Pipe Repair', 'Commercial Plumbing',
  ]

  const company = [
    { name: 'About Us', href: '#about' },
    { name: 'Our Team', href: '#team' },
    { name: 'Service Areas', href: '#areas' },
    { name: 'FAQ', href: '#faq' },
  ]

  const socials = [Facebook, Twitter, Instagram, Linkedin]

  return (
    <footer className="bg-navy-dark text-white">
      <div className="container-custom py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-orange rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">P</span>
              </div>
              <span className="text-2xl font-bold">PrimeFlow</span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              24/7 Emergency Plumbing Services You Can Trust. Licensed, insured, and committed to excellence.
            </p>
            <div className="flex space-x-4">
              {socials.map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-orange transition-colors"
                  whileHover={{ scale: 1.1 }}
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-6">Our Services</h3>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s}>
                  <a href="#services" className="text-gray-400 hover:text-orange transition-colors">{s}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-6">Company</h3>
            <ul className="space-y-3">
              {company.map((item) => (
                <li key={item.name}>
                  <a href={item.href} className="text-gray-400 hover:text-orange transition-colors">{item.name}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-6">Contact Info</h3>
            <ul className="space-y-4">
              {[
                { icon: Phone, label: '24/7 Emergency', value: '(800) 555-1234', href: 'tel:+18005551234' },
                { icon: Mail, label: 'Email Us', value: 'info@primeflow.com', href: 'mailto:info@primeflow.com' },
              ].map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex items-start space-x-3">
                  <Icon className="w-5 h-5 text-orange flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-gray-400">{label}</p>
                    <a href={href} className="text-white font-semibold hover:text-orange">{value}</a>
                  </div>
                </li>
              ))}
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-orange flex-shrink-0 mt-1" />
                <div>
                  <p className="text-gray-400">Location</p>
                  <p className="text-white">3146 Koontz Lane, Tampa, FL</p>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-orange flex-shrink-0 mt-1" />
                <div>
                  <p className="text-gray-400">Hours</p>
                  <p className="text-white">24/7 Emergency Service</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-custom py-6 flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          <p className="text-gray-400 text-sm">© {year} PrimeFlow Plumbing. All rights reserved.</p>
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2 text-sm text-gray-400">
              <Shield className="w-4 h-4" /><span>Licensed &amp; Insured</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-gray-400">
              <Award className="w-4 h-4" /><span>Red Seal Certified</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
