'use client'

import { useState } from 'react'
import {
  Search,
  UserPlus,
  Plane,
  Luggage,
  CreditCard,
  Smartphone,
  Code2,
  ChevronRight,
  BookOpen,
  MessageCircle,
  HelpCircle,
} from 'lucide-react'
import PageShell from '../page-shell'

const categories = [
  {
    icon: UserPlus,
    title: 'Compte & Inscription',
    description: 'Création de compte, vérification d\'identité, gestion du profil et paramètres de sécurité.',
    articles: 24,
    color: 'bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400',
    iconBg: 'bg-blue-100 dark:bg-blue-900/60',
  },
  {
    icon: Plane,
    title: 'Enregistrement & Vols',
    description: 'Procédure d\'enregistrement, modification de réservation, annulation et retards de vol.',
    articles: 38,
    color: 'bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400',
    iconBg: 'bg-sky-100 dark:bg-sky-900/60',
  },
  {
    icon: Luggage,
    title: 'Bagages',
    description: 'Franchise de bagages, bagages enregistrés, objets perdus et déclaration de sinistre.',
    articles: 19,
    color: 'bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400',
    iconBg: 'bg-amber-100 dark:bg-amber-900/60',
  },
  {
    icon: CreditCard,
    title: 'Paiements',
    description: 'Moyens de paiement acceptés, remboursements, facturation et sécurisation des transactions.',
    articles: 15,
    color: 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400',
    iconBg: 'bg-emerald-100 dark:bg-emerald-900/60',
  },
  {
    icon: Smartphone,
    title: 'Application Mobile',
    description: 'Téléchargement, installation, notifications push, carte d\'embarquement numérique et hors-ligne.',
    articles: 12,
    color: 'bg-violet-50 dark:bg-violet-950/40 text-violet-600 dark:text-violet-400',
    iconBg: 'bg-violet-100 dark:bg-violet-900/60',
  },
  {
    icon: Code2,
    title: 'Partenaires & API',
    description: 'Intégration API, documentation développeur, sandbox de test et support technique partenaire.',
    articles: 21,
    color: 'bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400',
    iconBg: 'bg-rose-100 dark:bg-rose-900/60',
  },
]

const popularArticles = [
  'Comment créer mon compte Smartly Assistant en 3 étapes ?',
  'Guide complet de l\'enregistrement en ligne',
  'Quelles sont les conditions de bagages cabine ?',
  'Comment demander un remboursement ?',
  'Utiliser l\'API Smartly Assistant pour la première fois',
]

export default function PageHelp() {
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <PageShell
      title="Centre d'aide"
      subtitle="Trouvez rapidement les réponses à vos questions."
      badge="Support"
      badgeColor="bg-blue-600"
    >
      {/* Search Bar */}
      <div className="max-w-2xl mx-auto mb-12">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 dark:text-slate-500" />
          <input
            type="text"
            placeholder="Rechercher dans le centre d'aide..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-4 text-base rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent shadow-sm transition-shadow"
          />
        </div>
        <p className="text-sm text-slate-400 dark:text-slate-500 mt-3 text-center">
          <HelpCircle className="inline w-4 h-4 mr-1 -mt-0.5" />
          {searchQuery ? `${3} résultats trouvés` : 'Tapez un mot-clé pour commencer votre recherche'}
        </p>
      </div>

      {/* Help Categories Grid */}
      <div className="mb-14">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
          <BookOpen className="inline w-5 h-5 mr-2 text-blue-600 dark:text-blue-400 -mt-0.5" />
          Catégories d&apos;aide
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((cat) => (
            <div
              key={cat.title}
              className={`group relative p-6 rounded-xl border border-slate-100 dark:border-slate-800 ${cat.color} hover:shadow-lg transition-all duration-300 cursor-pointer hover:-translate-y-0.5`}
            >
              <div className={`w-12 h-12 rounded-lg ${cat.iconBg} flex items-center justify-center mb-4`}>
                <cat.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                {cat.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-3 leading-relaxed">
                {cat.description}
              </p>
              <span className="inline-flex items-center text-xs font-medium text-slate-500 dark:text-slate-400">
                {cat.articles} articles
                <ChevronRight className="w-3 h-3 ml-1 group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Popular Articles */}
      <div className="mb-14">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
          <MessageCircle className="inline w-5 h-5 mr-2 text-blue-600 dark:text-blue-400 -mt-0.5" />
          Articles populaires
        </h2>
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-700 overflow-hidden">
          {popularArticles.map((article, i) => (
            <button
              key={i}
              className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors group"
            >
              <span className="flex items-center gap-3">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-50 dark:bg-blue-950/40 flex items-center justify-center">
                  <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">{i + 1}</span>
                </span>
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300 group-hover:text-blue-900 dark:group-hover:text-blue-400 transition-colors">
                  {article}
                </span>
              </span>
              <ChevronRight className="w-4 h-4 text-slate-300 dark:text-slate-600 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors flex-shrink-0" />
            </button>
          ))}
        </div>
      </div>

      {/* Contact CTA */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-800 dark:to-blue-900 rounded-2xl p-8 sm:p-10 text-center">
        <h3 className="text-xl font-bold text-white mb-2">Vous n&apos;avez pas trouvé votre réponse ?</h3>
        <p className="text-blue-100 mb-6 max-w-lg mx-auto text-sm">
          Notre équipe de support est disponible 24h/24 et 7j/7 pour vous accompagner. Réponse garantie sous 2 heures.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: { page: 'contact-page' } }))}
            className="px-6 py-3 bg-white text-blue-700 font-semibold rounded-xl hover:bg-blue-50 transition-colors text-sm"
          >
            Contacter le support
          </button>
          <button
            onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: { page: 'community' } }))}
            className="px-6 py-3 bg-transparent border border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-colors text-sm"
          >
            Rejoindre la communauté
          </button>
        </div>
      </div>
    </PageShell>
  )
}
