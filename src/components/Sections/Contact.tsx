import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react'

const contactInfo = [
  { icon: Phone, title: 'Phone', lines: ['24/7 Emergency: (800) 555-1234', 'Office: (416) 555-1234'] },
  { icon: Mail, title: 'Email', lines: ['info@primeflow.com', 'support@primeflow.com'] },
  { icon: MapPin, title: 'Location', lines: ['3146 Koontz Lane', 'Tampa, FL 33607'] },
  { icon: Clock, title: 'Hours', lines: ['Emergency: 24/7/365', 'Office: Mon-Sat 7AM-8PM'] },
]

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', service: '', message: '' })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitted(true)
    setTimeout(() => setIsSubmitted(false), 3000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <section id="contact" className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <span className="text-orange font-semibold text-lg mb-2 block">Contact Us</span>
            <h2 className="text-4xl md:text-5xl font-bold text-navy mb-6">Get In Touch</h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Ready to solve your plumbing problems? Contact us today for a free estimate or to schedule service.
            </p>
            <div className="space-y-6">
              {contactInfo.map(({ icon: Icon, title, lines }) => (
                <div key={title} className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-orange/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon className="w-6 h-6 text-orange" />
                  </div>
                  <div>
                    <h3 className="text-navy font-bold mb-1">{title}</h3>
                    {lines.map((line) => <p key={line} className="text-gray-600">{line}</p>)}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h3 className="text-2xl font-bold text-navy mb-6">Request a Free Quote</h3>
              {isSubmitted ? (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8 text-green-600" />
                  </div>
                  <h4 className="text-xl font-bold text-navy mb-2">Thank You!</h4>
                  <p className="text-gray-600">We'll get back to you within 24 hours.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-navy mb-2">Full Name *</label>
                      <input type="text" name="name" value={formData.name} onChange={handleChange} required
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange focus:border-transparent outline-none transition-all"
                        placeholder="John Doe" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-navy mb-2">Phone Number *</label>
                      <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange focus:border-transparent outline-none transition-all"
                        placeholder="(555) 123-4567" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy mb-2">Email Address *</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange focus:border-transparent outline-none transition-all"
                      placeholder="john@example.com" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy mb-2">Service Needed</label>
                    <select name="service" value={formData.service} onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange focus:border-transparent outline-none transition-all">
                      <option value="">Select a service</option>
                      <option value="emergency">Emergency Plumbing</option>
                      <option value="drain">Drain Cleaning</option>
                      <option value="water-heater">Water Heater Repair</option>
                      <option value="leak">Leak Detection</option>
                      <option value="pipe">Pipe Repair</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy mb-2">Message</label>
                    <textarea name="message" value={formData.message} onChange={handleChange} rows={4}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange focus:border-transparent outline-none transition-all resize-none"
                      placeholder="Describe your plumbing issue..." />
                  </div>
                  <button type="submit"
                    className="w-full flex items-center justify-center space-x-2 bg-orange text-white font-semibold px-8 py-4 rounded-lg hover:bg-orange-dark transition-colors"
                  >
                    <Send className="w-5 h-5" />
                    <span>Send Message</span>
                  </button>
                  <p className="text-xs text-gray-500 text-center">By submitting, you agree to our privacy policy and terms of service.</p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
