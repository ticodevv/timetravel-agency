import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { MapPin, Calendar, Clock, Star, ChevronRight, X } from 'lucide-react'

const destinations = [
  {
    id: 'paris-1889',
    name: 'Paris 1889',
    era: 'Belle Époque',
    tagline: "L'Exposition Universelle",
    description:
      "Vivez l'inauguration de la Tour Eiffel lors de l'Exposition Universelle de 1889. Découvrez le Paris de la Belle Époque, ses cafés littéraires, ses artistes bohèmes et l'effervescence d'une ville en pleine transformation.",
    highlights: [
      "Inauguration de la Tour Eiffel",
      "Galerie des Machines",
      "Cafés de Montmartre",
      "Rencontre avec les Impressionnistes",
    ],
    duration: '3-7 jours',
    price: '15 000 €',
    rating: 4.9,
    color: 'from-amber-500 to-orange-600',
    image: '/images/paris-1889.svg',
  },
  {
    id: 'cretace',
    name: 'Crétacé',
    era: '-65 Millions d\'années',
    tagline: 'L\'Ère des Dinosaures',
    description:
      "Remontez 65 millions d'années dans le passé pour observer les dinosaures dans leur habitat naturel. Une expérience unique au cœur d'une nature préhistorique luxuriante, à bord de nos véhicules sécurisés.",
    highlights: [
      "Observation de T-Rex",
      "Survol en ptérodactyle",
      "Forêts préhistoriques",
      "Safari photographique",
    ],
    duration: '2-5 jours',
    price: '25 000 €',
    rating: 4.8,
    color: 'from-emerald-500 to-teal-600',
    image: '/images/cretace.svg',
  },
  {
    id: 'florence-1504',
    name: 'Florence 1504',
    era: 'Renaissance Italienne',
    tagline: 'Le Berceau de l\'Art',
    description:
      "Plongez au cœur de la Renaissance florentine. Assistez à la création du David de Michel-Ange, visitez les ateliers des plus grands maîtres et imprégnez-vous de l'atmosphère unique de cette époque d'innovation artistique.",
    highlights: [
      "Atelier de Michel-Ange",
      "Cours des Médicis",
      "Galeries d'art privées",
      "Banquets Renaissance",
    ],
    duration: '4-10 jours',
    price: '18 000 €',
    rating: 4.9,
    color: 'from-rose-500 to-purple-600',
    image: '/images/florence-1504.svg',
  },
]

function DestinationCard({ destination, onClick, index }) {
  return (
    <motion.div
      className="group relative glass-card overflow-hidden cursor-pointer"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      whileHover={{ y: -10 }}
      onClick={() => onClick(destination)}
    >
      {/* Image */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={destination.image}
          alt={destination.name}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
        />
        <div className={`absolute inset-0 bg-gradient-to-t ${destination.color} opacity-40`} />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-transparent to-transparent" />

        {/* Rating Badge */}
        <div className="absolute top-4 right-4 flex items-center gap-1 bg-dark-950/80 backdrop-blur-sm rounded-full px-3 py-1">
          <Star className="w-4 h-4 text-gold-500 fill-gold-500" />
          <span className="text-white text-sm font-medium">{destination.rating}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center gap-2 text-gold-500 text-sm mb-2">
          <Calendar className="w-4 h-4" />
          <span>{destination.era}</span>
        </div>

        <h3 className="font-serif text-2xl font-bold text-white mb-2 group-hover:text-gold-500 transition-colors">
          {destination.name}
        </h3>

        <p className="text-dark-400 text-sm mb-4 line-clamp-2">
          {destination.tagline}
        </p>

        <div className="flex items-center justify-between pt-4 border-t border-dark-700">
          <div className="flex items-center gap-2 text-dark-400 text-sm">
            <Clock className="w-4 h-4" />
            <span>{destination.duration}</span>
          </div>
          <div className="text-gold-500 font-semibold">
            {destination.price}
          </div>
        </div>

        {/* Hover CTA */}
        <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="flex items-center gap-1 text-gold-500 font-medium">
            <span>Découvrir</span>
            <ChevronRight className="w-4 h-4" />
          </div>
        </div>
      </div>
    </motion.div>
  )
}

function DestinationModal({ destination, onClose, onReserve }) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-dark-950/90 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <motion.div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto glass-card"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: 'spring', damping: 25 }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-dark-800/80 rounded-full hover:bg-dark-700 transition-colors"
        >
          <X className="w-6 h-6 text-white" />
        </button>

        {/* Image Header */}
        <div className="relative h-72">
          <img
            src={destination.image}
            alt={destination.name}
            className="w-full h-full object-cover"
          />
          <div className={`absolute inset-0 bg-gradient-to-t ${destination.color} opacity-30`} />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-transparent to-transparent" />

          <div className="absolute bottom-6 left-6">
            <div className="flex items-center gap-2 text-gold-500 text-sm mb-2">
              <MapPin className="w-4 h-4" />
              <span>{destination.era}</span>
            </div>
            <h2 className="font-serif text-4xl font-bold text-white">
              {destination.name}
            </h2>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          <p className="text-dark-300 text-lg leading-relaxed mb-8">
            {destination.description}
          </p>

          {/* Highlights */}
          <h3 className="font-serif text-xl font-semibold text-white mb-4">
            Points forts
          </h3>
          <div className="grid sm:grid-cols-2 gap-3 mb-8">
            {destination.highlights.map((highlight, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-3 bg-dark-800/50 rounded-lg"
              >
                <div className="w-2 h-2 rounded-full bg-gold-500" />
                <span className="text-dark-300">{highlight}</span>
              </div>
            ))}
          </div>

          {/* Price & CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-dark-700">
            <div>
              <span className="text-dark-400">À partir de</span>
              <div className="text-3xl font-bold text-gradient">
                {destination.price}
              </div>
            </div>
            <button
              onClick={() => {
                onReserve(destination)
                onClose()
              }}
              className="btn-primary w-full sm:w-auto"
            >
              Réserver ce voyage
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Destinations({ onSelectDestination }) {
  const [selectedDestination, setSelectedDestination] = useState(null)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const handleReserve = (destination) => {
    onSelectDestination(destination)
    // Scroll to reservation form
    document.getElementById('reservation')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="destinations" className="py-24 relative" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950 via-dark-900/30 to-dark-950" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-serif text-4xl sm:text-5xl font-bold mb-6">
            <span className="text-white">Nos </span>
            <span className="text-gradient">Destinations</span>
          </h2>
          <p className="text-dark-400 text-lg max-w-2xl mx-auto">
            Trois époques fascinantes vous attendent. Choisissez votre aventure
            et préparez-vous à vivre l'histoire comme jamais auparavant.
          </p>
        </motion.div>

        {/* Destinations Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((destination, index) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
              index={index}
              onClick={setSelectedDestination}
            />
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedDestination && (
          <DestinationModal
            destination={selectedDestination}
            onClose={() => setSelectedDestination(null)}
            onReserve={handleReserve}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
