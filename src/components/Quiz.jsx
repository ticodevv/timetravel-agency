import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { Sparkles, ArrowRight, RotateCcw, MapPin } from 'lucide-react'

const questions = [
  {
    id: 1,
    question: "Quel type d'expérience recherchez-vous ?",
    options: [
      { label: 'Culturelle et artistique', value: 'culture' },
      { label: 'Aventure et nature', value: 'adventure' },
      { label: 'Élégance et raffinement', value: 'elegance' },
    ],
  },
  {
    id: 2,
    question: 'Votre période préférée ?',
    options: [
      { label: 'Histoire moderne (XIXe-XXe siècle)', value: 'modern' },
      { label: 'Temps anciens et origines', value: 'ancient' },
      { label: 'Renaissance et classicisme', value: 'renaissance' },
    ],
  },
  {
    id: 3,
    question: 'Vous préférez :',
    options: [
      { label: "L'effervescence urbaine", value: 'urban' },
      { label: 'La nature sauvage', value: 'nature' },
      { label: "L'art et l'architecture", value: 'art' },
    ],
  },
  {
    id: 4,
    question: 'Votre activité idéale :',
    options: [
      { label: 'Visiter des monuments', value: 'monuments' },
      { label: 'Observer la faune', value: 'fauna' },
      { label: 'Explorer des musées', value: 'museums' },
    ],
  },
]

const recommendations = {
  'paris-1889': {
    name: 'Paris 1889',
    description:
      "Vous êtes attiré par l'élégance et la culture ! Paris 1889 est parfait pour vous. Découvrez la Belle Époque, l'inauguration de la Tour Eiffel et l'effervescence artistique de Montmartre.",
    match: 95,
    image: '/images/paris-1889.svg',
  },
  cretace: {
    name: 'Crétacé',
    description:
      "L'aventure et la nature vous appellent ! Le Crétacé est fait pour vous. Vivez une expérience unique au milieu des dinosaures dans une nature préhistorique préservée.",
    match: 92,
    image: '/images/cretace.svg',
  },
  'florence-1504': {
    name: 'Florence 1504',
    description:
      "Votre passion pour l'art et la culture vous destine à Florence 1504. Rencontrez les plus grands maîtres de la Renaissance et imprégnez-vous de cette époque d'exception.",
    match: 94,
    image: '/images/florence-1504.svg',
  },
}

function calculateRecommendation(answers) {
  const scores = {
    'paris-1889': 0,
    cretace: 0,
    'florence-1504': 0,
  }

  // Question 1: Type d'expérience
  if (answers[0] === 'culture') {
    scores['florence-1504'] += 3
    scores['paris-1889'] += 2
  } else if (answers[0] === 'adventure') {
    scores.cretace += 3
  } else if (answers[0] === 'elegance') {
    scores['paris-1889'] += 3
    scores['florence-1504'] += 1
  }

  // Question 2: Période préférée
  if (answers[1] === 'modern') {
    scores['paris-1889'] += 3
  } else if (answers[1] === 'ancient') {
    scores.cretace += 3
  } else if (answers[1] === 'renaissance') {
    scores['florence-1504'] += 3
  }

  // Question 3: Préférence
  if (answers[2] === 'urban') {
    scores['paris-1889'] += 3
    scores['florence-1504'] += 1
  } else if (answers[2] === 'nature') {
    scores.cretace += 3
  } else if (answers[2] === 'art') {
    scores['florence-1504'] += 3
    scores['paris-1889'] += 1
  }

  // Question 4: Activité idéale
  if (answers[3] === 'monuments') {
    scores['paris-1889'] += 3
  } else if (answers[3] === 'fauna') {
    scores.cretace += 3
  } else if (answers[3] === 'museums') {
    scores['florence-1504'] += 3
    scores['paris-1889'] += 1
  }

  // Find the destination with the highest score
  const winner = Object.entries(scores).reduce((a, b) => (b[1] > a[1] ? b : a))
  return winner[0]
}

