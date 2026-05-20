'use client'

import { motion } from 'framer-motion'
import PageShell from '../page-shell'
import {
  Plane,
  Building2,
  Cpu,
  Landmark,
  Handshake,
  ArrowRight,
  Globe,
  CheckCircle2,
  Star,
  TrendingUp,
  Shield,
  Zap,
  Users,
} from 'lucide-react'

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
}

const stagger = {
  animate: { transition: { staggerChildren: 0.06 } },
}

const partnerCategories = [
  {
    icon: Plane,
    title: 'Compagnies Aériennes',
    description: 'Des compagnies régionales aux leaders internationaux.',
    color: 'bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400',
    partners: [
      { code: 'ATK', name: 'Air Sénégal', sub: 'Sénégal' },
      { code: 'RAM', name: 'Royal Air Maroc', sub: 'Maroc' },
      { code: 'ETH', name: 'Ethiopian Airlines', sub: 'Éthiopie' },
      { code: 'SAF', name: 'South African Airways', sub: 'Afrique du Sud' },
    ],
  },
  {
    icon: Building2,
    title: 'Aéroports',
    description: 'Les hubs majeurs et aéroports régionaux du continent.',
    color: 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400',
    partners: [
      { code: 'DSS', name: 'AIBD Blaise Diagne', sub: 'Dakar' },
      { code: 'CMN', name: 'Aéroport Mohammed V', sub: 'Casablanca' },
      { code: 'ABJ', name: 'Aéroport Félix-HB', sub: 'Abidjan' },
      { code: 'NBO', name: 'JKIA Nairobi', sub: 'Nairobi' },
    ],
  },
  {
    icon: Cpu,
    title: 'Technologie',
    description: 'Éditeurs logiciels et infrastructures cloud partenaires.',
    color: 'bg-violet-100 dark:bg-violet-900/40 text-violet-600 dark:text-violet-400',
    partners: [
      { code: 'GCP', name: 'Google Cloud', sub: 'Infrastructure' },
      { code: 'AWS', name: 'Amazon Web Services', sub: 'Cloud' },
      { code: 'MSG', name: 'MessageBird', name: 'Twilio', sub: 'Communications' },
      { code: 'STR', name: 'Stripe', sub: 'Paiements' },
    ],
  },
  {
    icon: Landmark,
    title: 'Gouvernements',
    description: "Agences nationales et institutions régionales de l'aviation.",
    color: 'bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400',
    partners: [
      { code: 'ASE', name: 'ASECNA', sub: 'Afrique Centrale' },
      { code: 'AFC', name: 'AFCAC', sub: 'UA / ICAO' },
      { code: 'ANA', name: 'Agence Nationale Aéro.', sub: 'Sénégal' },
      { code: 'OND', name: 'ONDA', sub: 'Maroc' },
    ],
  },
]

const partnerBenefits = [
  {
    icon: Zap,
    title: 'Déploiement Rapide',
    description: "Mise en production en 2 semaines avec notre programme d'intégration accéléré.",
  },
  {
    icon: TrendingUp,
    title: 'ROI Mesurable',
    description: "Réduction de 60% des coûts d'assistance et augmentation de la satisfaction client de 35%.",
  },
  {
    icon: Shield,
    title: 'Sécurité Certifiée',
    description: "Certification ISO 27001, conformité RGPD et protection des données de niveau bancaire.",
  },
  {
    icon: Star,
    title: 'Support Premium',
    description: "Équipe dédiée 24/7 avec SLA garanti de 99.9% de disponibilité et réponse en <2 secondes.",
  },
]

const partnerStats = [
  { value: '50+', label: 'Compagnies aériennes', icon: Plane },
  { value: '150+', label: 'Aéroports', icon: Building2 },
  { value: '15+', label: 'Pays', icon: Globe },
  { value: '99.9%', label: 'Disponibilité SLA', icon: Users },
]

