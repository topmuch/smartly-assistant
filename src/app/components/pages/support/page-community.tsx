'use client'

import {
  Users,
  Globe,
  MessageSquare,
  Puzzle,
  Lightbulb,
  ThumbsUp,
  Sparkles,
  Bug,
  Calendar,
  Github,
  MessageCircle,
  Mail,
  ArrowRight,
  ExternalLink,
  Video,
  Radio,
  MapPin,
} from 'lucide-react'
import PageShell from '../page-shell'

const stats = [
  { label: 'Membres actifs', value: '3 000+', icon: Users, color: 'text-violet-600 dark:text-violet-400' },
  { label: 'Pays représentés', value: '50+', icon: Globe, color: 'text-blue-600 dark:text-blue-400' },
  { label: 'Discussions', value: '200+', icon: MessageSquare, color: 'text-emerald-600 dark:text-emerald-400' },
]

const topics = [
  { title: 'Intégrations', description: 'Partagez vos intégrations API, connecteurs et solutions tierces.', icon: Puzzle, posts: 87, color: 'bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800', iconColor: 'text-blue-600 dark:text-blue-400' },
  { title: 'Bonnes pratiques', description: 'Conseils d\'experts, patterns d\'architecture et guides de déploiement.', icon: Lightbulb, posts: 124, color: 'bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800', iconColor: 'text-amber-600 dark:text-amber-400' },
  { title: 'Feedback', description: 'Partagez votre expérience Smartly Assistant et suggérez des améliorations.', icon: ThumbsUp, posts: 65, color: 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800', iconColor: 'text-emerald-600 dark:text-emerald-400' },
  { title: 'Demandes de fonctionnalités', description: 'Proposez et votez pour de nouvelles fonctionnalités et améliorations.', icon: Sparkles, posts: 43, color: 'bg-violet-50 dark:bg-violet-950/30 border-violet-200 dark:border-violet-800', iconColor: 'text-violet-600 dark:text-violet-400' },
  { title: 'Rapports de bugs', description: 'Signalez et suivez les problèmes techniques rencontrés.', icon: Bug, posts: 28, color: 'bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800', iconColor: 'text-rose-600 dark:text-rose-400' },
  { title: 'Événements', description: 'Webinaires, meetups, conférences et hackathons à venir.', icon: Calendar, posts: 15, color: 'bg-cyan-50 dark:bg-cyan-950/30 border-cyan-200 dark:border-cyan-800', iconColor: 'text-cyan-600 dark:text-cyan-400' },
]

const resources = [
  {
    title: 'Dépôt GitHub',
    description: 'Code source, exemples, templates et outils open-source.',
    icon: Github,
    link: 'github.com/smartlyassistant',
    color: 'bg-slate-900 dark:bg-slate-800',
    iconColor: 'text-white',
    badge: 'Open Source',
  },
  {
    title: 'Workspace Slack',
    description: 'Discussion en temps réel avec l\'équipe Smartly Assistant et les autres membres.',
    icon: MessageCircle,
    link: 'smartlyassistant.slack.com',
    color: 'bg-purple-600 dark:bg-purple-700',
    iconColor: 'text-white',
    badge: '542 en ligne',
  },
  {
    title: 'Newsletter mensuelle',
    description: 'Actualités, tutoriels, études de cas et annonces produit.',
    icon: Mail,
    link: 'newsletter.smartlyassistant.com',
    color: 'bg-blue-600 dark:bg-blue-700',
    iconColor: 'text-white',
    badge: '12K abonnés',
  },
]

const events = [
  {
    date: '28 Mars 2025',
    title: 'Webinaire : API v3 — Nouveautés et migration',
    format: 'En ligne',
    formatIcon: Video,
    duration: '1h30',
    registered: 234,
  },
  {
    date: '15 Avril 2025',
    title: 'Meetup Dakar : L\'IA dans l\'aviation africaine',
    format: 'Présentiel',
    formatIcon: MapPin,
    duration: '3h',
    registered: 89,
  },
  {
    date: '6 Mai 2025',
    title: 'Hackathon Smartly Assistant 2025 — Défis Baggage & AI',
    format: 'Hybride',
    formatIcon: Radio,
    duration: '48h',
    registered: 156,
  },
]

export default function PageCommunity() {
  return (
    <PageShell
      title="Communauté"
      subtitle="Rejoignez notre communauté de développeurs et professionnels de l'aviation."
      badge="Support"
      badgeColor="bg-violet-600"
    >
      {/* Community Stats */}
      <section className="mb-14">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="p-6 rounded-xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-800 text-center hover:shadow-md transition-all"
            >
              <stat.icon className={`w-8 h-8 ${stat.color} mx-auto mb-3`} />
              <div className="text-3xl font-extrabold text-slate-900 dark:text-white mb-1">{stat.value}</div>
              <p className="text-sm text-slate-500 dark:text-slate-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Discussion Topics */}
      <section className="mb-14">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-violet-600 dark:text-violet-400" />
          Sujets de discussion
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {topics.map((topic) => (
            <div
              key={topic.title}
              className={`p-5 rounded-xl border ${topic.color} hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer group`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-lg bg-white dark:bg-slate-800 flex items-center justify-center">
                  <topic.icon className={`w-5 h-5 ${topic.iconColor}`} />
                </div>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400 bg-white/60 dark:bg-slate-800/60 px-2.5 py-1 rounded-full">
                  {topic.posts} posts
                </span>
              </div>
              <h3 className="font-semibold text-slate-900 dark:text-white text-sm mb-1.5 group-hover:text-violet-700 dark:group-hover:text-violet-300 transition-colors">
                {topic.title}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-3">
                {topic.description}
              </p>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-violet-600 dark:text-violet-400 group-hover:gap-2 transition-all">
                Voir le sujet <ArrowRight className="w-3 h-3" />
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Resources */}
      <section className="mb-14">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-violet-600 dark:text-violet-400" />
          Ressources
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {resources.map((res) => (
            <div key={res.title} className={`rounded-xl ${res.color} p-6 hover:shadow-lg transition-all hover:-translate-y-0.5 group cursor-pointer`}>
              <div className="flex items-center justify-between mb-4">
                <res.icon className={`w-8 h-8 ${res.iconColor}`} />
                <span className="text-xs font-medium bg-white/15 text-white/90 px-2.5 py-1 rounded-full">
                  {res.badge}
                </span>
              </div>
              <h3 className="font-bold text-white text-base mb-2">{res.title}</h3>
              <p className="text-sm text-white/70 mb-4 leading-relaxed">{res.description}</p>
              <div className="flex items-center gap-1 text-xs font-medium text-white/90 group-hover:text-white transition-colors">
                Accéder <ExternalLink className="w-3 h-3" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="mb-14">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-violet-600 dark:text-violet-400" />
          Événements à venir
        </h2>
        <div className="space-y-4">
          {events.map((event, i) => {
            const FormatIcon = event.formatIcon
            return (
              <div
                key={i}
                className="flex flex-col sm:flex-row sm:items-center gap-4 p-5 rounded-xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-800 hover:shadow-md transition-all group"
              >
                <div className="flex items-center gap-3 flex-1">
                  <div className="w-12 h-12 rounded-xl bg-violet-50 dark:bg-violet-950/30 flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-6 h-6 text-violet-600 dark:text-violet-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white text-sm group-hover:text-violet-700 dark:group-hover:text-violet-300 transition-colors">
                      {event.title}
                    </h3>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-xs text-slate-500 dark:text-slate-400">{event.date}</span>
                      <span className="text-xs text-slate-400 dark:text-slate-500">•</span>
                      <span className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                        <FormatIcon className="w-3 h-3" /> {event.format}
                      </span>
                      <span className="text-xs text-slate-400 dark:text-slate-500">•</span>
                      <span className="text-xs text-slate-500 dark:text-slate-400">{event.duration}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 sm:flex-shrink-0">
                  <span className="text-xs text-slate-500 dark:text-slate-400">{event.registered} inscrits</span>
                  <button className="px-4 py-2 bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold rounded-lg transition-colors">
                    S&apos;inscrire
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Join CTA */}
      <div className="bg-gradient-to-r from-violet-600 to-purple-600 dark:from-violet-800 dark:to-purple-900 rounded-2xl p-8 sm:p-10 text-center">
        <Users className="w-10 h-10 text-violet-200 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-white mb-2">Rejoignez la communauté Smartly Assistant</h3>
        <p className="text-violet-100 mb-6 max-w-lg mx-auto text-sm">
          Échangez avec des professionnels de l&apos;aviation et des développeurs passionnés. Partagez vos connaissances et apprenez des autres.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button className="px-6 py-3 bg-white text-violet-700 font-semibold rounded-xl hover:bg-violet-50 transition-colors text-sm">
            Créer mon compte
          </button>
          <button className="px-6 py-3 bg-transparent border border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-colors text-sm flex items-center gap-2">
            <MessageCircle className="w-4 h-4" />
            Rejoindre Slack
          </button>
        </div>
      </div>
    </PageShell>
  )
}
