import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ArrowLeft, ArrowRight } from 'lucide-react'
import { galleryItems } from '@/data/gallery'

const CATEGORIES = ['All', 'Residential', 'Commercial', 'Installation', 'Upgrade']

const Gallery = () => {
  const [selectedItem, setSelectedItem] = useState<number | null>(null)
  const [showAfter, setShowAfter] = useState(true)
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = activeCategory === 'All'
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeCategory)

  const closeModal = () => setSelectedItem(null)
  const nextImage = () => selectedItem !== null && setSelectedItem((selectedItem + 1) % filtered.length)
  const prevImage = () => selectedItem !== null && setSelectedItem((selectedItem - 1 + filtered.length) % filtered.length)

  return (
    <section id="gallery" className="section-padding bg-gray-50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-10"
        >
          <span className="text-orange font-semibold text-lg mb-2 block">Our Work</span>
          <h2 className="text-4xl md:text-5xl font-bold text-navy mb-4">Before &amp; After Gallery</h2>
          <p className="text-gray-600 text-lg">See the transformation our expert team delivers.</p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-orange text-white shadow-md'
                  : 'bg-white text-navy border border-gray-200 hover:border-orange hover:text-orange'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <AnimatePresence>
            {filtered.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group cursor-pointer"
                onClick={() => { setSelectedItem(index); setShowAfter(true) }}
              >
                <div className="relative overflow-hidden rounded-2xl shadow-md bg-white aspect-[4/3]">
                  <img src={item.afterImage} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute top-3 left-3">
                    <span className="bg-orange text-white px-2.5 py-1 rounded-full text-xs font-semibold">{item.category}</span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-white text-sm font-bold mb-0.5">{item.title}</h3>
                    <p className="text-white/80 text-xs">Tap to view before &amp; after</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedItem !== null && filtered[selectedItem] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <button onClick={closeModal} className="absolute -top-12 right-0 text-white hover:text-orange transition-colors">
                <X className="w-8 h-8" />
              </button>
              <button onClick={prevImage} className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-14 text-white hover:text-orange transition-colors hidden lg:block">
                <ArrowLeft className="w-10 h-10" />
              </button>
              <button onClick={nextImage} className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-14 text-white hover:text-orange transition-colors hidden lg:block">
                <ArrowRight className="w-10 h-10" />
              </button>

              <div className="relative rounded-2xl overflow-hidden">
                <img
                  src={showAfter ? filtered[selectedItem].afterImage : filtered[selectedItem].beforeImage}
                  alt={filtered[selectedItem].title}
                  className="w-full aspect-video object-cover"
                />
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center space-x-4 bg-black/60 backdrop-blur-sm rounded-full px-6 py-3">
                  <button onClick={() => setShowAfter(false)} className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${!showAfter ? 'bg-orange text-white' : 'text-white hover:bg-white/20'}`}>Before</button>
                  <button onClick={() => setShowAfter(true)} className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${showAfter ? 'bg-orange text-white' : 'text-white hover:bg-white/20'}`}>After</button>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between text-white">
                <div>
                  <h3 className="text-xl font-bold">{filtered[selectedItem].title}</h3>
                  <p className="text-gray-400 text-sm">{filtered[selectedItem].category}</p>
                </div>
                <p className="text-gray-400 text-sm">{selectedItem + 1} / {filtered.length}</p>
              </div>

              <div className="flex justify-center mt-4 gap-2 lg:hidden">
                <button onClick={prevImage} className="p-3 rounded-full bg-white/10 text-white hover:bg-orange transition-colors"><ArrowLeft className="w-5 h-5" /></button>
                <button onClick={nextImage} className="p-3 rounded-full bg-white/10 text-white hover:bg-orange transition-colors"><ArrowRight className="w-5 h-5" /></button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default Gallery
