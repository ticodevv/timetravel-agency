import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send, Bot, User } from 'lucide-react'

// Knowledge base for the chatbot
const knowledgeBase = {
  destinations: {
    'paris-1889': {
      name: 'Paris 1889',
      era: 'Belle Époque',
      highlights: [
        "Inauguration de la Tour Eiffel",
        "Exposition Universelle",
        "Cafés de Montmartre",
        "Art impressionniste"
      ],
      price: '15 000 €',
      duration: '3-7 jours',
      tips: "Prévoyez des vêtements d'époque pour vous fondre dans la foule. Les meilleurs moments sont au lever du soleil depuis la Tour Eiffel."
    },
    'cretace': {
      name: 'Crétacé',
      era: '-65 millions d\'années',
      highlights: [
        "Observation de T-Rex",
        "Forêts préhistoriques",
        "Survol en ptérodactyle",
        "Safari photographique"
      ],
      price: '25 000 €',
      duration: '2-5 jours',
      tips: "Restez toujours dans nos véhicules sécurisés. Le Crétacé offre une nature luxuriante mais demande respect et prudence."
    },
    'florence-1504': {
      name: 'Florence 1504',
      era: 'Renaissance',
      highlights: [
        "Atelier de Michel-Ange",
        "Cour des Médicis",
        "Galeries d'art privées",
        "Gastronomie toscane"
      ],
      price: '18 000 €',
      duration: '4-10 jours',
      tips: "Apprenez quelques mots d'italien de l'époque. Les Médicis apprécient les visiteurs cultivés !"
    }
  },
  faq: {
    security: "Votre sécurité est notre priorité absolue. Nos capsules temporelles sont équipées de boucliers quantiques et vous êtes accompagné par des guides experts. En cas d'urgence, un rapatriement instantané est possible.",
    paradox: "Nos protocoles stricts empêchent tout paradoxe temporel. Vous observez l'histoire sans l'altérer. Nos guides veillent au respect du flux temporel.",
    preparation: "Avant chaque voyage, vous recevrez une préparation complète : briefing historique, équipement d'époque, et consignes de sécurité. Comptez une journée de préparation.",
    price: "Nos tarifs varient de 15 000 € (Paris 1889) à 25 000 € (Crétacé). Cela inclut le transport temporel, l'hébergement d'époque, les guides et l'équipement complet.",
    reservation: "Rendez-vous dans la section Réservation de notre site. Notre équipe vous contactera sous 24h pour finaliser les détails de votre voyage."
  }
}

// Simple chatbot response logic
function generateResponse(message) {
  const lowerMessage = message.toLowerCase()

  // Greetings
  if (lowerMessage.match(/bonjour|salut|hello|coucou|hey/)) {
    return "Bonjour ! Je suis l'assistant virtuel de TimeTravel Agency. Comment puis-je vous aider à planifier votre voyage temporel aujourd'hui ?"
  }

  // Paris 1889
  if (lowerMessage.match(/paris|1889|tour eiffel|belle époque|exposition/)) {
    const dest = knowledgeBase.destinations['paris-1889']
    return `Ah, Paris 1889 ! Une destination magnifique. ${dest.tips}\n\nPoints forts : ${dest.highlights.join(', ')}.\n\nTarif : ${dest.price} pour ${dest.duration}. Souhaitez-vous en savoir plus ou réserver ?`
  }

  // Crétacé
  if (lowerMessage.match(/crétacé|dinosaure|t-rex|préhistoire|dino/)) {
    const dest = knowledgeBase.destinations['cretace']
    return `Le Crétacé, une aventure extraordinaire ! ${dest.tips}\n\nPoints forts : ${dest.highlights.join(', ')}.\n\nTarif : ${dest.price} pour ${dest.duration}. Intéressé par cette destination unique ?`
  }

  // Florence 1504
  if (lowerMessage.match(/florence|1504|renaissance|michel-ange|médicis|art/)) {
    const dest = knowledgeBase.destinations['florence-1504']
    return `Florence 1504, le berceau de la Renaissance ! ${dest.tips}\n\nPoints forts : ${dest.highlights.join(', ')}.\n\nTarif : ${dest.price} pour ${dest.duration}. Cette destination vous tente ?`
  }

  // Prices
  if (lowerMessage.match(/prix|tarif|coût|combien|cher/)) {
    return `Voici nos tarifs :\n\n• Paris 1889 : 15 000 € (3-7 jours)\n• Florence 1504 : 18 000 € (4-10 jours)\n• Crétacé : 25 000 € (2-5 jours)\n\nTous nos forfaits incluent le transport temporel, l'hébergement, les guides experts et l'équipement complet. Quelle destination vous intéresse ?`
  }

  // Security
  if (lowerMessage.match(/sécurité|danger|risque|sûr|safe/)) {
    return knowledgeBase.faq.security
  }

  // Paradox
  if (lowerMessage.match(/paradoxe|modifier|changer|histoire/)) {
    return knowledgeBase.faq.paradox
  }

  // Reservation
  if (lowerMessage.match(/réserver|réservation|book|commander/)) {
    return `Pour réserver, rendez-vous dans la section "Réservation" de notre site. Remplissez le formulaire avec vos préférences et notre équipe vous contactera sous 24h. Vous pouvez aussi me demander des conseils sur quelle destination choisir !`
  }

  // Destinations list
  if (lowerMessage.match(/destination|où|voyage|époque|quand/)) {
    return `Nous proposons 3 destinations exceptionnelles :\n\n1. **Paris 1889** - La Belle Époque et l'Exposition Universelle\n2. **Crétacé (-65M)** - L'ère des dinosaures\n3. **Florence 1504** - La Renaissance italienne\n\nLaquelle vous attire le plus ? Je peux vous donner plus de détails !`
  }

  // Help choosing
  if (lowerMessage.match(/conseil|aide|choisir|recommand|suggestion/)) {
    return `Je serais ravi de vous aider ! Dites-moi ce que vous recherchez :\n\n• Pour l'art et la culture → Florence 1504\n• Pour l'élégance et l'histoire moderne → Paris 1889\n• Pour l'aventure et la nature → Crétacé\n\nVous pouvez aussi faire notre quiz de recommandation dans la section dédiée !`
  }

  // Thanks
  if (lowerMessage.match(/merci|thanks/)) {
    return "Avec plaisir ! N'hésitez pas si vous avez d'autres questions. Bon voyage temporel ! ⏱️"
  }

  // Default response
  return "Je suis là pour vous aider à découvrir nos voyages temporels ! Vous pouvez me poser des questions sur :\n\n• Nos 3 destinations (Paris 1889, Crétacé, Florence 1504)\n• Les tarifs et durées\n• La sécurité et les préparatifs\n• Comment réserver\n\nQue souhaitez-vous savoir ?"
}

