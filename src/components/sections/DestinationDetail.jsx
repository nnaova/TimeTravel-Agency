import { motion, AnimatePresence } from 'framer-motion'

export default function DestinationDetail({ destination, onClose }) {
  const dest = destination

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.95 }}
          transition={{ duration: 0.4 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-luxury-dark border border-gold/20 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        >
          {/* Video / Image header */}
          <div className="relative aspect-video rounded-t-2xl overflow-hidden">
            <video
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover"
              poster={dest.images.hero}
            >
              <source src={dest.video} type="video/mp4" />
            </video>
            <div className={`absolute inset-0 bg-gradient-to-t ${dest.gradient} opacity-60`} />

            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-luxury-black/60 backdrop-blur-sm text-cream hover:text-gold hover:bg-luxury-black/80 transition-all flex items-center justify-center"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="absolute bottom-6 left-6">
              <p className="text-gold-light text-xs uppercase tracking-widest mb-1">
                {dest.epoch}
              </p>
              <h2 className="font-display text-4xl font-bold text-cream">
                {dest.name}
              </h2>
              <p className="text-cream/70 italic">{dest.tagline}</p>
            </div>
          </div>

          {/* Content */}
          <div className="p-8">
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <img
                src={dest.images.hero}
                alt={`${dest.name} panorama`}
                className="rounded-lg object-cover w-full aspect-video"
                loading="lazy"
              />
              <img
                src={dest.images.square}
                alt={`${dest.name} détail`}
                className="rounded-lg object-cover w-full aspect-square"
                loading="lazy"
              />
              <img
                src={dest.images.vertical}
                alt={`${dest.name} portrait`}
                className="rounded-lg object-cover w-full aspect-[9/16] max-h-64 mx-auto"
                loading="lazy"
              />
            </div>

            <p className="text-cream/80 leading-relaxed mb-8 text-lg">
              {dest.longDescription}
            </p>

            <div className="mb-8">
              <h3 className="font-display text-xl text-gold mb-4">
                Points forts
              </h3>
              <ul className="grid md:grid-cols-2 gap-3">
                {dest.highlights.map((h, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-cream/70 text-sm"
                  >
                    <span className="text-gold mt-0.5">&#9670;</span>
                    {h}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-gold/10">
              <div>
                <span className="text-cream/50 text-sm">À partir de</span>
                <p className="font-display text-3xl text-gold font-bold">
                  {dest.price} €
                </p>
                <span className="text-cream/50 text-sm">
                  pour {dest.duration}
                </span>
              </div>
              <a
                href="#booking"
                onClick={onClose}
                className="px-8 py-3 bg-gold text-luxury-black font-semibold uppercase tracking-widest text-sm rounded hover:bg-gold-light transition-colors"
              >
                Réserver cette destination
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
