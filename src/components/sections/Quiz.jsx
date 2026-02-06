import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import destinations from '../../data/destinations'

const questions = [
  {
    question: 'Quel type d\'expérience recherchez-vous ?',
    options: [
      { label: 'Culturelle et artistique', scores: { paris: 2, cretaceous: 0, florence: 3 } },
      { label: 'Aventure et nature', scores: { paris: 0, cretaceous: 3, florence: 0 } },
      { label: 'Élégance et raffinement', scores: { paris: 3, cretaceous: 0, florence: 2 } },
    ],
  },
  {
    question: 'Votre période préférée ?',
    options: [
      { label: 'Histoire moderne (XIXe siècle)', scores: { paris: 3, cretaceous: 0, florence: 1 } },
      { label: 'Temps anciens et origines', scores: { paris: 0, cretaceous: 3, florence: 0 } },
      { label: 'Renaissance et classicisme', scores: { paris: 1, cretaceous: 0, florence: 3 } },
    ],
  },
  {
    question: 'Vous préférez :',
    options: [
      { label: 'L\'effervescence urbaine', scores: { paris: 3, cretaceous: 0, florence: 2 } },
      { label: 'La nature sauvage', scores: { paris: 0, cretaceous: 3, florence: 0 } },
      { label: 'L\'art et l\'architecture', scores: { paris: 1, cretaceous: 0, florence: 3 } },
    ],
  },
  {
    question: 'Votre activité idéale :',
    options: [
      { label: 'Visiter des monuments', scores: { paris: 3, cretaceous: 0, florence: 2 } },
      { label: 'Observer la faune', scores: { paris: 0, cretaceous: 3, florence: 0 } },
      { label: 'Explorer des musées et ateliers', scores: { paris: 1, cretaceous: 0, florence: 3 } },
    ],
  },
]

const resultTexts = {
  paris:
    'L\'élégance de la Belle Époque vous appelle ! Vous êtes fait(e) pour vivre l\'effervescence de Paris en 1889, entre la Tour Eiffel et les grands boulevards haussmanniens.',
  cretaceous:
    'L\'aventurier(e) en vous a parlé ! Rien de tel que l\'immensité de la Terre préhistorique pour satisfaire votre soif de découverte et de nature sauvage.',
  florence:
    'Votre âme d\'artiste vous guide vers la Florence de la Renaissance ! L\'art, l\'architecture et l\'humanisme de 1504 n\'attendent que vous.',
}

export default function Quiz() {
  const [step, setStep] = useState(0)
  const [scores, setScores] = useState({ paris: 0, cretaceous: 0, florence: 0 })
  const [result, setResult] = useState(null)

  const handleAnswer = (option) => {
    const newScores = {
      paris: scores.paris + option.scores.paris,
      cretaceous: scores.cretaceous + option.scores.cretaceous,
      florence: scores.florence + option.scores.florence,
    }
    setScores(newScores)

    if (step < questions.length - 1) {
      setStep(step + 1)
    } else {
      const winner = Object.entries(newScores).reduce((a, b) =>
        a[1] >= b[1] ? a : b
      )[0]
      setResult(winner)
    }
  }

  const reset = () => {
    setStep(0)
    setScores({ paris: 0, cretaceous: 0, florence: 0 })
    setResult(null)
  }

  const resultDest = result
    ? destinations.find((d) => d.id === result)
    : null

  return (
    <section id="quiz" className="py-24 px-6 bg-luxury-dark">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-gold uppercase tracking-[0.3em] text-sm mb-4">
            Trouvez votre destination
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-cream mb-6">
            Quelle époque est faite pour vous ?
          </h2>
          <p className="text-cream/60">
            Répondez à 4 questions pour découvrir votre destination temporelle
            idéale.
          </p>
        </motion.div>

        <div className="bg-luxury-gray border border-gold/10 rounded-2xl p-8 md:p-12">
          <AnimatePresence mode="wait">
            {result === null ? (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.3 }}
              >
                {/* Progress */}
                <div className="flex gap-2 mb-8">
                  {questions.map((_, i) => (
                    <div
                      key={i}
                      className={`h-1 flex-1 rounded-full transition-colors ${
                        i <= step ? 'bg-gold' : 'bg-luxury-muted'
                      }`}
                    />
                  ))}
                </div>

                <p className="text-cream/50 text-sm mb-2">
                  Question {step + 1} sur {questions.length}
                </p>
                <h3 className="font-display text-2xl text-cream mb-8">
                  {questions[step].question}
                </h3>

                <div className="space-y-4">
                  {questions[step].options.map((opt, i) => (
                    <motion.button
                      key={i}
                      whileHover={{ x: 8 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleAnswer(opt)}
                      className="w-full text-left px-6 py-4 rounded-xl border border-gold/20 bg-luxury-muted hover:border-gold hover:bg-luxury-muted/80 text-cream transition-all"
                    >
                      {opt.label}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="text-center"
              >
                <p className="text-gold uppercase tracking-widest text-sm mb-4">
                  Votre destination idéale
                </p>
                <h3 className="font-display text-4xl text-cream font-bold mb-2">
                  {resultDest.name}
                </h3>
                <p className="text-gold-light italic mb-6">{resultDest.epoch}</p>

                <img
                  src={resultDest.images.hero}
                  alt={resultDest.name}
                  className="rounded-xl w-full aspect-video object-cover mb-6"
                />

                <p className="text-cream/70 leading-relaxed mb-8">
                  {resultTexts[result]}
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href="#booking"
                    className="px-8 py-3 bg-gold text-luxury-black font-semibold uppercase tracking-widest text-sm rounded hover:bg-gold-light transition-colors"
                  >
                    Réserver
                  </a>
                  <button
                    onClick={reset}
                    className="px-8 py-3 border border-gold/30 text-gold font-semibold uppercase tracking-widest text-sm rounded hover:border-gold hover:bg-gold/10 transition-colors"
                  >
                    Recommencer
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
