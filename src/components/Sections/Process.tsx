import { motion } from 'framer-motion'
import { Phone, ClipboardList, Wrench, Shield } from 'lucide-react'
import type { ElementType } from 'react'

const steps: { id: number; title: string; description: string; icon: ElementType }[] = [
  { id: 1, title: 'Contact Us', description: 'Call us anytime or book online. Our friendly team is ready to assist you 24/7.', icon: Phone },
  { id: 2, title: 'Free Assessment', description: 'Our expert technician arrives promptly to diagnose the issue at no cost.', icon: ClipboardList },
  { id: 3, title: 'Professional Repair', description: 'We provide upfront pricing and complete the job with precision and care.', icon: Wrench },
  { id: 4, title: 'Quality Guarantee', description: 'We ensure your complete satisfaction and stand behind our workmanship.', icon: Shield },
]

const Process = () => (
  <section className="section-padding bg-white">
    <div className="container-custom">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center max-w-3xl mx-auto mb-16"
      >
        <span className="text-orange font-semibold text-lg mb-2 block">How It Works</span>
        <h2 className="text-4xl md:text-5xl font-bold text-navy mb-4">Simple, Stress-Free Process</h2>
        <p className="text-gray-600 text-lg">Getting your plumbing issues resolved has never been easier.</p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {steps.map(({ id, title, description, icon: Icon }, i) => (
          <motion.div
            key={id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="relative text-center"
          >
            {i < steps.length - 1 && (
              <div className="hidden lg:block absolute top-16 left-1/2 w-full h-0.5 bg-gradient-to-r from-orange to-transparent" />
            )}
            <div className="relative inline-block mb-6">
              <div className="w-16 h-16 bg-orange rounded-full flex items-center justify-center mx-auto mb-4 shadow-glow">
                <Icon className="w-8 h-8 text-white" />
              </div>
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-navy rounded-full flex items-center justify-center text-white font-bold text-sm border-4 border-white">
                {id}
              </div>
            </div>
            <h3 className="text-xl font-bold text-navy mb-3">{title}</h3>
            <p className="text-gray-600 leading-relaxed">{description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
)

export default Process
