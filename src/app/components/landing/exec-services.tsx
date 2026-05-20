'use client'

import { motion } from 'framer-motion'
import {
  PlaneTakeoff, Luggage, ShieldCheck, Clock, CreditCard, Headphones,
  Car, Wifi, Utensils, BadgeCheck
} from 'lucide-react'

const services = [
  {
    icon: PlaneTakeoff,
    title: 'Enregistrement Accéléré',
    description: 'Check-in automatique via IA. Terminez l\'enregistrement en moins de 2 minutes.',
    gradient: 'from-blue-500 to-blue-700',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109db05?w=400&h=300&fit=crop'
  },
  {
    icon: Luggage,
    title: 'Bagages Intelligents',
    description: 'Suivi en temps réel de vos bagages avec notifications instantanées.',
    gradient: 'from-emerald-500 to-emerald-700',
    image: 'https://images.unsplash.com/photo-1559563458-527698bf5295?w=400&h=300&fit=crop'
  },
  {
    icon: ShieldCheck,
    title: 'Sécurité Biométrique',
    description: 'Contrôle d\'identité par reconnaissance faciale. Plus rapide, plus sûr.',
    gradient: 'from-violet-500 to-violet-700',
    image: 'https://images.unsplash.com/photo-1580217593802-5b8e7ccc97e8?w=400&h=300&fit=crop'
  },
  {
    icon: Clock,
    title: 'Gestion des Vols',
    description: 'Alertes temps réel sur les retards, portes d\'embarquement et changements.',
    gradient: 'from-amber-500 to-amber-700',
    image: 'https://images.unsplash.com/photo-1529074963764-98f45c47344b?w=400&h=300&fit=crop'
  },
  {
    icon: CreditCard,
    title: 'Paiement Sans Contact',
    description: 'Paiements unifiés dans tout l\'aéroport avec une seule interface.',
    gradient: 'from-rose-500 to-rose-700',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop'
  },
  {
    icon: Headphones,
    title: 'Assistance Multilingue',
    description: 'Support client 24/7 en 12 langues africaines et internationales.',
    gradient: 'from-cyan-500 to-cyan-700',
    image: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?w=400&h=300&fit=crop'
  },
  {
    icon: Car,
    title: 'Location de Véhicule',
    description: 'Réservez votre véhicule directement depuis l\'application. Livraison à l\'aéroport.',
    gradient: 'from-orange-500 to-orange-700',
    image: 'https://images.unsplash.com/photo-1449965408869-ebd3fee56fd5?w=400&h=300&fit=crop'
  },
  {
    icon: Wifi,
    title: 'Connectivité Premium',
    description: 'Wi-Fi haute vitesse et e-SIM pour rester connecté partout dans le monde.',
    gradient: 'from-teal-500 to-teal-700',
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=400&h=300&fit=crop'
  },
  {
    icon: Utensils,
    title: 'Boutiques & Restaurants',
    description: 'Commandez repas et duty-free depuis votre siège. Livraison à la porte.',
    gradient: 'from-pink-500 to-pink-700',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=300&fit=crop'
  },
  {
    icon: BadgeCheck,
    title: 'Programme Fidélité',
    description: 'Gagnez des miles à chaque service. Avantages exclusifs pour les VIP.',
    gradient: 'from-indigo-500 to-indigo-700',
    image: 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=400&h=300&fit=crop'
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
          <span className="inline-block text-blue-600 font-semibold text-sm uppercase tracking-wider mb-3">
            Nos Solutions
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-4">
            Une plateforme,{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">
              dix services
            </span>
          </h2>
          <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            Tous les services aéroportuaires intégrés dans une seule application.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={itemVariants}
              className="group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-slate-100 dark:border-slate-700"
            >
              {/* Image */}
              <div className="relative h-44 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${service.gradient} opacity-60`} />
                <div className="absolute bottom-4 left-4 bg-white/20 backdrop-blur-md rounded-xl p-2.5">
                  <service.icon className="w-6 h-6 text-white" />
                </div>
              </div>
              {/* Content */}
              <div className="p-5 sm:p-6 dark:bg-slate-800">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{service.title}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{service.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
