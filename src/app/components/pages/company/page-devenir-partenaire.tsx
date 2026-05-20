'use client'

import { motion } from 'framer-motion'
import PageShell from '../page-shell'
import {
  Handshake,
  Zap,
  TrendingUp,
  Shield,
  Star,
  Users,
  Globe,
  BarChart3,
  Headphones,
  Puzzle,
  Rocket,
  BadgeDollarSign,
  Award,
  CheckCircle2,
  ArrowRight,
  Building2,
  Plane,
  Mail,
  Phone,
} from 'lucide-react'
import { useState } from 'react'

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
}

const advantages = [
  {
    icon: TrendingUp,
    title: 'Revenus Récurrents',
    description:
      'Générez des revenus récurrents grâce à notre modèle de commissionnement attractif. Chaque client activé vous rapporte un pourcentage sur la durée du contrat.',
    color: 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400',
  },
  {
    icon: Zap,
    title: 'Intégration Rapide',
    description:
      "Notre SDK et nos API permettent une intégration en moins de 2 semaines. Documentation complète, exemples de code et support technique dédié.",
    color: 'bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400',
  },
  {
    icon: BarChart3,
    title: 'Tableau de Bord Partenaire',
    description:
      "Accédez à un tableau de bord en temps réel : commissions, performances, KPIs clients, et rapports détaillés exportables en PDF.",
    color: 'bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400',
  },
  {
    icon: Headphones,
    title: 'Support Dédié 24/7',
    description:
      "Une équipe commerciale et technique dédiée à vos besoins. SLA garanti de 99.9% et temps de réponse inférieur à 2h pour les tickets critiques.",
    color: 'bg-violet-100 dark:bg-violet-900/40 text-violet-600 dark:text-violet-400',
  },
  {
    icon: Puzzle,
    title: 'Solution Multi-Canal',
    description:
      "Smartly Assistant couvre WhatsApp, SMS, Web et Mobile. Offrez à vos clients une expérience omnicanale fluide et cohérente.",
    color: 'bg-rose-100 dark:bg-rose-900/40 text-rose-600 dark:text-rose-400',
  },
  {
    icon: Rocket,
    title: 'Co-Marketing & Visibilité',
    description:
      'Bénéficiez de campagnes marketing conjointes, d\'un listing premium sur notre marketplace et de leads qualifiés générés par nos canaux.',
    color: 'bg-cyan-100 dark:bg-cyan-900/40 text-cyan-600 dark:text-cyan-400',
  },
  {
    icon: BadgeDollarSign,
    title: 'Avantages Financiers',
    description:
      "Tarifs préférentiels, bonus de performance trimestriels et programme d'accélération pour les partenaires qui dépassent leurs objectifs.",
    color: 'bg-lime-100 dark:bg-lime-900/40 text-lime-600 dark:text-lime-400',
  },
  {
    icon: Shield,
    title: 'Sécurité & Conformité',
    description:
      "Certification ISO 27001, conformité RGPD, chiffrement AES-256 et hébergement souverain en Afrique. Vos données sont protégées.",
    color: 'bg-orange-100 dark:bg-orange-900/40 text-orange-600 dark:text-orange-400',
  },
  {
    icon: Award,
    title: 'Certification Officielle',
    description:
      "Devenez un partenaire certifié Smartly Assistant. Badge officiel, matériel marketing exclusif et accès anticipé aux nouvelles fonctionnalités.",
    color: 'bg-fuchsia-100 dark:bg-fuchsia-900/40 text-fuchsia-600 dark:text-fuchsia-400',
  },
]

const partnerTypes = [
  {
    icon: Plane,
    title: 'Compagnies Aériennes',
    description: 'Intégrez Smartly Assistant dans votre parcours voyageur.',
    benefits: ['Réduction des appels au service client', 'Info-bagages en temps réel', 'Gestion des perturbations vols'],
  },
  {
    icon: Building2,
    title: 'Aéroports & Gestionnaires',
    description: 'Améliorez l\'expérience passager dans vos terminaux.',
    benefits: ['Wayfinding intelligent', 'Alertes gate en temps réel', 'Services commerciaux contextualisés'],
  },
  {
    icon: Globe,
    title: 'Agences de Voyage',
    description: 'Offrez un assistant IA à vos voyageurs.',
    benefits: ['Concierge voyage 24/7', 'Notifications automatiques', 'Upsell de services complémentaires'],
  },
  {
    icon: Users,
    title: 'Intégrateurs & Éditeurs',
    description: 'Connectez Smartly Assistant à vos solutions existantes.',
    benefits: ['API REST & SDK natifs', 'Webhooks configurables', 'Sandbox de développement gratuit'],
  },
]