export default function PagePartners() {
  return (
    <PageShell
      title="Nos Partenaires"
      subtitle="Plus de 50 compagnies aériennes et 150 aéroports nous font confiance."
      badge="Entreprise"
      badgeColor="bg-violet-600"
    >
      {/* Partner Stats */}
      <motion.section className="mb-16 bg-gradient-to-r from-violet-900 to-violet-800 rounded-2xl p-8 sm:p-12" {...fadeIn}>
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-8 text-center">
          L&apos;écosystème Smartly Assistant en chiffres
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {partnerStats.map((stat) => (
            <div key={stat.label} className="text-center">
              <stat.icon className="w-8 h-8 text-violet-300 mx-auto mb-3" />
              <p className="text-4xl font-extrabold text-white">{stat.value}</p>
              <p className="text-violet-200 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Partner Categories */}
      <motion.section className="mb-16" {...fadeIn}>
        <div className="flex items-center gap-2 mb-4">
          <Handshake className="w-5 h-5 text-violet-600" />
          <span className="text-sm font-semibold text-violet-600 uppercase tracking-wider">
            Réseau de Partenaires
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-8">
          Nos partenaires par catégorie
        </h2>
        <div className="space-y-8">
          {partnerCategories.map((category) => (
            <motion.div
              key={category.title}
              className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 sm:p-8"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${category.color}`}>
                  <category.icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{category.title}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{category.description}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 mt-4">
                {category.partners.map((partner) => (
                  <div
                    key={partner.code}
                    className="flex items-center gap-3 bg-slate-50 dark:bg-slate-900/50 rounded-lg px-4 py-3 border border-slate-200 dark:border-slate-700"
                  >
                    <div className="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-md flex items-center justify-center">
                      <span className="text-xs font-bold text-slate-600 dark:text-slate-300">{partner.code}</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900 dark:text-white">{partner.name}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{partner.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Become a Partner */}
      <motion.section className="mb-16" {...fadeIn}>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Handshake className="w-5 h-5 text-violet-600" />
              <span className="text-sm font-semibold text-violet-600 uppercase tracking-wider">
                Devenir Partenaire
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-4">
              Rejoignez notre écosystème
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
              Que vous soyez compagnie aérienne, gestionnaire d&apos;aéroport, éditeur technologique ou
              institution gouvernementale, Smartly Assistant vous propose un programme de partenariat
              personnalisé pour maximiser votre impact.
            </p>
            <ul className="space-y-3 mb-6">
              {partnerBenefits.map((benefit) => (
                <li key={benefit.title} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-violet-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-medium text-slate-900 dark:text-white">{benefit.title}</span>
                    <span className="text-slate-500 dark:text-slate-400"> — {benefit.description}</span>
                  </div>
                </li>
              ))}
            </ul>
            <a
              href="mailto:partenariats@smartlyassistant.pro"
              className="inline-flex items-center gap-2 bg-violet-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-violet-700 transition-colors"
            >
              Devenir partenaire <ArrowRight className="w-4 h-4" />
            </a>
          </div>
          <div className="bg-gradient-to-br from-violet-50 to-violet-100 dark:from-violet-900/20 dark:to-violet-800/20 rounded-2xl p-8 border border-violet-200 dark:border-violet-800/50">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6 text-center">
              Les étapes du partenariat
            </h3>
            <div className="space-y-4">
              {[
                { step: '01', title: 'Contact & Discovery', desc: 'Analyse de vos besoins et objectifs' },
                { step: '02', title: 'Pilotage', desc: 'Déploiement sur un aéroport pilote en 2 semaines' },
                { step: '03', title: 'Mesure & Optimisation', desc: 'KPIs, A/B testing et ajustements continus' },
                { step: '04', title: 'Déploiement', desc: 'Mise à l\'échelle sur votre réseau complet' },
              ].map((item) => (
                <div key={item.step} className="flex items-start gap-4">
                  <span className="text-2xl font-extrabold text-violet-300 dark:text-violet-500">{item.step}</span>
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">{item.title}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>
    </PageShell>
  )
}
