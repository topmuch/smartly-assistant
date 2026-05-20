'use client'

import PageShell from '../page-shell'
import {
  ScanFace,
  Globe,
  MonitorSmartphone,
  Timer,
  ShieldCheck,
  CheckCircle2,
  ChevronDown,
  ArrowRight,
} from 'lucide-react'
import { useState } from 'react'

const steps = [
  { step: '01', title: 'Numéro de vol', desc: 'Le passager scanne son billet ou entre son numéro de vol. Le système récupère instantanément toutes les données PNR.' },
  { step: '02', title: 'Vérification IA', desc: "L'algorithme de reconnaissance faciale compare le visage en temps réel avec la photo du passeport en moins de 3 secondes." },
  { step: '03', title: 'Attribution automatique', desc: 'Le siège est assigné selon les préférences du passager et la disponibilité. Bagages enregistrés automatiquement.' },
  { step: '04', title: 'Boarding pass', desc: 'Carte d\'embarquement digitale envoyée sur le mobile. Aucune file d\'attente, aucun document papier nécessaire.' },
]

const features = [
  { icon: ScanFace, title: 'Reconnaissance faciale', desc: 'Matching biométrique en temps réel avec le passeport biométrique. Précision de 99.7%.' },
  { icon: Globe, title: 'Choix de siège auto', desc: 'Algorithme de placement optimisé selon les préférences passager, la disponibilité et le poids de l\'appareil.' },
  { icon: MonitorSmartphone, title: 'Dépôt bagages', desc: 'Étiquetage et pesée automatisés. L\'IA classe les bagages selon la destination et la priorité.' },
  { icon: Timer, title: 'Boarding pass mobile', desc: 'Carte d\'embarquement instantanée sur iOS, Android et Apple Watch. Mise à jour en temps réel des portes.' },
]

const stats = [
  { value: '2M+', label: 'Check-ins effectués' },
  { value: '98%', label: 'Taux de réussite' },
  { value: '<2 min', label: 'Temps moyen' },
  { value: '60%', label: 'Réduction des files' },
]

const faqs = [
  { q: 'Comment fonctionne la reconnaissance faciale lors du check-in ?', a: 'Notre système capture une image du visage du passager et la compare en temps réel avec la photo stockée dans la puce biométrique du passeport. Le matching s\'effectue en moins de 3 secondes avec une précision de 99.7%. Aucune image n\'est stockée après la validation.' },
  { q: 'Le système fonctionne-t-il avec tous les types de passeports ?', a: 'Oui. Notre solution est compatible avec les passeports biométriques ICAO 9303 de plus de 180 pays. Pour les passeports non-biométriques, un mode de fallback avec scan document est disponible.' },
  { q: 'Quel est le retour sur investissement pour un aéroport ?', a: 'En moyenne, nos clients observent une réduction de 60% des temps d\'attente au check-in, une baisse de 40% du personnel nécessaire au comptoir et une augmentation de 25% de la satisfaction passager NPS.' },
]

export default function PageCheckin() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <PageShell
      title="Enregistrement IA"
      subtitle="Check-in automatique par intelligence artificielle. Terminez l'enregistrement en moins de 2 minutes."
      badge="Produit"
      badgeColor="bg-blue-600"
    >
      {/* How It Works */}
      <section className="py-16">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-2">
          Comment ça fonctionne
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mb-10 max-w-2xl">
          Un processus en 4 étapes conçu pour éliminer les files d'attente et offrir une expérience fluide.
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
          Une suite complète pour automatiser chaque étape du check-in.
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
          Des résultats mesurables dès le premier mois de déploiement.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            'Réduction de 60% des temps d\'attente au comptoir',
            'Baisse de 40% des coûts de personnel au check-in',
            'Augmentation de 25 points du score NPS passager',
            'Intégration CUPPS/DCS avec tous les PSS majeurs',
            'Déploiement en 2 semaines sans interruption de service',
            'Support multilingue : 12 langues en temps réel',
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
          <ShieldCheck className="w-12 h-12 text-blue-600 dark:text-blue-400 mx-auto mb-4" />
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-3">
            Prêt à moderniser votre check-in ?
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mb-8">
            Nos experts vous accompagnent du diagnostic à la mise en production. Démo gratuite disponible.
          </p>
          <button
            onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: { page: 'landing' } }))}
            className="inline-flex items-center gap-2 bg-blue-900 hover:bg-blue-800 text-white font-semibold px-8 py-3 rounded-full transition-colors"
          >
            Demander une démo
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </PageShell>
  )
}
