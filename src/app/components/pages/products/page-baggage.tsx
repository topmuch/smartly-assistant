'use client'

import PageShell from '../page-shell'
import {
  MapPin,
  Bell,
  TrendingDown,
  FileWarning,
  CheckCircle2,
  ChevronDown,
  ArrowRight,
  ShieldCheck,
  Luggage,
} from 'lucide-react'
import { useState } from 'react'

const steps = [
  { step: '01', title: 'Étiquetage RFID', desc: 'Chaque bagage reçoit une étiquette RFID unique à l\'enregistrement. L\'étiquette est scannée automatiquement à chaque point de transfert.' },
  { step: '02', title: 'Suivi en temps réel', desc: 'Des capteurs IoT placés dans les zones de tri, les tapis bagages et les soutes transmettent la position exacte toutes les 30 secondes.' },
  { step: '03', title: 'Notifications push', desc: 'Le passager reçoit des alertes instantanées : bagage chargé, transit, arrivée tapis. En cas de retard, la notification est proactive.' },
  { step: '04', title: 'Résolution automatique', desc: 'En cas de bagage retardé ou égaré, le système lance automatiquement un rapport WorldTracer et oriente le passager vers le service bagages.' },
]

const features = [
  { icon: MapPin, title: 'GPS & RFID Tracking', desc: 'Double technologie de suivi pour une couverture totale : RFID en zone aéroport, GPS pour le transport terrestre.' },
  { icon: Bell, title: 'Notifications push', desc: 'Alertes temps réel sur iOS et Android. Personnalisables : son, vibration, message détaillé avec localisation.' },
  { icon: TrendingDown, title: 'Prédiction de retard', desc: 'IA prédictive qui analyse les données historiques et météo pour anticiper les retards avec 92% de précision.' },
  { icon: FileWarning, title: 'Réclamation automatisée', desc: 'Génération automatique du rapport PIR (Property Irregularity Report) et suivi jusqu\'à la livraison au domicile.' },
]

const stats = [
  { value: '99.7%', label: 'Précision de suivi' },
  { value: '50M+', label: 'Bagages suivis' },
  { value: '12s', label: 'Temps d\'alerte moyen' },
  { value: '73%', label: 'Baisse réclamations' },
]

const faqs = [
  { q: 'Comment fonctionne la technologie RFID pour le suivi des bagages ?', a: 'Chaque bagage est équipé d\'une étiquette RFID contenant un identifiant unique. Des lecteurs RFID installés dans les zones clés de l\'aéroport (tri, tapis, soute, livraison) captent automatiquement le signal à chaque passage. La position est mise à jour en temps réel sur l\'application passager et le tableau de bord opérationnel.' },
  { q: 'Le système est-il compatible avec les standards BHS existants ?', a: 'Absolument. Notre solution s\'intègre nativement avec tous les systèmes BHS (Baggage Handling System) majeurs : Vanderlande, Siemens, Daifuku, BEUMER. L\'installation ne nécessite aucune modification de l\'infrastructure existante.' },
  { q: 'Quelle est la couverture géographique du suivi GPS ?', a: 'Le suivi GPS couvre le transport terrestre entre l\'aéroport et le hub de correspondance. En zone aéroport, c\'est le RFID qui prend le relais pour une précision au mètre près. La bascule entre les deux technologies est transparente pour le passager.' },
]

export default function PageBaggage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <PageShell
      title="Suivi Bagages"
      subtitle="Suivi en temps réel de vos bagages avec notifications instantanées sur votre téléphone."
      badge="Produit"
      badgeColor="bg-emerald-600"
    >
      {/* How It Works */}
      <section className="py-16">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-2">
          Comment fonctionne le suivi
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mb-10 max-w-2xl">
          Un système de bout en bout, de l'enregistrement à la livraison au carrousel.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s) => (
            <div key={s.step} className="relative group">
              <div className="text-5xl font-black text-emerald-100 dark:text-emerald-900/40 mb-3">{s.step}</div>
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
          Une visibilité totale sur chaque bagage, à chaque instant.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <div key={f.title} className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/50 rounded-xl flex items-center justify-center mb-4">
                <f.icon className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
              </div>
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2">{f.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="py-16">
        <div className="bg-emerald-900 rounded-3xl p-8 sm:p-12 text-white">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-3xl sm:text-4xl font-extrabold mb-1">{s.value}</div>
                <div className="text-emerald-200 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 border-t border-slate-100 dark:border-slate-800">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-2">
          Avantages pour votre infrastructure
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mb-10 max-w-2xl">
          Des gains opérationnels mesurables et une expérience passager transformée.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            'Réduction de 73% des réclamations bagages perdues',
            'Intégration WorldTracer et BSM (Baggage Source Message)',
            'Conformité IATA Resolution 753 complète',
            'Dashboard temps réel pour les équipes au sol',
            'Compatible avec tous les BHS du marché',
            'Historique complet de chaque bagage sur 90 jours',
          ].map((benefit) => (
            <div key={benefit} className="flex items-start gap-3 p-4 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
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
          <Luggage className="w-12 h-12 text-emerald-600 dark:text-emerald-400 mx-auto mb-4" />
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-3">
            Éliminez les pertes de bagages
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mb-8">
            Rejoignez les aéroports qui ont réduit leurs réclamations de 73%. Pilote gratuit disponible.
          </p>
          <button
            onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: { page: 'landing' } }))}
            className="inline-flex items-center gap-2 bg-emerald-900 hover:bg-emerald-800 text-white font-semibold px-8 py-3 rounded-full transition-colors"
          >
            Lancer un pilote
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </PageShell>
  )
}