export default function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState([])
  const [result, setResult] = useState(null)
  const [isStarted, setIsStarted] = useState(false)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const handleAnswer = (value) => {
    const newAnswers = [...answers, value]
    setAnswers(newAnswers)

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      // Calculate result
      const recommendedDestination = calculateRecommendation(newAnswers)
      setResult(recommendations[recommendedDestination])
    }
  }

  const resetQuiz = () => {
    setCurrentQuestion(0)
    setAnswers([])
    setResult(null)
    setIsStarted(false)
  }

  return (
    <section id="quiz" className="py-24 relative" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950 via-dark-900/50 to-dark-950" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 bg-gold-500/10 border border-gold-500/30 rounded-full px-4 py-2 mb-6">
            <Sparkles className="w-4 h-4 text-gold-500" />
            <span className="text-gold-500 text-sm font-medium">
              Recommandation IA
            </span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold mb-6">
            <span className="text-white">Trouvez votre </span>
            <span className="text-gradient">destination idéale</span>
          </h2>
          <p className="text-dark-400 text-lg max-w-2xl mx-auto">
            Répondez à quelques questions et notre IA vous recommandera
            la destination parfaite selon vos préférences.
          </p>
        </motion.div>

        {/* Quiz Container */}
        <motion.div
          className="glass-card p-8 md:p-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <AnimatePresence mode="wait">
            {!isStarted ? (
              <motion.div
                key="start"
                className="text-center py-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gold-500/10 flex items-center justify-center">
                  <Sparkles className="w-10 h-10 text-gold-500" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-white mb-4">
                  Prêt à découvrir votre destination ?
                </h3>
                <p className="text-dark-400 mb-8">
                  4 questions rapides pour trouver le voyage fait pour vous
                </p>
                <button
                  onClick={() => setIsStarted(true)}
                  className="btn-primary"
                >
                  Commencer le quiz
                </button>
              </motion.div>
            ) : result ? (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="text-center"
              >
                <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/30 rounded-full px-4 py-2 mb-6">
                  <span className="text-green-500 text-sm font-medium">
                    {result.match}% de compatibilité
                  </span>
                </div>

                <h3 className="font-serif text-3xl font-bold text-white mb-4">
                  Votre destination idéale :
                </h3>

                <div className="relative inline-block mb-6">
                  <img
                    src={result.image}
                    alt={result.name}
                    className="w-48 h-48 object-cover rounded-full mx-auto border-4 border-gold-500"
                  />
                </div>

                <h4 className="font-serif text-2xl font-bold text-gradient mb-4">
                  {result.name}
                </h4>

                <p className="text-dark-400 text-lg mb-8 max-w-2xl mx-auto">
                  {result.description}
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a href="#destinations" className="btn-primary inline-flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    Voir la destination
                  </a>
                  <button
                    onClick={resetQuiz}
                    className="btn-secondary inline-flex items-center gap-2"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Recommencer
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={`question-${currentQuestion}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                {/* Progress */}
                <div className="flex items-center justify-between mb-8">
                  <span className="text-dark-400 text-sm">
                    Question {currentQuestion + 1} sur {questions.length}
                  </span>
                  <div className="flex gap-2">
                    {questions.map((_, index) => (
                      <div
                        key={index}
                        className={`w-8 h-1 rounded-full transition-colors ${
                          index <= currentQuestion
                            ? 'bg-gold-500'
                            : 'bg-dark-700'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Question */}
                <h3 className="font-serif text-2xl md:text-3xl font-bold text-white mb-8">
                  {questions[currentQuestion].question}
                </h3>

                {/* Options */}
                <div className="space-y-4">
                  {questions[currentQuestion].options.map((option, index) => (
                    <motion.button
                      key={option.value}
                      className="w-full text-left p-4 bg-dark-800/50 hover:bg-dark-800 border border-dark-700 hover:border-gold-500/50 rounded-xl transition-all flex items-center justify-between group"
                      onClick={() => handleAnswer(option.value)}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ x: 5 }}
                    >
                      <span className="text-dark-300 group-hover:text-white transition-colors">
                        {option.label}
                      </span>
                      <ArrowRight className="w-5 h-5 text-dark-600 group-hover:text-gold-500 transition-colors" />
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
