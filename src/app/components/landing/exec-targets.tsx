'use client'

import { motion } from 'framer-motion'
import { Building2, Plane, Users, Globe2, CheckCircle2 } from 'lucide-react'

const targets = [
  {
    icon: Building2,
    title: 'Aéroports Régionaux',
    description: 'Automatisation du support voyageur, Réduction des coûts opérationnels, Modernisation de l\'image',
    features: [
      'Automatisation du support voyageur',
      'Réduction des coûts opérationnels',
      'Modernisation de l\'image',
    ],
    bgColor: 'bg-emerald-500',
    image: 'https://images.unsplash.com/photo-1529074963764-98f45c47344b?w=600&h=400&fit=crop',
  },
  {
    icon: Plane,
    title: 'Compagnies Aériennes',
    description: 'Réduction des appels au service client, Communication pro-active, Fidélisation des passagers',
    features: [
      'Réduction des appels au service client',
      'Communication pro-active',
      'Fidélisation des passagers',
    ],
    bgColor: 'bg-orange-500',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109db05?w=600&h=400&fit=crop',
  },
  {
    icon: Users,
    title: 'Gestionnaires de Terminaux',
    description: 'Centralisation des services, Suivi en temps réel des flux, Amélioration de la satisfaction',
    features: [
      'Centralisation des services',
      'Suivi en temps réel des flux',
      'Amélioration de la satisfaction',
    ],
    bgColor: 'bg-violet-500',
    image: 'https://images.unsplash.com/photo-1559563458-527698bf5295?w=600&h=400&fit=crop',
  },
  {
    icon: Globe2,
    title: 'Agences Corporate',
    description: 'Gestion simplifiée des déplacements, Support dédié aux voyageurs, Reporting et analytics avancés',
    features: [
      'Gestion simplifiée des déplacements',
      'Support dédié aux voyageurs',
      'Reporting et analytics avancés',
    ],
    bgColor: 'bg-blue-500',
    image: 'https://images.unsplash.com/photo-1449965408869-ebd3fee56fd5?w=600&h=400&fit=crop',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
}

export default function ExecTargets() {
  return (
    <section className="py-20 sm:py-28 bg-slate-50 dark:bg-slate-800">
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
            Pour Qui
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-4">
            Smartly Assistant s&apos;adapte aux besoins de chaque acteur{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">
              de l&apos;écosystème aéroportuaire
            </span>
          </h2>
          <p className="text-lg text-slate-500 dark:text-slate-400 max-w-3xl mx-auto">
            Une plateforme modulaire conçue pour répondre aux défis spécifiques de chaque acteur du voyage aérien en Afrique.
          </p>
        </motion.div>

        {/* Target Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8"
        >
          {targets.map((target) => (
            <motion.div
              key={target.title}
              variants={itemVariants}
              className="group relative rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 h-full min-h-[320px] sm:min-h-[360px]"
            >
              {/* Background Image */}
              <img
                src={target.image}
                alt={target.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />

              {/* Solid Color Overlay */}
              <div className={`absolute inset-0 ${target.bgColor} opacity-85 group-hover:opacity-80 transition-opacity`} />

              {/* Subtle gradient from bottom for readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

              {/* Content */}
              <div className="relative z-10 p-6 sm:p-8 flex flex-col justify-between h-full">
                {/* Top */}
                <div>
                  <div className="w-14 h-14 sm:w-16 sm:h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-4 sm:mb-5 border border-white/30">
                    <target.icon className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-3 sm:mb-4">
                    {target.title}
                  </h3>
                </div>

                {/* Features List */}
                <div className="space-y-2.5 sm:space-y-3">
                  {target.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-2.5 sm:gap-3">
                      <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-white/90 flex-shrink-0 mt-0.5" />
                      <span className="text-sm sm:text-base text-white/95 font-medium leading-relaxed">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
