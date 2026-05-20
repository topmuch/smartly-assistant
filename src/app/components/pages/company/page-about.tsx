'use client'

import { motion } from 'framer-motion'
import PageShell from '../page-shell'
import {
  Target,
  Globe,
  Users,
  Award,
  Shield,
  Heart,
  Rocket,
  MapPin,
  Plane,
  Building2,
  TrendingUp,
  Sparkles,
} from 'lucide-react'

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
}

const stagger = {
  animate: { transition: { staggerChildren: 0.1 } },
}

const leadership = [
  { initials: 'AM', name: 'Aminata Diallo', role: 'Directrice Générale (CEO)', color: 'bg-blue-600' },
  { initials: 'KF', name: 'Karim Fofana', role: 'Directeur Technique (CTO)', color: 'bg-emerald-600' },
  { initials: 'SN', name: 'Sofia Ndiaye', role: 'Directrice des Opérations (COO)', color: 'bg-violet-600' },
  { initials: 'JM', name: 'Jean-Marc Bamba', role: 'VP Ventes & Partenariats', color: 'bg-rose-600' },
]

const keyNumbers = [
  { value: '150+', label: 'Aéroports', icon: Building2 },
  { value: '50+', label: 'Compagnies aériennes', icon: Plane },
  { value: '2M+', label: 'Passagers assistés', icon: Users },
  { value: '15+', label: 'Pays couverts', icon: Globe },
]

const values = [
  {
    icon: Shield,
    title: 'Sécurité & Fiabilité',
    description:
      'Nous concevons chaque solution avec la sécurité comme priorité absolue. Notre plateforme est certifiée ISO 27001 et conforme aux normes IATA.',
  },
  {
    icon: Sparkles,
    title: 'Innovation Continue',
    description:
      "Notre équipe R&D investit 40% de son temps dans la recherche appliquée en IA, NLP et computer vision pour rester à la pointe de l'innovation.",
  },
  {
    icon: Heart,
    title: 'Impact Africain',
    description:
      "Chaque ligne de code que nous écrivons vise à démocratiser l'accès à une aviation de qualité pour tous les citoyens du continent africain.",
  },
  {
    icon: TrendingUp,
    title: 'Excellence Opérationnelle',
    description:
      "Nous mesurons notre succès par celui de nos partenaires. Notre SLA garantit 99.9% de disponibilité et un temps de réponse inférieur à 2 secondes.",
  },
]

export default function PageAbout() {
  return (
    <PageShell
      title="À Propos d'Smartly Assistant"
      subtitle="La plateforme IA N°1 pour l'assistance aéroportuaire en Afrique."
      badge="Entreprise"
      badgeColor="bg-blue-600"
    >
      {/* Our Mission */}
      <motion.section className="mb-16" {...fadeIn}>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Target className="w-5 h-5 text-blue-600" />
              <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">
                Notre Mission
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-4">
              Bâtir l&apos;infrastructure IA de l&apos;aviation africaine
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">
              Smartly Assistant fournit aux aéroports, compagnies aériennes et gestionnaires de terminaux une
              plateforme IA de nouvelle génération qui automatise 80% des opérations d&apos;assistance
              voyageurs — de l&apos;enregistrement au débarquement.
            </p>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              Notre vision est claire : faire de chaque aéroport africain un hub intelligent, connecté
              et centré sur le passager. Nous croyons que la technologie peut transformer
              l&apos;expérience voyage en Afrique, tout en boostant les revenus et l&apos;efficacité
              opérationnelle de nos partenaires B2B.
            </p>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-2xl p-8 border border-blue-200 dark:border-blue-800/50">
            <div className="grid grid-cols-2 gap-4">
              {keyNumbers.map((stat) => (
                <div key={stat.label} className="text-center">
                  <stat.icon className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                  <p className="text-3xl font-extrabold text-blue-900 dark:text-blue-400">{stat.value}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* Our Story */}
      <motion.section className="mb-16" {...fadeIn}>
        <div className="flex items-center gap-2 mb-4">
          <Rocket className="w-5 h-5 text-blue-600" />
          <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">
            Notre Histoire
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-6">
          De Dakar au continent africain
        </h2>
        <div className="relative pl-8 border-l-2 border-blue-200 dark:border-blue-800 space-y-8">
          {[
            {
              year: '2021',
              title: 'Fondation à Dakar',
              desc: "Aminata Diallo et Karim Fofana créent Smartly Assistant avec la conviction que l'IA peut révolutionner l'assistance voyage en Afrique.",
            },
            {
              year: '2022',
              title: 'Premier aéroport partenaire',
              desc: "L'Aéroport International Blaise Diagne (DSS) devient notre premier client, traitant 15 000 requêtes dès le premier mois.",
            },
            {
              year: '2023',
              title: 'Expansion régionale',
              desc: "Déploiement dans 8 pays d'Afrique de l'Ouest. Levée de fonds Série A de 12M$ avec participation d'investisseurs internationaux.",
            },
            {
              year: '2024',
              title: 'Leadership continental',
              desc: "Plus de 150 aéroports et 50 compagnies aériennes partenaires à travers 15 pays. Lancement d'Smartly Assistant 2.0 avec support multilingue.",
            },
          ].map((item) => (
            <div key={item.year} className="relative">
              <div className="absolute -left-[25px] w-4 h-4 rounded-full bg-blue-600 border-4 border-white dark:border-slate-900" />
              <span className="text-sm font-bold text-blue-600">{item.year}</span>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mt-1">{item.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 mt-1">{item.desc}</p>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Leadership Team */}
      <motion.section className="mb-16" {...fadeIn}>
        <div className="flex items-center gap-2 mb-4">
          <Users className="w-5 h-5 text-blue-600" />
          <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">
            Équipe de Direction
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-6">
          Les leaders derrière la vision
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {leadership.map((person) => (
            <div
              key={person.initials}
              className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 text-center hover:shadow-lg transition-shadow"
            >
              <div
                className={`w-16 h-16 ${person.color} rounded-full flex items-center justify-center text-white text-xl font-bold mx-auto mb-4`}
              >
                {person.initials}
              </div>
              <h3 className="font-semibold text-slate-900 dark:text-white">{person.name}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{person.role}</p>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Key Numbers */}
      <motion.section
        className="mb-16 bg-gradient-to-r from-blue-900 to-blue-800 rounded-2xl p-8 sm:p-12"
        {...fadeIn}
      >
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-8 text-center">
          Smartly Assistant en chiffres
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {keyNumbers.map((stat) => (
            <div key={stat.label} className="text-center">
              <stat.icon className="w-8 h-8 text-blue-300 mx-auto mb-3" />
              <p className="text-4xl font-extrabold text-white">{stat.value}</p>
              <p className="text-blue-200 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Our Values */}
      <motion.section {...fadeIn}>
        <div className="flex items-center gap-2 mb-4">
          <Award className="w-5 h-5 text-blue-600" />
          <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">
            Nos Valeurs
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-8">
          Ce qui nous guide chaque jour
        </h2>
        <motion.div
          className="grid sm:grid-cols-2 gap-6"
          variants={stagger}
          initial="initial"
          animate="animate"
        >
          {values.map((value) => (
            <motion.div
              key={value.title}
              variants={fadeIn}
              className="bg-slate-50 dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-600 transition-colors"
            >
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/50 rounded-lg flex items-center justify-center mb-4">
                <value.icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">{value.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{value.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>
    </PageShell>
  )
}
