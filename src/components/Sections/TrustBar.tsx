import { motion } from 'framer-motion'
import { Star, Briefcase, Award, Shield, Clock } from 'lucide-react'

const stats = [
  { icon: Star, value: '4.9', label: 'Google Rating', sublabel: '5000+ Reviews' },
  { icon: Briefcase, value: '5000+', label: 'Jobs Completed', sublabel: 'Successfully' },
  { icon: Award, value: '15+', label: 'Years Experience', sublabel: 'Industry Expertise' },
  { icon: Shield, value: '100%', label: 'Licensed & Insured', sublabel: 'Full Protection' },
  { icon: Clock, value: '24/7', label: 'Same Day Service', sublabel: 'Emergency Response' },
]

const TrustBar = () => (
  <section className="bg-white py-12 border-b border-gray-200">
    <div className="container-custom">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
        {stats.map(({ icon: Icon, value, label, sublabel }, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="flex flex-col items-center text-center"
          >
            <div className="w-14 h-14 bg-orange/10 rounded-full flex items-center justify-center mb-3">
              <Icon className="w-7 h-7 text-orange" />
            </div>
            <div className="text-3xl font-bold text-navy mb-1">{value}</div>
            <div className="text-navy font-semibold mb-0.5">{label}</div>
            <div className="text-gray-500 text-sm">{sublabel}</div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
)

export default TrustBar
