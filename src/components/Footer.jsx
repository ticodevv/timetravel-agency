import { Clock, Mail, Phone, MapPin, Instagram, Twitter, Linkedin, Github } from 'lucide-react'

const footerLinks = {
  destinations: [
    { name: 'Paris 1889', href: '#destinations' },
    { name: 'Crétacé', href: '#destinations' },
    { name: 'Florence 1504', href: '#destinations' },
  ],
  company: [
    { name: 'À propos', href: '#about' },
    { name: 'Sécurité', href: '#' },
    { name: 'Conditions', href: '#' },
  ],
  support: [
    { name: 'FAQ', href: '#' },
    { name: 'Contact', href: '#reservation' },
    { name: 'Réservation', href: '#reservation' },
  ],
}

const socialLinks = [
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Github, href: '#', label: 'GitHub' },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-dark-900 border-t border-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#hero" className="flex items-center gap-3 mb-6">
              <div className="relative">
                <Clock className="w-10 h-10 text-gold-500" />
                <div className="absolute inset-0 bg-gold-500/20 blur-xl rounded-full" />
              </div>
              <span className="font-serif text-2xl font-bold text-gradient">
                TimeTravel
              </span>
            </a>
            <p className="text-dark-400 mb-6 max-w-sm">
              Pionniers du voyage temporel depuis 2089. Explorez les plus grandes
              époques de l'histoire en toute sécurité.
            </p>
            <div className="space-y-3">
              <a
                href="mailto:contact@timetravel.agency"
                className="flex items-center gap-3 text-dark-400 hover:text-gold-500 transition-colors"
              >
                <Mail className="w-5 h-5" />
                <span>contact@timetravel.agency</span>
              </a>
              <a
                href="tel:+33123456789"
                className="flex items-center gap-3 text-dark-400 hover:text-gold-500 transition-colors"
              >
                <Phone className="w-5 h-5" />
                <span>+33 1 23 45 67 89</span>
              </a>
              <div className="flex items-center gap-3 text-dark-400">
                <MapPin className="w-5 h-5" />
                <span>Paris, France (Siège temporel)</span>
              </div>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-white mb-4">
              Destinations
            </h4>
            <ul className="space-y-3">
              {footerLinks.destinations.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-dark-400 hover:text-gold-500 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold text-white mb-4">
              Entreprise
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-dark-400 hover:text-gold-500 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold text-white mb-4">
              Support
            </h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-dark-400 hover:text-gold-500 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-dark-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-dark-500 text-sm">
            © {currentYear} TimeTravel Agency. Projet pédagogique M1/M2 Digital & IA.
          </p>
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="w-10 h-10 rounded-full bg-dark-800 flex items-center justify-center text-dark-400 hover:text-gold-500 hover:bg-dark-700 transition-all"
                aria-label={social.label}
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
