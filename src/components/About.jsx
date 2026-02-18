import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Shield, Clock, Users, Award } from 'lucide-react'

const features = [
  {
    icon: Clock,
    title: 'Voyages Précis',
    description: 'Notre technologie permet des voyages temporels avec une précision à la seconde près.',
  },
  {
    icon: Shield,
    title: 'Sécurité Maximale',
    description: 'Protocoles de sécurité avancés pour garantir votre retour en toute sécurité.',
  },
  {
    icon: Users,
    title: 'Guides Experts',
    description: 'Des historiens et scientifiques vous accompagnent dans chaque voyage.',
  },
  {
    icon: Award,
    title: 'Expérience Unique',
    description: 'Des expériences personnalisées pour des souvenirs inoubliables.',
  },
]

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950 via-dark-900/50 to-dark-950" />
      <div className="absolute top-0 left-1/2 w-px h-24 bg-gradient-to-b from-transparent to-gold-500/50" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-serif text-4xl sm:text-5xl font-bold mb-6">
            <span className="text-white">Pourquoi choisir </span>
            <span className="text-gradient">TimeTravel Agency</span>
          </h2>
          <p className="text-dark-400 text-lg max-w-2xl mx-auto">
            Pionniers du voyage temporel depuis 2089, nous offrons des expériences
            uniques à travers les époques les plus fascinantes de l'histoire.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="glass-card p-6 text-center group hover:border-gold-500/50 transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gold-500/10 mb-4 group-hover:bg-gold-500/20 transition-colors">
                <feature.icon className="w-7 h-7 text-gold-500" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-dark-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Story Section */}
        <motion.div
          className="mt-24 grid lg:grid-cols-2 gap-12 items-center"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div>
            <h3 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-6">
              Une technologie du{' '}
              <span className="text-gradient">futur</span>
            </h3>
            <p className="text-dark-400 text-lg leading-relaxed mb-6">
              Notre technologie de voyage temporel est le fruit de décennies de recherche.
              Grâce à nos capsules temporelles de dernière génération, nous pouvons vous
              transporter vers n'importe quelle époque avec une précision inégalée.
            </p>
            <p className="text-dark-400 text-lg leading-relaxed mb-8">
              Chaque voyage est supervisé par notre équipe d'experts en histoire et en
              sciences temporelles, garantissant une expérience sûre et enrichissante.
            </p>
            <a href="#destinations" className="btn-primary inline-block">
              Découvrir nos destinations
            </a>
          </div>

          <div className="relative">
            <div className="glass-card p-8 glow">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: '50+', label: 'Voyages par mois' },
                  { value: '1000+', label: 'Voyageurs satisfaits' },
                  { value: '3', label: 'Destinations uniques' },
                  { value: '0', label: 'Incidents temporels' },
                ].map((stat, index) => (
                  <div
                    key={index}
                    className="text-center p-4 bg-dark-800/50 rounded-xl"
                  >
                    <div className="text-2xl sm:text-3xl font-bold text-gradient mb-1">
                      {stat.value}
                    </div>
                    <div className="text-dark-400 text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-gold-500/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
