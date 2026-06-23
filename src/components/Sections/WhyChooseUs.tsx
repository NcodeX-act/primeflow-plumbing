import { motion } from 'framer-motion'
import { DollarSign, Shield, Clock, Award, Headphones, Users, CheckCircle2 } from 'lucide-react'
import Card from '@/components/UI/Card'

const features = [
  { icon: DollarSign, title: 'Transparent Pricing', description: 'No hidden fees or surprises. Upfront quotes before any work begins.' },
  { icon: Shield, title: 'Licensed Technicians', description: 'Red Seal certified professionals with extensive training and experience.' },
  { icon: Clock, title: 'Fast Response Times', description: '30-minute response for emergencies. Same-day service guaranteed.' },
  { icon: Award, title: 'Workmanship Guarantee', description: '1-year warranty on all repairs. Your satisfaction is our priority.' },
  { icon: Headphones, title: 'Emergency Support', description: '24/7 availability for plumbing emergencies. We never close.' },
  { icon: Users, title: 'Trusted Local Experts', description: 'Serving the community for over 15 years with pride.' },
]

const bullets = [
  'Free estimates with no obligation',
  'Background-checked, uniformed technicians',
  'Clean, respectful service guaranteed',
  'Latest diagnostic technology',
]

const WhyChooseUs = () => (
  <section id="about" className="section-padding bg-navy relative overflow-hidden">
    <div className="absolute inset-0 opacity-10 pointer-events-none">
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange rounded-full blur-3xl" />
    </div>
    <div className="container-custom relative z-10">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <span className="text-orange font-semibold text-lg mb-2 block">Why Choose Us</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">The PrimeFlow Difference</h2>
          <p className="text-gray-300 text-lg mb-8 leading-relaxed">
            We're not just plumbers – we're your trusted partners in maintaining your home's plumbing system.
            Our commitment to excellence, transparency, and customer satisfaction sets us apart.
          </p>
          <div className="space-y-4">
            {bullets.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center space-x-3"
              >
                <CheckCircle2 className="w-6 h-6 text-orange flex-shrink-0" />
                <span className="text-white">{item}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6">
          {features.map(({ icon: Icon, title, description }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="p-6 bg-white/5 border-white/10 hover:bg-white/10 transition-colors" hover={false}>
                <div className="w-12 h-12 bg-orange/20 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-orange" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
)

export default WhyChooseUs
