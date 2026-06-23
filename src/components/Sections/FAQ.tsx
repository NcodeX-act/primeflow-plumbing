import { motion } from 'framer-motion'
import Accordion from '@/components/UI/Accordion'
import { faqItems } from '@/data/faq'

const FAQ = () => (
  <section id="faq" className="section-padding bg-white">
    <div className="container-custom">
      <div className="grid lg:grid-cols-2 gap-16">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <span className="text-orange font-semibold text-lg mb-2 block">FAQ</span>
          <h2 className="text-4xl md:text-5xl font-bold text-navy mb-6">Frequently Asked Questions</h2>
          <p className="text-gray-600 text-lg mb-8 leading-relaxed">
            Have questions? We've got answers. If you don't see what you're looking for, feel free to contact us.
          </p>
          <div className="p-6 bg-navy rounded-2xl text-white">
            <h3 className="text-xl font-bold mb-4">Still have questions?</h3>
            <p className="text-gray-300 mb-6">Our team is here to help. Reach out to us anytime.</p>
            <a href="tel:+18005551234" className="inline-flex items-center text-orange font-semibold hover:text-orange-light transition-colors">
              Call (800) 555-1234
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-gray-50 rounded-2xl p-6 md:p-8"
        >
          {faqItems.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Accordion question={item.question} answer={item.answer} isOpen={i === 0} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  </section>
)

export default FAQ
