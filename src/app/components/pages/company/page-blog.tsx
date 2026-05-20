'use client'

import { motion } from 'framer-motion'
import PageShell from '../page-shell'
import {
  Calendar,
  Clock,
  User,
  ArrowRight,
  Sparkles,
  Handshake,
  Package,
  BarChart3,
} from 'lucide-react'

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
}

const stagger = {
  animate: { transition: { staggerChildren: 0.08 } },
}

type Category = 'Innovation' | 'Partenariat' | 'Produit' | 'Industrie'

interface BlogArticle {
  title: string
  excerpt: string
  author: string
  date: string
  readTime: string
  category: Category
  gradient: string
}

const categoryConfig: Record<Category, { color: string; icon: React.ElementType }> = {
  Innovation: { color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300', icon: Sparkles },
  Partenariat: { color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300', icon: Handshake },
  Produit: { color: 'bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300', icon: Package },
  Industrie: { color: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300', icon: BarChart3 },
}

const articles: BlogArticle[] = [
  {
    title: 'Comment l\'IA Générative Transforme l\'Assistance Voyageurs en 2024',
    excerpt:
      'Découvrez comment Smartly Assistant utilise les derniers modèles de langage pour offrir des réponses instantanées en 12 langues africaines et réduire les temps d\'attente de 60%.',
    author: 'Karim Fofana',
    date: '15 Jan 2024',
    readTime: '8 min',
    category: 'Innovation',
    gradient: 'from-blue-500/10 to-cyan-500/10 dark:from-blue-500/20 dark:to-cyan-500/20',
  },
  {
    title: 'Nouveau Partenariat : Royal Air Maroc Adopte Smartly Assistant',
    excerpt:
      "RAM déploie notre solution d'assistance IA dans ses 15 destinations africaines, marquant une étape clé de notre expansion au Maghreb et en Afrique centrale.",
    author: 'Jean-Marc Bamba',
    date: '8 Jan 2024',
    readTime: '5 min',
    category: 'Partenariat',
    gradient: 'from-emerald-500/10 to-teal-500/10 dark:from-emerald-500/20 dark:to-teal-500/20',
  },
  {
    title: 'Smartly Assistant 2.0 : Nouvelles Fonctionnalités et Roadmap 2024',
    excerpt:
      "Découvrez les nouveautés de la version 2.0 : analyse prédictive des flux passagers, intégration baggage tracking et tableau de bord temps réel pour les gestionnaires.",
    author: 'Sofia Ndiaye',
    date: '28 Déc 2023',
    readTime: '10 min',
    category: 'Produit',
    gradient: 'from-violet-500/10 to-purple-500/10 dark:from-violet-500/20 dark:to-purple-500/20',
  },
  {
    title: 'Le Marché de l\'Aviation Africaine : Croissance Record en 2024',
    excerpt:
      "L'industrie aéroportuaire africaine connaît une croissance de 12% par an. Analyse des tendances, défis et opportunités pour les acteurs du secteur.",
    author: 'Aminata Diallo',
    date: '20 Déc 2023',
    readTime: '7 min',
    category: 'Industrie',
    gradient: 'from-amber-500/10 to-orange-500/10 dark:from-amber-500/20 dark:to-orange-500/20',
  },
  {
    title: 'Cas Client : Comment l\'Aéroport d\'Abidjan a Réduit les Files de 45%',
    excerpt:
      "Témoignage de l'Aéroport Félix-Houphouët-Boigny sur l'impact concret d'Smartly Assistant sur l'expérience passager et l'efficacité opérationnelle au quotidien.",
    author: 'Sofia Ndiaye',
    date: '12 Déc 2023',
    readTime: '6 min',
    category: 'Innovation',
    gradient: 'from-blue-500/10 to-indigo-500/10 dark:from-blue-500/20 dark:to-indigo-500/20',
  },
  {
    title: 'Certification ISO 27001 : Notre Engagement pour la Sécurité des Données',
    excerpt:
      "Smartly Assistant obtient la certification ISO 27001, renforçant notre position de partenaire de confiance pour les données sensibles de l'industrie aéronautique.",
    author: 'Karim Fofana',
    date: '1 Déc 2023',
    readTime: '4 min',
    category: 'Partenariat',
    gradient: 'from-emerald-500/10 to-green-500/10 dark:from-emerald-500/20 dark:to-green-500/20',
  },
]

export default function PageBlog() {
  return (
    <PageShell
      title="Blog"
      subtitle="Actualités, analyses et tendances de l'aviation africaine."
      badge="Entreprise"
      badgeColor="bg-cyan-600"
    >
      {/* Featured Article */}
      <motion.section className="mb-12" {...fadeIn}>
        <div
          className={`rounded-2xl p-8 sm:p-10 bg-gradient-to-br ${articles[0].gradient} border border-slate-200 dark:border-slate-700 relative overflow-hidden`}
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-400/10 dark:bg-blue-400/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full mb-4 ${categoryConfig.Innovation.color}`}>
            <Sparkles className="w-3 h-3" />
            {articles[0].category}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-3 max-w-3xl">
            {articles[0].title}
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mb-4 max-w-3xl leading-relaxed">
            {articles[0].excerpt}
          </p>
          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 dark:text-slate-400 mb-4">
            <span className="flex items-center gap-1">
              <User className="w-3.5 h-3.5" />
              {articles[0].author}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {articles[0].date}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {articles[0].readTime}
            </span>
          </div>
          <button className="inline-flex items-center gap-1 text-sm font-medium text-cyan-600 dark:text-cyan-400 hover:gap-2 transition-all">
            Lire l&apos;article <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </motion.section>

      {/* Articles Grid */}
      <motion.section {...fadeIn}>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Articles récents</h2>
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={stagger}
          initial="initial"
          animate="animate"
        >
          {articles.slice(1).map((article) => {
            const config = categoryConfig[article.category]
            return (
              <motion.article
                key={article.title}
                variants={fadeIn}
                className={`bg-gradient-to-br ${article.gradient} rounded-xl border border-slate-200 dark:border-slate-700 p-6 hover:shadow-lg transition-shadow group cursor-pointer flex flex-col`}
              >
                <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full mb-3 self-start ${config.color}`}>
                  <config.icon className="w-3 h-3" />
                  {article.category}
                </span>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors leading-snug">
                  {article.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-4 flex-1">
                  {article.excerpt}
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-slate-200/60 dark:border-slate-700/60">
                  <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-1">
                      <User className="w-3 h-3" />
                      {article.author}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {article.date}
                    </span>
                  </div>
                  <span className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                    <Clock className="w-3 h-3" />
                    {article.readTime}
                  </span>
                </div>
              </motion.article>
            )
          })}
        </motion.div>
      </motion.section>
    </PageShell>
  )
}
