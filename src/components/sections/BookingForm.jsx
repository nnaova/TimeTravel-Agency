import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import destinations from '../../data/destinations'

export default function BookingForm() {
  const [form, setForm] = useState({
    destination: '',
    date: '',
    travelers: '1',
    name: '',
    email: '',
    phone: '',
    options: [],
  })
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

  const specialOptions = [
    'Guide privé',
    'Équipement d\'époque',
    'Photographe personnel',
    'Repas gastronomique',
  ]

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  const toggleOption = (opt) => {
    setForm((prev) => ({
      ...prev,
      options: prev.options.includes(opt)
        ? prev.options.filter((o) => o !== opt)
        : [...prev.options, opt],
    }))
  }

  const validate = () => {
    const errs = {}
    if (!form.destination) errs.destination = 'Veuillez choisir une destination'
    if (!form.date) errs.date = 'Veuillez choisir une date'
    if (!form.name.trim()) errs.name = 'Veuillez entrer votre nom'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email))
      errs.email = 'Email invalide'
    return errs
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    setSubmitted(true)
  }

  const inputClass =
    'w-full bg-luxury-muted border border-gold/20 rounded-lg px-4 py-3 text-cream placeholder-cream/30 focus:outline-none focus:border-gold transition-colors'

  return (
    <section id="booking" className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-gold uppercase tracking-[0.3em] text-sm mb-4">
            Réservation
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-cream mb-6">
            Planifiez votre voyage
          </h2>
          <p className="text-cream/60">
            Remplissez le formulaire ci-dessous pour réserver votre voyage
            temporel.
          </p>
        </motion.div>

        <div className="bg-luxury-dark border border-gold/10 rounded-2xl p-8 md:p-12">
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                {/* Destination */}
                <div>
                  <label className="block text-cream/80 text-sm mb-2 font-medium">
                    Destination
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {destinations.map((dest) => (
                      <button
                        key={dest.id}
                        type="button"
                        onClick={() => {
                          setForm({ ...form, destination: dest.id })
                          setErrors({ ...errors, destination: '' })
                        }}
                        className={`relative rounded-xl overflow-hidden aspect-[4/3] border-2 transition-all ${
                          form.destination === dest.id
                            ? 'border-gold shadow-lg shadow-gold/20'
                            : 'border-transparent opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={dest.images.square}
                          alt={dest.name}
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/50 flex items-end p-3">
                          <span className="text-cream text-xs font-semibold">
                            {dest.name}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                  {errors.destination && (
                    <p className="text-red-400 text-xs mt-1">{errors.destination}</p>
                  )}
                </div>

                {/* Date + Travelers */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-cream/80 text-sm mb-2 font-medium">
                      Date de départ
                    </label>
                    <input
                      type="date"
                      name="date"
                      value={form.date}
                      onChange={handleChange}
                      className={inputClass}
                    />
                    {errors.date && (
                      <p className="text-red-400 text-xs mt-1">{errors.date}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-cream/80 text-sm mb-2 font-medium">
                      Nombre de voyageurs
                    </label>
                    <select
                      name="travelers"
                      value={form.travelers}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      {[1, 2, 3, 4, 5, 6].map((n) => (
                        <option key={n} value={n}>
                          {n} voyageur{n > 1 ? 's' : ''}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Special options */}
                <div>
                  <label className="block text-cream/80 text-sm mb-2 font-medium">
                    Options spéciales
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {specialOptions.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => toggleOption(opt)}
                        className={`px-4 py-2 rounded-full text-xs font-medium border transition-all ${
                          form.options.includes(opt)
                            ? 'bg-gold text-luxury-black border-gold'
                            : 'border-gold/30 text-cream/70 hover:border-gold hover:text-cream'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Contact info */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-cream/80 text-sm mb-2 font-medium">
                      Nom complet
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Jean Dupont"
                      className={inputClass}
                    />
                    {errors.name && (
                      <p className="text-red-400 text-xs mt-1">{errors.name}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-cream/80 text-sm mb-2 font-medium">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="jean@example.com"
                      className={inputClass}
                    />
                    {errors.email && (
                      <p className="text-red-400 text-xs mt-1">{errors.email}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-cream/80 text-sm mb-2 font-medium">
                      Téléphone (optionnel)
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+33 6 12 34 56 78"
                      className={inputClass}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-gold text-luxury-black font-semibold uppercase tracking-widest text-sm rounded-lg hover:bg-gold-light transition-colors"
                >
                  Confirmer la réservation
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="text-center py-12"
              >
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gold/20 flex items-center justify-center">
                  <svg className="w-10 h-10 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-display text-3xl text-cream font-bold mb-4">
                  Réservation confirmée !
                </h3>
                <p className="text-cream/70 mb-2">
                  Merci {form.name}, votre voyage vers{' '}
                  <span className="text-gold">
                    {destinations.find((d) => d.id === form.destination)?.name}
                  </span>{' '}
                  est en cours de préparation.
                </p>
                <p className="text-cream/50 text-sm">
                  Un email de confirmation sera envoyé à {form.email}.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false)
                    setForm({
                      destination: '',
                      date: '',
                      travelers: '1',
                      name: '',
                      email: '',
                      phone: '',
                      options: [],
                    })
                  }}
                  className="mt-8 px-8 py-3 border border-gold/30 text-gold font-semibold uppercase tracking-widest text-sm rounded hover:border-gold hover:bg-gold/10 transition-colors"
                >
                  Nouvelle réservation
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