const stats = [
  { value: '50+', label: 'Partenaires Actifs', icon: Handshake },
  { value: '2M+', label: 'Voyageurs Assistés', icon: Users },
  { value: '15+', label: 'Pays Couverts', icon: Globe },
  { value: '98%', label: 'Satisfaction Client', icon: Star },
]

const steps = [
  {
    step: '01',
    title: 'Candidature',
    description: 'Remplissez le formulaire ci-dessous avec les informations de votre structure.',
  },
  {
    step: '02',
    title: 'Évaluation',
    description: 'Notre équipe étudie votre candidature et vous recontacte sous 48h.',
  },
  {
    step: '03',
    title: 'Convention',
    description: 'Signature de l\'accord de partenariat et définition des objectifs.',
  },
  {
    step: '04',
    title: 'Onboarding',
    description: 'Formation, accès au portail partenaire et démarrage de l\'intégration.',
  },
  {
    step: '05',
    title: 'Lancement',
    description: 'Mise en production et suivi des performances avec votre coach dédié.',
  },
]

export default function PageDevenirPartenaire() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    website: '',
    partnerType: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <PageShell
      title="Devenir Partenaire"
      subtitle="Rejoignez l'écosystème Smartly Assistant et développez votre activité avec l'IA conversationnelle."
      badge="Partenariat"
      badgeColor="bg-violet-600"
    >
      {/* Hero Stats */}
      <motion.section
        className="mb-16 bg-gradient-to-r from-violet-900 via-violet-800 to-fuchsia-900 rounded-2xl p-8 sm:p-12"
        {...fadeIn}
      >
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2 text-center">
          Pourquoi devenir partenaire ?
        </h2>
        <p className="text-violet-200 text-center mb-8 max-w-2xl mx-auto">
          Rejoignez un réseau en croissance rapide et tirez parti de la révolution de l&apos;IA en Afrique.
        </p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <stat.icon className="w-8 h-8 text-violet-300 mx-auto mb-3" />
              <p className="text-4xl font-extrabold text-white">{stat.value}</p>
              <p className="text-violet-200 mt-1 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Avantages */}
      <motion.section className="mb-16" {...fadeIn}>
        <div className="flex items-center gap-2 mb-4">
          <Star className="w-5 h-5 text-violet-600" />
          <span className="text-sm font-semibold text-violet-600 uppercase tracking-wider">
            Avantages Exclusifs
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-3">
          Ce que notre programme vous offre
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-2xl">
          Un programme de partenariat conçu pour maximiser votre retour sur investissement et accélérer votre croissance.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {advantages.map((advantage) => (
            <motion.div
              key={advantage.title}
              whileHover={{ y: -4 }}
              className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 hover:shadow-lg hover:border-violet-200 dark:hover:border-violet-800 transition-all group"
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center ${advantage.color} mb-4 group-hover:scale-110 transition-transform`}
              >
                <advantage.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{advantage.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{advantage.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Types de Partenaires */}
      <motion.section className="mb-16" {...fadeIn}>
        <div className="flex items-center gap-2 mb-4">
          <Handshake className="w-5 h-5 text-violet-600" />
          <span className="text-sm font-semibold text-violet-600 uppercase tracking-wider">
            Profil des Partenaires
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-3">
          Quel type de partenaire êtes-vous ?
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-2xl">
          Notre programme s&apos;adresse à plusieurs types d&apos;acteurs du voyage et de la technologie.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {partnerTypes.map((type) => (
            <div
              key={type.title}
              className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 hover:shadow-lg transition-all"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-violet-100 dark:bg-violet-900/40 rounded-xl flex items-center justify-center text-violet-600 dark:text-violet-400">
                  <type.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">{type.title}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{type.description}</p>
                </div>
              </div>
              <ul className="space-y-2">
                {type.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-violet-600 flex-shrink-0" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Process Steps */}
      <motion.section className="mb-16" {...fadeIn}>
        <div className="flex items-center gap-2 mb-4">
          <Rocket className="w-5 h-5 text-violet-600" />
          <span className="text-sm font-semibold text-violet-600 uppercase tracking-wider">
            Processus
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-8">
          Comment rejoindre le programme ?
        </h2>

        <div className="relative">
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-violet-200 dark:bg-violet-800 hidden sm:block" />
          <div className="space-y-6">
            {steps.map((item) => (
              <div key={item.step} className="relative flex items-start gap-6">
                <div className="relative z-10 w-12 h-12 bg-violet-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-sm">{item.step}</span>
                </div>
                <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-5 flex-1">
                  <h3 className="font-bold text-slate-900 dark:text-white mb-1">{item.title}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Contact Form */}
      <motion.section className="mb-16" {...fadeIn}>
        <div className="flex items-center gap-2 mb-4">
          <Mail className="w-5 h-5 text-violet-600" />
          <span className="text-sm font-semibold text-violet-600 uppercase tracking-wider">
            Candidature
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-3">
          Postulez au programme partenaire
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-2xl">
          Remplissez le formulaire ci-dessous et notre équipe vous recontactera sous 48 heures pour discuter de votre projet.
        </p>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-2xl p-8 text-center">
                <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/40 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-emerald-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                  Candidature envoyée !
                </h3>
                <p className="text-slate-500 dark:text-slate-400 mb-6">
                  Merci pour votre intérêt. Notre équipe vous recontactera sous 48 heures pour discuter de votre projet de partenariat.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false)
                    setFormData({
                      firstName: '',
                      lastName: '',
                      email: '',
                      phone: '',
                      company: '',
                      website: '',
                      partnerType: '',
                      message: '',
                    })
                  }}
                  className="inline-flex items-center gap-2 text-sm text-violet-600 hover:text-violet-700 font-medium"
                >
                  <ArrowRight className="w-4 h-4 rotate-180" />
                  Soumettre une autre candidature
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                      Prénom <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                      placeholder="Votre prénom"
                      className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500/30 focus:border-violet-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                      Nom <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                      placeholder="Votre nom"
                      className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500/30 focus:border-violet-500 transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                      Email professionnel <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="vous@entreprise.com"
                      className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500/30 focus:border-violet-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                      Téléphone <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="+221 7X XXX XX XX"
                      className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500/30 focus:border-violet-500 transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                      Entreprise <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      required
                      placeholder="Nom de votre entreprise"
                      className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500/30 focus:border-violet-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                      Site web
                    </label>
                    <input
                      type="url"
                      name="website"
                      value={formData.website}
                      onChange={handleChange}
                      placeholder="https://www.entreprise.com"
                      className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500/30 focus:border-violet-500 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Type de structure <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="partnerType"
                    value={formData.partnerType}
                    onChange={handleChange}
                    required
                    className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500/30 focus:border-violet-500 transition-all"
                  >
                    <option value="">Sélectionnez votre profil</option>
                    <option value="airline">Compagnie aérienne</option>
                    <option value="airport">Aéroport / Gestionnaire</option>
                    <option value="agency">Agence de voyage</option>
                    <option value="integrator">Intégrateur / Éditeur</option>
                    <option value="government">Gouvernement / Institution</option>
                    <option value="other">Autre</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Votre message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Décrivez votre projet de partenariat, vos objectifs et votre zone géographique d'intervention..."
                    className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500/30 focus:border-violet-500 transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto bg-violet-600 text-white px-8 py-3.5 rounded-xl text-sm font-bold hover:bg-violet-700 transition-all shadow-lg shadow-violet-600/20 flex items-center justify-center gap-2"
                >
                  Envoyer ma candidature
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-2 space-y-6">
            {/* Contact Info */}
            <div className="bg-gradient-to-br from-violet-50 to-fuchsia-50 dark:from-violet-900/20 dark:to-fuchsia-900/20 rounded-2xl p-6 border border-violet-200 dark:border-violet-800/50">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
                Besoin d&apos;aide ?
              </h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white dark:bg-slate-800 rounded-lg flex items-center justify-center shadow-sm">
                    <Mail className="w-5 h-5 text-violet-600" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Email</p>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">partenariats@smartlyassistant.pro</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white dark:bg-slate-800 rounded-lg flex items-center justify-center shadow-sm">
                    <Phone className="w-5 h-5 text-violet-600" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Téléphone</p>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">+221 78 48 58 226</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick FAQ */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
                Questions fréquentes
              </h3>
              <div className="space-y-4">
                {[
                  {
                    q: 'Y a-t-il des frais d\'entrée ?',
                    a: 'Non, le programme est gratuit. Vous ne payez que lorsque vous générez des revenus.',
                  },
                  {
                    q: 'Combien de temps dure l\'intégration ?',
                    a: 'En moyenne 2 semaines grâce à nos outils pré-configurés et notre accompagnement.',
                  },
                  {
                    q: 'Quelle commission puis-je espérer ?',
                    a: 'Jusqu\'à 25% de commission récurrente selon le volume de clients activés.',
                  },
                ].map((faq) => (
                  <div key={faq.q}>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white mb-1">{faq.q}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Box */}
            <div className="bg-violet-600 rounded-2xl p-6 text-white">
              <h3 className="text-lg font-bold mb-2">Prêt à démarrer ?</h3>
              <p className="text-violet-100 text-sm leading-relaxed mb-4">
                Contactez-nous directement sur WhatsApp pour un échange rapide avec notre équipe partenariats.
              </p>
              <a
                href="https://wa.me/221784858226?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20programme%20partenaire%20de%20Smartly%20Assistant"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-violet-600 font-semibold px-5 py-2.5 rounded-lg hover:bg-violet-50 transition-colors text-sm"
              >
                WhatsApp
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </motion.section>
    </PageShell>
  )
}
