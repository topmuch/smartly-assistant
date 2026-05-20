'use client'

import { motion } from 'framer-motion'
import PageShell from '../page-shell'
import {
  Laptop,
  BookOpen,
  TrendingUp,
  Heart,
  MapPin,
  Clock,
  Users,
  Sparkles,
  Send,
  ArrowRight,
  Briefcase,
  Wifi,
  GraduationCap,
} from 'lucide-react'

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
}

const stagger = {
  animate: { transition: { staggerChildren: 0.08 } },
}

const perks = [
  {
    icon: Wifi,
    title: 'Remote-First',
    description:
      "Travaillez de n'importe où en Afrique. Notre équipe est répartie dans 10 pays et nous nous réunissons 2 fois par an en personne.",
  },
  {
    icon: GraduationCap,
    title: 'Budget Formation',
    description:
      "Chaque collaborateur dispose d'un budget annuel de 2 000€ pour des formations, conférences et certifications professionnelles.",
  },
  {
    icon: TrendingUp,
    title: 'Participation aux Résultats',
    description:
      "Tous les employés reçoivent des BSPCE dès leur première année. Nous croyons que chacun doit bénéficier de la croissance de l'entreprise.",
  },
  {
    icon: Heart,
    title: 'Impact Réel',
    description:
      "Votre travail impacte directement des millions de passagers à travers l'Afrique. Rejoignez un projet qui a du sens au quotidien.",
  },
]

const positions = [
  {
    title: 'Ingénieur IA Senior',
    department: 'Ingénierie',
    location: 'Dakar, Sénégal · Remote',
    type: 'CDI',
    color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
  },
  {
    title: 'Product Manager B2B',
    department: 'Produit',
    location: 'Abidjan, Côte d\'Ivoire · Hybrid',
    type: 'CDI',
    color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
  },
  {
    title: 'Chef de Projet Aéroportuaire',
    department: 'Opérations',
    location: 'Casablanca, Maroc',
    type: 'CDI',
    color: 'bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300',
  },
  {
    title: 'Développeur Full-Stack',
    department: 'Ingénierie',
    location: 'Remote · Afrique',
    type: 'CDI',
    color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
  },
  {
    title: 'Data Scientist NLP',
    department: 'Data Science',
    location: 'Dakar, Sénégal · Remote',
    type: 'CDI',
    color: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/40 dark:text-cyan-300',
  },
  {
    title: 'Responsable Partenariats Afrique',
    department: 'Ventes & Partenariats',
    location: 'Nairobi, Kenya',
    type: 'CDI',
    color: 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300',
  },
]

const cultureValues = [
  {
    icon: Users,
    title: 'Collaboration Sans Frontières',
    description:
      "Nos équipes cross-fonctionnelles travaillent ensemble au-delà des fuseaux horaires et des frontières. La transparence et la communication ouverte sont nos piliers.",
  },
  {
    icon: Sparkles,
    title: 'Apprentissage Permanent',
    description:
      "Nous encourageons l'expérimentation et le droit à l'erreur. Chaque vendredi, nous organisons des Tech Talks internes où chacun partage ses découvertes.",
  },
  {
    icon: Laptop,
    title: 'Excellence Technique',
    description:
      "Nous maintenons des standards élevés en matière de code, d'architecture et de design. Code reviews systématiques, tests automatisés et CI/CD font partie de notre ADN.",
  },
]

export default function PageCareers() {
  return (
    <PageShell
      title="Carrières"
      subtitle="Rejoignez l'équipe qui révolutionne l'aviation africaine."
      badge="Entreprise"
      badgeColor="bg-emerald-600"
    >
      {/* Why Smartly Assistant */}
      <motion.section className="mb-16" {...fadeIn}>
        <div className="flex items-center gap-2 mb-4">
          <Heart className="w-5 h-5 text-emerald-600" />
          <span className="text-sm font-semibold text-emerald-600 uppercase tracking-wider">
            Pourquoi Smartly Assistant
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-8">
          Plus qu&apos;un emploi, une mission
        </h2>
        <motion.div
          className="grid sm:grid-cols-2 gap-6"
          variants={stagger}
          initial="initial"
          animate="animate"
        >
          {perks.map((perk) => (
            <motion.div
              key={perk.title}
              variants={fadeIn}
              className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700 hover:border-emerald-300 dark:hover:border-emerald-600 transition-colors"
            >
              <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/50 rounded-lg flex items-center justify-center mb-4">
                <perk.icon className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">{perk.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{perk.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      {/* Open Positions */}
      <motion.section className="mb-16" {...fadeIn}>
        <div className="flex items-center gap-2 mb-4">
          <Briefcase className="w-5 h-5 text-emerald-600" />
          <span className="text-sm font-semibold text-emerald-600 uppercase tracking-wider">
            Postes Ouverts
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-8">
          Trouvez votre prochain rôle
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {positions.map((position) => (
            <motion.div
              key={position.title}
              className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 hover:shadow-lg hover:border-emerald-300 dark:hover:border-emerald-600 transition-all group cursor-pointer"
            >
              <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full mb-3 ${position.color}`}>
                {position.department}
              </span>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                {position.title}
              </h3>
              <div className="flex flex-wrap gap-3 text-sm text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {position.location}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {position.type}
                </span>
              </div>
              <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-700">
                <button className="flex items-center gap-1 text-sm font-medium text-emerald-600 dark:text-emerald-400 hover:gap-2 transition-all">
                  Postuler <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Culture */}
      <motion.section className="mb-16" {...fadeIn}>
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-emerald-600" />
          <span className="text-sm font-semibold text-emerald-600 uppercase tracking-wider">
            Notre Culture
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-8">
          Comment nous travaillons
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {cultureValues.map((value) => (
            <div
              key={value.title}
              className="bg-gradient-to-br from-slate-50 to-white dark:from-slate-800 dark:to-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700"
            >
              <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/50 rounded-lg flex items-center justify-center mb-4">
                <value.icon className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">{value.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Apply CTA */}
      <motion.section
        className="bg-gradient-to-r from-emerald-700 to-emerald-600 rounded-2xl p-8 sm:p-12 text-center"
        {...fadeIn}
      >
        <Send className="w-10 h-10 text-emerald-200 mx-auto mb-4" />
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
          Vous ne trouvez pas votre poste ?
        </h2>
        <p className="text-emerald-100 max-w-2xl mx-auto mb-6">
          Nous sommes toujours à la recherche de talents exceptionnels. Envoyez-nous votre candidature
          spontanée et nous vous recontacterons dès qu&apos;un poste correspondant à votre profil
          s&apos;ouvrira.
        </p>
        <a
          href="mailto:carrieres@smartlyassistant.pro"
          className="inline-flex items-center gap-2 bg-white text-emerald-700 font-semibold px-6 py-3 rounded-lg hover:bg-emerald-50 transition-colors"
        >
          <Send className="w-4 h-4" />
          Envoyer ma candidature
        </a>
      </motion.section>
    </PageShell>
  )
}
