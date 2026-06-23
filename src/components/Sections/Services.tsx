import { motion } from 'framer-motion'
import { AlertCircle, Droplets, Flame, Search, Pipette, Home, GitBranch, Building, ArrowRight } from 'lucide-react'
import type { ElementType } from 'react'
import Card from '@/components/UI/Card'
import { services } from '@/data/services'

const iconMap: Record<string, ElementType> = {
  AlertCircle, Droplets, Flame, Search, Pipette, Home, GitBranch, Building,
}

const Services = () => (
  <section id="services" className="section-padding bg-gray-50">
    <div className="container-custom">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center max-w-3xl mx-auto mb-16"
      >
        <span className="text-orange font-semibold text-lg mb-2 block">Our Services</span>
        <h2 className="text-4xl md:text-5xl font-bold text-navy mb-4">Comprehensive Plumbing Solutions</h2>
        <p className="text-gray-600 text-lg">From emergency repairs to complete installations, we provide expert plumbing services tailored to your needs.</p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((service, i) => {
          const Icon = iconMap[service.icon]
          return (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="h-full p-6 group cursor-pointer">
                <div className="w-14 h-14 bg-orange/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-orange transition-colors duration-300">
                  {Icon && <Icon className="w-7 h-7 text-orange group-hover:text-white transition-colors duration-300" />}
                </div>
                <h3 className="text-xl font-bold text-navy mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((f) => (
                    <li key={f} className="flex items-center text-sm text-gray-600">
                      <div className="w-1.5 h-1.5 bg-orange rounded-full mr-2" />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center text-orange font-semibold group-hover:translate-x-2 transition-transform duration-300">
                  Learn More <ArrowRight className="w-4 h-4 ml-2" />
                </div>
              </Card>
            </motion.div>
          )
        })}
      </div>
    </div>
  </section>
)

export default Services
