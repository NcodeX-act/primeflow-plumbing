import { motion } from 'framer-motion'
import { Phone, Calendar } from 'lucide-react'

const StickyMobileCTA = () => (
  <motion.div
    initial={{ y: 100 }}
    animate={{ y: 0 }}
    className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-2xl lg:hidden z-40"
  >
    <div className="grid grid-cols-2 gap-3">
      <a href="tel:+18005551234"
        className="flex items-center justify-center space-x-2 bg-orange text-white py-3 rounded-lg font-semibold hover:bg-orange-dark transition-colors">
        <Phone className="w-5 h-5" />
        <span>Call Now</span>
      </a>
      <a href="#contact"
        className="flex items-center justify-center space-x-2 bg-navy text-white py-3 rounded-lg font-semibold hover:bg-navy-light transition-colors">
        <Calendar className="w-5 h-5" />
        <span>Book Service</span>
      </a>
    </div>
  </motion.div>
)

export default StickyMobileCTA