const initialMessage = {
  id: 1,
  type: 'bot',
  content: "Bienvenue chez TimeTravel Agency ! Je suis votre assistant virtuel. Comment puis-je vous aider à planifier votre voyage dans le temps ?",
  timestamp: new Date()
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([initialMessage])
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async () => {
    if (!inputValue.trim()) return

    const userMessage = {
      id: messages.length + 1,
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    setIsTyping(true)

    // Simulate typing delay
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000))

    const botResponse = {
      id: messages.length + 2,
      type: 'bot',
      content: generateResponse(inputValue),
      timestamp: new Date()
    }

    setIsTyping(false)
    setMessages(prev => [...prev, botResponse])
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <>
      {/* Chat Button */}
      <motion.button
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-gradient-to-r from-gold-500 to-gold-600 rounded-full shadow-lg shadow-gold-500/25 flex items-center justify-center hover:shadow-gold-500/40 transition-shadow"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
            >
              <X className="w-6 h-6 text-dark-950" />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
            >
              <MessageCircle className="w-6 h-6 text-dark-950" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed bottom-24 right-6 z-50 w-96 max-w-[calc(100vw-3rem)] h-[500px] max-h-[calc(100vh-8rem)] glass-card overflow-hidden flex flex-col"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25 }}
          >
            {/* Header */}
            <div className="px-4 py-3 bg-gradient-to-r from-gold-500 to-gold-600 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-dark-950/20 flex items-center justify-center">
                <Bot className="w-6 h-6 text-dark-950" />
              </div>
              <div>
                <h3 className="font-semibold text-dark-950">Assistant TimeTravel</h3>
                <p className="text-xs text-dark-950/70">En ligne</p>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  className={`flex gap-2 ${message.type === 'user' ? 'flex-row-reverse' : ''}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      message.type === 'user'
                        ? 'bg-gold-500'
                        : 'bg-dark-700'
                    }`}
                  >
                    {message.type === 'user' ? (
                      <User className="w-4 h-4 text-dark-950" />
                    ) : (
                      <Bot className="w-4 h-4 text-gold-500" />
                    )}
                  </div>
                  <div
                    className={`max-w-[75%] p-3 rounded-2xl ${
                      message.type === 'user'
                        ? 'bg-gold-500 text-dark-950 rounded-tr-none'
                        : 'bg-dark-800 text-dark-200 rounded-tl-none'
                    }`}
                  >
                    <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                  </div>
                </motion.div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <motion.div
                  className="flex gap-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className="w-8 h-8 rounded-full bg-dark-700 flex items-center justify-center">
                    <Bot className="w-4 h-4 text-gold-500" />
                  </div>
                  <div className="bg-dark-800 rounded-2xl rounded-tl-none p-3">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 bg-dark-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-2 h-2 bg-dark-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-2 h-2 bg-dark-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-dark-700">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Posez votre question..."
                  className="flex-1 bg-dark-800 border border-dark-700 rounded-full px-4 py-2 text-white placeholder-dark-500 focus:border-gold-500 focus:outline-none transition-colors text-sm"
                />
                <button
                  onClick={handleSend}
                  disabled={!inputValue.trim()}
                  className="w-10 h-10 bg-gold-500 rounded-full flex items-center justify-center hover:bg-gold-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-5 h-5 text-dark-950" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
