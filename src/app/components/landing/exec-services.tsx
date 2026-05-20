'use client'

import { motion } from 'framer-motion'
import {
  PlaneTakeoff, ShoppingBag, Car, Utensils, ArrowRightLeft,
  Crown, Hotel, MapPin, ClipboardCheck
} from 'lucide-react'

const services = [
  {
    icon: PlaneTakeoff,
    title: 'Infos Vols',
    description: 'Suivez vos vols en temps réel : départs, arrivées, portes d\'embarquement, retards et annulations. Notifications instantanées.',
    image: 'https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=600&h=400&fit=crop&q=80',
  },
  {
    icon: ShoppingBag,
    title: 'Duty Free Shop',
    description: 'Parcourez et commandez vos articles duty-free. Parfums, cosmétiques, électronique — livraison à la porte d\'embarquement.',
    image: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=600&h=400&fit=crop&q=80',
  },
  {
    icon: Car,
    title: 'Location de Voiture',
    description: 'Réservez votre véhicule en un clic parmi 5000+ voitures dans 150+ villes. Livraison directe à l\'aéroport en 15 minutes.',
    image: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?w=600&h=400&fit=crop&q=80',
  },
  {
    icon: Utensils,
    title: 'Restauration',
    description: 'Découvrez les restaurants de l\'aéroport. Commandez en ligne et récupérez votre repas avant l\'embarquement.',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&h=400&fit=crop&q=80',
  },
  {
    icon: ArrowRightLeft,
    title: 'Transfert Aéroport',
    description: 'Réservez votre transfert privé ou partagé. Chauffeurs vérifiés, prix fixes, suivi GPS en temps réel.',
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0637?w=600&h=400&fit=crop&q=80',
  },
  {
    icon: Crown,
    title: 'Salon VIP',
    description: 'Accédez aux salons VIP : détente, restauration premium, Wi-Fi et douche avant votre vol. Réservation instantanée.',
    image: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=600&h=400&fit=crop&q=80',
  },
  {
    icon: Hotel,
    title: 'Réservation Hôtel',
    description: 'Trouvez l\'hôtel idéal près de l\'aéroport. 10 000+ établissements vérifiés, meilleurs prix garantis.',
    image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600&h=400&fit=crop&q=80',
  },
  {
    icon: MapPin,
    title: 'Tourisme',
    description: 'Explorez les meilleures activités et excursions locales. Guides personnalisés et billets pour les attractions.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=400&fit=crop&q=80',
  },
  {
    icon: ClipboardCheck,
    title: 'Check-in',
    description: 'Enregistrement automatique par IA. Choisissez votre siège, ajoutez vos bagages et recevez votre carte d\'embarquement.',
    image: 'https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=600&h=400&fit=crop&q=80',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
}

export default function ExecServices() {
  return (
    <section id="solutions" className="py-20 sm:py-28 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 sm:mb-20"
        >
          <span className="inline-block text-blue-600 dark:text-blue-400 font-semibold text-sm uppercase tracking-wider mb-3">
            Nos Services
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-4">
            Tout ce dont vous avez besoin,{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">
              en une seule application
            </span>
          </h2>
          <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            9 services aéroportuaires essentiels pour un voyage sans stress.
          </p>
        </motion.div>

        {/* Cards — 3 Columns Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={itemVariants}
              className="group relative rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-slate-100 dark:border-slate-700/60 bg-white dark:bg-slate-800/50"
            >
              {/* Image — no overlay */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                {/* Icon badge on image */}
                <div className="absolute top-3 left-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm rounded-xl p-2.5 shadow-lg">
                  <service.icon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
              </div>

              {/* Content */}
              <div className="p-5 sm:p-6">
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
                  {service.description}
                </p>
                <button className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors">
                  En savoir plus
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
