import { motion } from 'framer-motion'
import { Phone, Calendar, Star, Shield, Clock, CheckCircle2 } from 'lucide-react'

const badges = [
  { icon: Star, text: '4.9 Rating', subtext: '5000+ Reviews' },
  { icon: Shield, text: 'Licensed', subtext: 'Fully Insured' },
  { icon: Clock, text: '30 Min', subtext: 'Response Time' },
  { icon: CheckCircle2, text: '15+ Years', subtext: 'Experience' },
]

const Hero = () => (
  <section id="home" className="relative flex items-center bg-navy overflow-hidden" style={{ minHeight: '100dvh' }}>
    <div
      className="absolute inset-0 bg-cover bg-center opacity-20"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1581244277943-fe4a9c7771ec?w=1920&q=80')" }}
    />
    <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy/95 to-navy/90" />
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-orange/20 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-orange/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
    </div>

    <div className="container-custom relative z-10 w-full pt-20 pb-28 lg:pb-16">
      <div className="grid lg:grid-cols-2 gap-10 items-center">
        <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center bg-orange/10 border border-orange/30 rounded-full px-4 py-1.5 mb-5"
          >
            <span className="text-orange text-sm font-semibold">⚡ 24/7 Emergency Service Available</span>
          </motion.div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-5">
            Emergency Plumbing{' '}
            <span className="text-orange">Available 24/7</span>
          </h1>

          <p className="text-base sm:text-lg text-gray-300 mb-7 leading-relaxed max-w-xl">
            Fast, reliable, and professional plumbing solutions when you need them most.
            Licensed technicians, transparent pricing, and 100% satisfaction guaranteed.
          </p>

          <div className="grid grid-cols-2 gap-3 mb-8">
            {badges.map(({ icon: Icon, text, subtext }, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="flex items-center space-x-3 bg-white/5 backdrop-blur-sm rounded-xl p-3 border border-white/10"
              >
                <div className="w-9 h-9 bg-orange/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-orange" />
                </div>
                <div className="min-w-0">
                  <p className="text-white font-semibold text-sm leading-tight">{text}</p>
                  <p className="text-gray-400 text-xs leading-tight">{subtext}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mb-7">
            <a
              href="tel:+18005551234"
              className="flex items-center justify-center space-x-2 bg-orange text-white font-semibold px-8 py-4 rounded-lg hover:bg-orange-dark active:scale-95 transition-all duration-200 text-base"
            >
              <Phone className="w-5 h-5" />
              <span>Call Now</span>
            </a>
            <a
              href="#contact"
              className="flex items-center justify-center space-x-2 bg-white text-navy font-semibold px-8 py-4 rounded-lg hover:bg-gray-100 active:scale-95 transition-all duration-200 text-base"
            >
              <Calendar className="w-5 h-5" />
              <span>Book Service</span>
            </a>
          </div>

          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-400">
            {['Free Estimates', 'Upfront Pricing', 'Satisfaction Guaranteed'].map((item) => (
              <div key={item} className="flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4 text-orange flex-shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative hidden lg:block"
        >
          <div className="absolute inset-0 bg-orange/20 rounded-3xl transform rotate-3" />
          <img
            src="https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=800&q=80"
            alt="Professional Plumber at Work"
            className="relative rounded-3xl shadow-2xl w-full object-cover h-[600px]"
          />
          <motion.div
            className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-5 max-w-xs"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
          >
            <div className="flex items-center space-x-3 mb-2">
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-9 h-9 rounded-full bg-orange flex items-center justify-center text-white text-xs font-bold border-2 border-white">
                    {i}
                  </div>
                ))}
              </div>
              <div className="flex">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-4 h-4 fill-orange text-orange" />
                ))}
              </div>
            </div>
            <p className="text-navy font-semibold mb-0.5">Trusted by 5000+ Customers</p>
            <p className="text-gray-600 text-sm">"Best plumbing service in Toronto!"</p>
          </motion.div>
        </motion.div>
      </div>
    </div>

    <motion.div
      className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden lg:block"
      animate={{ y: [0, 10, 0] }}
      transition={{ duration: 2, repeat: Infinity }}
    >
      <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
        <div className="w-1 h-2 bg-white/60 rounded-full" />
      </div>
    </motion.div>
  </section>
)

export default Hero
