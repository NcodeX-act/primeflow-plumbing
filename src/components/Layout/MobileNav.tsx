import { motion, AnimatePresence } from 'framer-motion'
import { X, Phone } from 'lucide-react'

interface MobileNavProps {
  isOpen: boolean
  onClose: () => void
  navLinks: { name: string; href: string }[]
}

const MobileNav = ({ isOpen, onClose, navLinks }: MobileNavProps) => (
  <AnimatePresence>
    {isOpen && (
      <>
        <motion.div
          className="fixed inset-0 bg-black/60 z-50 lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        />
        <motion.div
          className="fixed top-0 right-0 h-full w-full max-w-sm bg-navy z-50 lg:hidden shadow-2xl"
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        >
          <div className="p-6">
            <div className="flex items-center justify-between mb-8">
              <span className="text-2xl font-bold text-white">Menu</span>
              <button onClick={onClose} className="p-2 text-white">
                <X className="w-6 h-6" />
              </button>
            </div>
            <nav className="space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={onClose}
                  className="block py-3 text-white/90 hover:text-orange transition-colors text-lg font-medium border-b border-white/10"
                >
                  {link.name}
                </a>
              ))}
            </nav>
            <div className="mt-8">
              <a
                href="tel:+18005551234"
                className="flex items-center justify-center space-x-2 w-full py-4 bg-orange rounded-lg text-white font-semibold"
              >
                <Phone className="w-5 h-5" />
                <span>(800) 555-1234</span>
              </a>
            </div>
          </div>
        </motion.div>
      </>
    )}
  </AnimatePresence>
)

export default MobileNav
