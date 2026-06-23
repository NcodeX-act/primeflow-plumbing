import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { testimonials } from '@/data/testimonials'

const Testimonials = () => {
  const [current, setCurrent] = useState(0)
  const next = () => setCurrent((p) => (p + 1) % testimonials.length)
  const prev = () => setCurrent((p) => (p - 1 + testimonials.length) % testimonials.length)

  return (
    <section id="testimonials" className="section-padding bg-navy relative overflow-hidden">
      <div className="absolute inset-0 opacity-5 pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}
      />
      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-orange font-semibold text-lg mb-2 block">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">What Our Customers Say</h2>
          <p className="text-gray-300 text-lg">Don't just take our word for it.</p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="bg-white/5 backdrop-blur-lg rounded-3xl p-8 md:p-12 border border-white/10"
            >
              <Quote className="w-12 h-12 text-orange/30 mb-6" />
              <div className="flex items-center mb-6">
                {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-orange text-orange" />
                ))}
              </div>
              <p className="text-xl md:text-2xl text-white leading-relaxed mb-8">"{testimonials[current].content}"</p>
              <div className="flex items-center">
                <img src={testimonials[current].image} alt={testimonials[current].name} className="w-16 h-16 rounded-full object-cover mr-4" />
                <div>
                  <h4 className="text-white font-bold text-lg">{testimonials[current].name}</h4>
                  <p className="text-gray-400">{testimonials[current].location}</p>
                  <p className="text-orange text-sm">{testimonials[current].date}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-center mt-8 space-x-4">
            <button onClick={prev} className="p-3 rounded-full bg-white/10 text-white hover:bg-orange transition-colors"><ChevronLeft className="w-6 h-6" /></button>
            <div className="flex space-x-2">
              {testimonials.map((_, i) => (
                <button key={i} onClick={() => setCurrent(i)} className={`h-3 rounded-full transition-all ${i === current ? 'bg-orange w-8' : 'bg-white/30 w-3'}`} />
              ))}
            </div>
            <button onClick={next} className="p-3 rounded-full bg-white/10 text-white hover:bg-orange transition-colors"><ChevronRight className="w-6 h-6" /></button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-3 gap-8 mt-20 max-w-3xl mx-auto"
        >
          {[{ value: '4.9', label: 'Average Rating' }, { value: '5000+', label: 'Happy Customers' }, { value: '98%', label: 'Recommend Us' }].map(({ value, label }, i) => (
            <div key={i} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-orange mb-2">{value}</div>
              <div className="text-gray-400">{label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonials
