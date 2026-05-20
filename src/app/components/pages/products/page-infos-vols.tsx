'use client'

import PageShell from '../page-shell'
import {
  PlaneTakeoff,
  Bell,
  Clock,
  MapPin,
  ShieldCheck,
  CheckCircle2,
  ChevronDown,
  ArrowRight,
  Globe,
  AlertTriangle,
} from 'lucide-react'
import { useState } from 'react'

const steps = [
  { step: '01', title: 'Numéro de vol', desc: 'Le passager entre son numéro de vol ou scanne son billet. L\'IA identifie instantanément la compagnie, la destination et les informations du vol.' },
  { step: '02', title: 'Suivi en temps réel', desc: 'Données en temps réel provenant des systèmes ADS-B, SITA et ACARS. Mise à jour toutes les 30 secondes des portes, horaires et statuts.' },
  { step: '03', title: 'Notifications intelligentes', desc: 'Alertes proactives : changement de porte, retard, annulation, embarquement. Le passager est informé avant même l\'annonce publique.' },
  { step: '04', title: 'Plan B automatique', desc: 'En cas de perturbation, l\'IA propose des alternatives : vols de remplacement, réacheminement, compensation automatique.' },
]

const features = [
  { icon: Clock, title: 'Temps réel 30s', desc: 'Données de vol mises à jour toutes les 30 secondes via les flux ADS-B, SITA et ACARS directement intégrés.' },
  { icon: Bell, title: 'Alertes proactives', desc: 'Notifications push, SMS et WhatsApp pour tout changement : porte, retard, annulation, embarquement imminant.' },
  { icon: Globe, title: '5 000+ aéroports', desc: 'Couverture mondiale de 5 000+ aéroports et 800 compagnies aériennes. Données consolidées en temps réel.' },
  { icon: AlertTriangle, title: 'Plan B intelligent', desc: 'En cas de perturbation, l\'IA génère automatiquement des alternatives de vol avec réacheminement et compensation.' },
]

const stats = [
  { value: '5 000+', label: 'Aéroports couverts' },
  { value: '800+', label: 'Compagnies suivies' },
  { value: '30s', label: 'Délai de mise à jour' },
  { value: '99.5%', label: 'Précision des données' },
]

const faqs = [
  { q: 'Quelles sources de données utilisez-vous pour le suivi des vols ?', a: 'Nous agrégeons les données de multiples sources : flux ADS-B pour le suivi radar en temps réel, SITA pour les données systèmes des compagnies, ACARS pour les communications avion-sol, et les AIP (Aeronautical Information Publications) pour les informations aéroportuaires. Toutes les données sont croisées et vérifiées automatiquement pour garantir une précision de 99.5%.' },
  { q: 'Comment fonctionne le système d\'alerte proactif ?', a: 'Notre IA analyse en continu les données de vol et détecte les anomalies avant qu\'elles ne soient annoncées publiquement. Lorsqu\'un retard, un changement de porte ou une annulation est anticipé, une notification est envoyée au passager via son canal préféré (push, SMS, WhatsApp). Le délai moyen d\'alerte est de 8 minutes avant l\'annonce officielle.' },
  { q: 'Le service fonctionne-t-il pour les vols intérieurs et internationaux ?', a: 'Oui. Notre couverture inclut les vols domestiques et internationaux de plus de 800 compagnies dans 5 000+ aéroports à travers le monde. Les données sont disponibles en 12 langues et les notifications respectent le fuseau horaire local du passager.' },
  { q: 'Comment le Plan B automatique fonctionne-t-il ?', a: 'Lorsqu\'une perturbation est détectée, notre algorithme analyse en temps réel les disponibilités sur les vols alternatifs, les politiques de compensation de la compagnie, et les préférences du passager. En moins de 10 secondes, une proposition complète est générée : vol de remplacement, siège, nouvelle carte d\'embarquement et demande de compensation automatique.' },
]

export default function PageInfosVols() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <PageShell
      title="Infos Vols"
      subtitle="Suivez vos vols en temps réel : départs, arrivées, portes d'embarquement, retards et annulations."
      badge="Produit"
      badgeColor="bg-blue-600"
    >
      {/* How It Works */}
      <section className="py-16">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-2">
          Comment ça fonctionne
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mb-10 max-w-2xl">
          Un suivi intelligent et proactif de votre vol, de l'enregistrement à l'arrivée.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s) => (
            <div key={s.step} className="relative group">
              <div className="text-5xl font-black text-blue-100 dark:text-blue-900/40 mb-3">{s.step}</div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">{s.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-16 border-t border-slate-100 dark:border-slate-800">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-2">
          Fonctionnalités clés
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mb-10 max-w-2xl">
          Une suite complète pour un suivi de vol sans faille.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <div key={f.title} className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/50 rounded-xl flex items-center justify-center mb-4">
                <f.icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2">{f.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="py-16">
        <div className="bg-blue-900 rounded-3xl p-8 sm:p-12 text-white">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-3xl sm:text-4xl font-extrabold mb-1">{s.value}</div>
                <div className="text-blue-200 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 border-t border-slate-100 dark:border-slate-800">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-2">
          Avantages pour votre aéroport
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mb-10 max-w-2xl">
          Réduisez la congestion et améliorez l'expérience passager avec des données en temps réel.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            'Réduction de 45% des appels au service client pour les infos vols',
            'Notification anticipée des perturbations — 8 min avant l\'annonce officielle',
            'Plan B automatique avec réacheminement et compensation',
            'Intégration FIDS pour affichage temps réel dans tout l\'aéroport',
            'Couverture mondiale : 5 000+ aéroports et 800+ compagnies',
            'Multilingue : 12 langues disponibles pour les notifications',
          ].map((benefit) => (
            <div key={benefit} className="flex items-start gap-3 p-4 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
              <CheckCircle2 className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" />
              <span className="text-sm text-slate-700 dark:text-slate-300">{benefit}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 border-t border-slate-100 dark:border-slate-800">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-10">
          Questions fréquentes
        </h2>
        <div className="space-y-3 max-w-3xl">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                <span className="font-medium text-slate-900 dark:text-white pr-4">{faq.q}</span>
                <ChevronDown className={`w-5 h-5 text-slate-400 shrink-0 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
              </button>
              {openFaq === i && (
                <div className="px-5 pb-5 text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 border-t border-slate-100 dark:border-slate-800">
        <div className="text-center max-w-2xl mx-auto">
          <PlaneTakeoff className="w-12 h-12 text-blue-600 dark:text-blue-400 mx-auto mb-4" />
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-3">
            Offrez le suivi de vol à vos passagers
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mb-8">
            Intégration en 1 semaine avec les systèmes existants. Démo gratuite disponible.
          </p>
          <button
            onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: { page: 'devenir-partenaire' } }))}
            className="inline-flex items-center gap-2 bg-blue-900 hover:bg-blue-800 text-white font-semibold px-8 py-3 rounded-full transition-colors"
          >
            Devenir partenaire
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </PageShell>
  )
}
