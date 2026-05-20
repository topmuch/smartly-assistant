'use client'

import { motion } from 'framer-motion'
import { Smartphone, ScanLine, PlaneTakeoff, ThumbsUp } from 'lucide-react'

const steps = [
  {
    icon: Smartphone,
    step: '01',
    title: 'Téléchargez l\'App',
    description: 'Inscrivez-vous en 30 secondes. AeroAssist est disponible sur iOS et Android.',
  },
  {
    icon: ScanLine,
    step: '02',
    title: 'Scannez votre Billet',
    description: 'Numérisez votre billet d\'avion. Notre IA détecte votre vol et prépare votre parcours.',
  },
  {
    icon: PlaneTakeoff,
    step: '03',
    title: 'Profitez des Services',
    description: 'Enregistrement, bagages, boutiques, restauration — tout est automatisé.',
  },
  {
    icon: ThumbsUp,
    step: '04',
    title: 'Voyagez Serein',
    description: 'Recevez vos alertes en temps réel. Embarquez sans stress.',
  },
]

export default function ExecHowItWorks() {
  return (
    <section id="how-it-works" className="py-20 sm:py-28 bg-slate-50 dark:bg-slate-800">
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
            Comment ça marche
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-4">
            Simple comme{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">
              1, 2, 3, 4
            </span>
          </h2>
          <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            Quatre étapes pour transformer votre expérience aéroportuaire.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative text-center"
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-blue-200 dark:from-blue-700 to-blue-100 dark:to-blue-800" />
              )}

              {/* Icon Circle */}
              <div className="relative mx-auto w-24 h-24 bg-white dark:bg-slate-700 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-600 flex items-center justify-center mb-6 z-10">
                <step.icon className="w-10 h-10 text-blue-600 dark:text-blue-400" />
                <span className="absolute -top-2 -right-2 w-8 h-8 bg-blue-900 text-white text-xs font-bold rounded-lg flex items-center justify-center shadow-lg">
                  {step.step}
                </span>
              </div>

              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{step.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-xs mx-auto">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
