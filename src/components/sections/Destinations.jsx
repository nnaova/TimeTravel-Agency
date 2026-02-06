import { useState } from 'react'
import { motion } from 'framer-motion'
import destinations from '../../data/destinations'
import DestinationDetail from './DestinationDetail'

export default function Destinations() {
  const [selected, setSelected] = useState(null)

  return (
    <section id="destinations" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-gold uppercase tracking-[0.3em] text-sm mb-4">
            Nos destinations
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-cream mb-6">
            Trois époques, trois aventures
          </h2>
          <p className="text-cream/60 max-w-2xl mx-auto">
            Chaque destination a été soigneusement sélectionnée pour vous offrir
            une expérience immersive et inoubliable à travers le temps.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {destinations.map((dest, i) => (
            <motion.div
              key={dest.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ y: -8 }}
              onClick={() => setSelected(dest)}
              className="group relative aspect-[3/4] rounded-xl overflow-hidden cursor-pointer shadow-xl shadow-black/30"
            >
              <img
                src={dest.images.hero}
                alt={dest.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />

              {/* Gradient overlay */}
              <div className={`absolute inset-0 bg-gradient-to-t ${dest.gradient} opacity-80 transition-opacity group-hover:opacity-90`} />

              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <p className="text-gold-light text-xs uppercase tracking-widest mb-2">
                  {dest.epoch}
                </p>
                <h3 className="font-display text-3xl font-bold text-cream mb-2">
                  {dest.name}
                </h3>
                <p className="text-cream/70 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  {dest.shortDescription}
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-gold font-semibold">
                    À partir de {dest.price} €
                  </span>
                  <span className="text-cream/50 text-sm">
                    {dest.duration}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {selected && (
        <DestinationDetail
          destination={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </section>
  )
}
