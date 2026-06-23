import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'
import { serviceAreas } from '@/data/areas'

const ServiceAreas = () => (
  <section id="areas" className="section-padding bg-white">
    <div className="container-custom">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <span className="text-orange font-semibold text-lg mb-2 block">Service Areas</span>
          <h2 className="text-4xl md:text-5xl font-bold text-navy mb-6">Proudly Serving the Greater Toronto Area</h2>
          <p className="text-gray-600 text-lg mb-8 leading-relaxed">
            We provide comprehensive plumbing services throughout the GTA and surrounding areas.
            Our local technicians are familiar with the unique plumbing needs of your community.
          </p>
          <div className="grid grid-cols-2 gap-4">
            {serviceAreas.map((area, i) => (
              <motion.div
                key={area}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center space-x-2 text-navy"
              >
                <MapPin className="w-5 h-5 text-orange flex-shrink-0" />
                <span className="font-medium">{area}</span>
              </motion.div>
            ))}
          </div>
          <div className="mt-8 p-6 bg-orange/10 rounded-2xl border border-orange/20">
            <p className="text-navy font-semibold mb-2">Don't see your area listed?</p>
            <p className="text-gray-600">Call us to confirm — we're constantly expanding our coverage area.</p>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
          <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl relative">
            <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80" alt="Service Area Map" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <h3 className="text-2xl font-bold mb-2">Local &amp; Reliable</h3>
              <p className="text-white/90">Fast response times across the entire GTA</p>
            </div>
          </div>
          <motion.div
            className="absolute -top-6 -right-6 bg-orange text-white p-6 rounded-2xl shadow-xl"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <div className="text-3xl font-bold">10+</div>
            <div className="text-sm">Cities Covered</div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  </section>
)

export default ServiceAreas
