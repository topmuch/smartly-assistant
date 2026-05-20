'use client'

import { motion } from 'framer-motion'
import {
  PlaneTakeoff, ShoppingBag, Car, Utensils, ArrowRightLeft,
  Crown, Hotel, Map, ClipboardCheck
} from 'lucide-react'

const services = [
  {
    icon: PlaneTakeoff,
    title: 'Infos Vols',
    description: 'Suivez vos vols en temps réel : départs, arrivées, portes d\'embarquement, retards et annulations. Notifications instantanées push et SMS.',
    gradient: 'from-blue-500 to-blue-700',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109db05?w=800&h=500&fit=crop',
  },
  {
    icon: ShoppingBag,
    title: 'Duty Free Shop',
    description: 'Parcourez et commandez vos articles duty-free depuis l\'application. Large choix de parfums, cosmétiques, alcool et électronique. Livraison à la porte d\'embarquement.',
    gradient: 'from-violet-500 to-violet-700',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=500&fit=crop',
  },
  {
    icon: Car,
    title: 'Location de Voiture',
    description: 'Réservez votre véhicule en un clic. Choisissez parmi 5000+ voitures dans 150+ villes. Livraison directe à l\'aéroport en 15 minutes.',
    gradient: 'from-orange-500 to-orange-700',
    image: 'https://images.unsplash.com/photo-1449965408869-ebd3fee56fd5?w=800&h=500&fit=crop',
  },
  {
    icon: Utensils,
    title: 'Restauration',
    description: 'Découvrez les restaurants et cafés de l\'aéroport. Commandez en ligne et récupérez votre repas avant l\'embarquement. Menus spécialisés disponibles.',
    gradient: 'from-rose-500 to-rose-700',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=500&fit=crop',
  },
  {
    icon: ArrowRightLeft,
    title: 'Transfert Aéroport',
    description: 'Réservez votre transfert privé ou partagé entre l\'aéroport et votre destination. Chauffeurs vérifiés, prix fixes, suivi GPS en temps réel.',
    gradient: 'from-cyan-500 to-cyan-700',
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&h=500&fit=crop',
  },
  {
    icon: Crown,
    title: 'Salon VIP',
    description: 'Accédez aux salons VIP avec votre carte ou miles. Détente, restauration premium, Wi-Fi et douche avant votre vol. Réservation instantanée.',
    gradient: 'from-amber-500 to-amber-700',
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&h=500&fit=crop',
  },
  {
    icon: Hotel,
    title: 'Réservation Hôtel',
    description: 'Trouvez l\'hôtel idéal près de l\'aéroport. Plus de 10 000 établissements vérifiés en Afrique. Meilleurs prix garantis et annulation gratuite.',
    gradient: 'from-emerald-500 to-emerald-700',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=500&fit=crop',
  },
  {
    icon: Map,
    title: 'Tourisme',
    description: 'Explorez les meilleures activités et excursions locales. Guides personnalisés, circuits touristiques et billets pour les attractions proches.',
    gradient: 'from-teal-500 to-teal-700',
    image: 'https://images.unsplash.com/photo-1580217593802-5b8e7ccc97e8?w=800&h=500&fit=crop',
  },
  {
    icon: ClipboardCheck,
    title: 'Check-in',
    description: 'Enregistrement automatique par IA. Choisissez votre siège, ajoutez vos bagages et recevez votre carte d\'embarquement en moins de 2 minutes.',
    gradient: 'from-indigo-500 to-indigo-700',
    image: 'https://images.unsplash.com/photo-1529074963764-98f45c47344b?w=800&h=500&fit=crop',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
}

export default function ExecServices() {
  return (
    <section id="solutions" className="py-20 sm:py-28 bg-white dark:bg-slate-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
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

        {/* Cards — Vertical Layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col gap-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={itemVariants}
              className="group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-slate-100 dark:border-slate-700"
            >
              <div className="flex flex-col sm:flex-row">
                {/* Image */}
                <div className="relative sm:w-72 md:w-80 lg:w-96 flex-shrink-0 h-48 sm:h-auto overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 min-h-[192px]"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${service.gradient} opacity-50 sm:opacity-70`} />
                  <div className="absolute bottom-4 left-4 bg-white/20 backdrop-blur-md rounded-xl p-3">
                    <service.icon className="w-7 h-7 text-white" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 p-5 sm:p-6 lg:p-8 dark:bg-slate-800 flex flex-col justify-center">
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-3">
                    {service.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed">
                    {service.description}
                  </p>
                  <button className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors">
                    En savoir plus
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
