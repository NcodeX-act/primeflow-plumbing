import { motion } from 'framer-motion'
import { Phone, ArrowRight } from 'lucide-react'

const CTA = () => (
  <section className="py-20 bg-navy relative overflow-hidden">
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange/10 rounded-full blur-3xl" />
    </div>
    <div className="container-custom relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center max-w-4xl mx-auto"
      >
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">Need Emergency Plumbing Help?</h2>
        <p className="text-xl text-gray-300 mb-10 leading-relaxed">
          Don't let plumbing problems disrupt your life. Our expert team is standing by 24/7.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="tel:+18005551234"
            className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-orange text-white font-semibold px-10 py-5 rounded-lg hover:bg-orange-dark transition-colors text-lg">
            <Phone className="w-5 h-5" />
            <span>Call (800) 555-1234</span>
          </a>
          <a href="#contact"
            className="w-full sm:w-auto flex items-center justify-center space-x-2 border-2 border-white text-white font-semibold px-10 py-5 rounded-lg hover:bg-white hover:text-navy transition-colors text-lg">
            <ArrowRight className="w-5 h-5" />
            <span>Book Online</span>
          </a>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-gray-400">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span>Available Now</span>
          </div>
          <span>•</span>
          <span>30-Min Response</span>
          <span>•</span>
          <span>Free Estimates</span>
        </div>
      </motion.div>
    </div>
  </section>
)

export default CTA
