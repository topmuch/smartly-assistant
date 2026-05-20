'use client'

import { motion } from 'framer-motion'
import { Building2, Plane, Users, Globe2 } from 'lucide-react'

const targets = [
  {
    icon: Plane,
    title: 'Compagnies Aériennes',
    description: 'Optimisez l\'expérience passager et réduisez les coûts opérationnels de 40%.',
    gradient: 'from-blue-500 to-blue-700',
    stats: '40% de coûts en moins',
  },
  {
    icon: Building2,
    title: 'Aéroports & Gestionnaires',
    description: 'Augmentez la capacité de traitement des passagers avec une IA prédictive.',
    gradient: 'from-emerald-500 to-emerald-700',
    stats: '+60% de flux passagers',
  },
  {
    icon: Users,
    title: 'Agences de Voyage',
    description: 'Offrez un service premium différenciant avec notre API d\'intégration.',
    gradient: 'from-violet-500 to-violet-700',
    stats: 'API ready',
  },
  {
    icon: Globe2,
    title: 'Gouvernements & Régulateurs',
    description: 'Suivi en temps réel des flux migratoires et contrôle de sécurité avancé.',
    gradient: 'from-amber-500 to-amber-700',
    stats: '100% conforme IATA',
  },
]

export default function ExecTargets() {
  return (
    <section className="py-20 sm:py-28 bg-white">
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
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 mb-4">
            Conçu pour les{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">
              leaders du secteur
            </span>
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            AeroAssist s\'adresse aux acteurs majeurs de l\'industrie aéroportuaire africaine.
          </p>
        </motion.div>

        {/* Target Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {targets.map((target, index) => (
            <motion.div
              key={target.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-white rounded-2xl p-6 sm:p-8 border border-slate-100 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 overflow-hidden"
            >
              {/* Gradient BG decoration */}
              <div className={`absolute -top-12 -right-12 w-32 h-32 bg-gradient-to-br ${target.gradient} opacity-5 rounded-full group-hover:opacity-10 transition-opacity`} />

              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${target.gradient} flex items-center justify-center mb-5 shadow-lg`}>
                <target.icon className="w-7 h-7 text-white" />
              </div>

              <h3 className="text-lg font-bold text-slate-900 mb-3">{target.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed mb-4">{target.description}</p>

              <span className={`inline-flex items-center text-xs font-bold bg-gradient-to-r ${target.gradient} text-white px-3 py-1.5 rounded-lg`}>
                {target.stats}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
