'use client'

import { motion } from 'framer-motion'
import PageShell from '../page-shell'
import {
  Star,
  Newspaper,
  Download,
  Mail,
  Phone,
  FileText,
  Image,
  BookOpen,
  Palette,
  Quote,
  ExternalLink,
} from 'lucide-react'

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
}

const stagger = {
  animate: { transition: { staggerChildren: 0.08 } },
}

const featuredArticle = {
  outlet: 'Le Monde Afrique',
  date: '12 Février 2024',
  title: 'La startup sénégalaise qui réinvente l\'aéroport en Afrique',
  excerpt:
    "Smartly Assistant, fondée à Dakar en 2021, a conquis plus de 150 aéroports en trois ans grâce à une plateforme d'IA qui automatise l'assistance voyageurs. Entretien avec sa fondatrice Aminata Diallo sur ses ambitions continentales.",
}

const pressCoverage = [
  {
    outlet: 'Jeune Afrique',
    quote: "Smartly Assistant lève 12M$ pour accélérer son déploiement à travers le continent africain. La startup sénégalaise confirme son rôle de leader tech dans l'aviation.",
  },
  {
    outlet: 'Africa Business Communities',
    quote: "Avec 2 millions de passagers assistés, Smartly Assistant démontre que l'IA africaine peut rivaliser avec les solutions occidentales sur le marché mondial.",
  },
  {
    outlet: 'TechCrunch Africa',
    quote: "L'approche d'Smartly Assistant est unique : au lieu de copier les modèles occidentaux, ils ont construit une solution pensée pour les réalités africaines dès le premier jour.",
  },
  {
    outlet: 'RFI Afrique',
    quote: "L'aéroport de Dakar est devenu un showcase technologique grâce à Smartly Assistant. Les voyageurs saluent un service plus rapide et plus disponible.",
  },
  {
    outlet: 'The Africa Report',
    quote: "Smartly Assistant figure parmi les 50 startups africaines les plus prometteuses de 2024. Son modèle B2B séduit les investisseurs internationaux.",
  },
]

const pressKitItems = [
  {
    icon: Palette,
    title: 'Logo & Charte Graphique',
    description: 'Logo en haute résolution, couleurs, typographies et guidelines de la marque.',
  },
  {
    icon: BookOpen,
    title: 'Guide de Marque',
    description: 'Principes de communication, tone of voice et exemples d\'utilisation.',
  },
  {
    icon: Image,
    title: 'Photos & Médias',
    description: 'Photos de l\'équipe, captures d\'écran et visuels de présentation.',
  },
  {
    icon: FileText,
    title: 'Dossier de Presse',
    description: 'Présentation de l\'entreprise, chiffres clés et faits marquants.',
  },
]

export default function PagePress() {
  return (
    <PageShell
      title="Presse"
      subtitle="Smartly Assistant dans les médias."
      badge="Entreprise"
      badgeColor="bg-rose-600"
    >
      {/* Featured Article */}
      <motion.section className="mb-16" {...fadeIn}>
        <div className="flex items-center gap-2 mb-4">
          <Star className="w-5 h-5 text-rose-600" />
          <span className="text-sm font-semibold text-rose-600 uppercase tracking-wider">
            Article à la Une
          </span>
        </div>
        <div className="bg-gradient-to-br from-rose-500/10 to-orange-500/10 dark:from-rose-500/20 dark:to-orange-500/20 rounded-2xl p-8 sm:p-10 border border-rose-200 dark:border-rose-800/50 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-rose-400/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <span className="inline-block bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300 text-xs font-semibold px-2.5 py-1 rounded-full mb-4">
            {featuredArticle.outlet} · {featuredArticle.date}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-3 max-w-3xl">
            {featuredArticle.title}
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mb-4 max-w-3xl leading-relaxed">
            {featuredArticle.excerpt}
          </p>
          <button className="inline-flex items-center gap-1 text-sm font-medium text-rose-600 dark:text-rose-400 hover:gap-2 transition-all">
            Lire l&apos;article complet <ExternalLink className="w-4 h-4" />
          </button>
        </div>
      </motion.section>

      {/* Press Coverage */}
      <motion.section className="mb-16" {...fadeIn}>
        <div className="flex items-center gap-2 mb-4">
          <Newspaper className="w-5 h-5 text-rose-600" />
          <span className="text-sm font-semibold text-rose-600 uppercase tracking-wider">
            Couverture Médiatique
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-8">
          Ils parlent de nous
        </h2>
        <div className="space-y-4">
          {pressCoverage.map((item) => (
            <div
              key={item.outlet}
              className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700 hover:border-rose-300 dark:hover:border-rose-600 transition-colors"
            >
              <div className="flex items-start gap-4">
                <Quote className="w-5 h-5 text-rose-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-slate-700 dark:text-slate-300 italic leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white mt-2">
                    — {item.outlet}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Press Kit */}
      <motion.section className="mb-16" {...fadeIn}>
        <div className="flex items-center gap-2 mb-4">
          <Download className="w-5 h-5 text-rose-600" />
          <span className="text-sm font-semibold text-rose-600 uppercase tracking-wider">
            Dossier de Presse
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-8">
          Kit de Presse Smartly Assistant
        </h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {pressKitItems.map((item) => (
            <div
              key={item.title}
              className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700 flex items-start gap-4 hover:border-rose-300 dark:hover:border-rose-600 transition-colors group"
            >
              <div className="w-10 h-10 bg-rose-100 dark:bg-rose-900/50 rounded-lg flex items-center justify-center flex-shrink-0">
                <item.icon className="w-5 h-5 text-rose-600 dark:text-rose-400" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-slate-900 dark:text-white mb-1">{item.title}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">{item.description}</p>
              </div>
              <button className="flex-shrink-0 w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-slate-400 hover:bg-rose-100 hover:text-rose-600 dark:hover:bg-rose-900/50 dark:hover:text-rose-400 transition-colors">
                <Download className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Contact Presse */}
      <motion.section
        className="bg-gradient-to-r from-rose-700 to-rose-600 rounded-2xl p-8 sm:p-12"
        {...fadeIn}
      >
        <div className="flex items-center gap-2 mb-3">
          <Newspaper className="w-5 h-5 text-rose-200" />
          <span className="text-sm font-semibold text-rose-200 uppercase tracking-wider">
            Contact Presse
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
          Besoin d&apos;informations pour un article ?
        </h2>
        <p className="text-rose-100 max-w-2xl mb-6">
          Notre équipe de communication est disponible pour répondre à vos questions, organiser des
          interviews et fournir tout le matériel dont vous avez besoin.
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            href="mailto:presse@smartlyassistant.pro"
            className="inline-flex items-center gap-2 bg-white text-rose-700 font-semibold px-5 py-2.5 rounded-lg hover:bg-rose-50 transition-colors"
          >
            <Mail className="w-4 h-4" />
            presse@smartlyassistant.pro
          </a>
          <a
            href="tel:+221331234567"
            className="inline-flex items-center gap-2 bg-rose-600/30 text-white font-semibold px-5 py-2.5 rounded-lg border border-rose-400/30 hover:bg-rose-600/50 transition-colors"
          >
            <Phone className="w-4 h-4" />
            +221 33 123 45 67
          </a>
        </div>
      </motion.section>
    </PageShell>
  )
}
