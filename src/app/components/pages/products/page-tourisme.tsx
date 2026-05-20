'use client'

import PageShell from '../page-shell'
import {
  MapPin,
  Camera,
  Ticket,
  Users,
  CheckCircle2,
  ChevronDown,
  ArrowRight,
  Star,
  Globe,
  Sparkles,
} from 'lucide-react'
import { useState } from 'react'

const steps = [
  { step: '01', title: 'Découvrez les activités', desc: 'Consultez les meilleures excursions, visites guidées et attractions locales. Filtrez par durée, prix et avis clients.' },
  { step: '02', title: 'Réservez et personnalisez', desc: 'Choisissez votre activité, la date et le nombre de participants. Options de transport et guide francophone disponibles.' },
  { step: '03', title: 'Profitez de l\'expérience', desc: 'Recevez votre e-billet par QR code. Présentez-le à l\'entrée et vivez une expérience inoubliable avant ou après votre vol.' },
]

const activityTypes = [
  { name: 'Visites guidées', desc: 'City tours, visites de musées, circuits historiques avec guide francophone certifié.', icon: '🏛️', price: 'Dès 15€' },
  { name: 'Safari & nature', desc: 'Safaris photo, parcs nationaux, balades en bateau et excursions nature.', icon: '🦁', price: 'Dès 50€' },
  { name: 'Culture & traditions', desc: 'Ateliers artisanat, cooking classes, cérémonies traditionnelles et homestays.', icon: '🎭', price: 'Dès 20€' },
  { name: 'Aventure & sport', desc: 'Surf, plongée, randonnée, escalade et sports nautiques pour les plus aventuriers.', icon: '🏄', price: 'Dès 30€' },
]

const features = [
  { icon: Sparkles, title: 'Recommandations IA', desc: 'L\'IA analyse vos préférences et la durée de votre escale pour suggérer les activités idéales. Personalisées selon votre profil.' },
  { icon: Globe, title: 'Guides francophones', desc: 'Guides locaux francophones certifiés pour chaque destination. Audioguide disponible en 12 langues pour les visites autonomes.' },
  { icon: Ticket, title: 'E-billet QR code', desc: 'Billet digital envoyé instantanément par email et WhatsApp. Scan à l\'entrée, aucun billet papier nécessaire.' },
  { icon: Star, title: 'Avis vérifiés', desc: 'Notes et avis de voyageurs vérifiés. Photos authentiques et recommandations de la communauté Smartly Assistant.' },
]

const stats = [
  { value: '2 000+', label: 'Activités disponibles' },
  { value: '50+', label: 'Destinations' },
  { value: '4.8/5', label: 'Note moyenne' },
  { value: '12', label: 'Langues' },
]

const faqs = [
  { q: 'Comment fonctionne le système de recommandation IA ?', a: 'Notre algorithme prend en compte : votre durée d\'escale (calquée sur votre vol), vos centres d\'intérêt (déduits de vos réservations précédentes et de votre profil), la météo locale, les avis récents et la disponibilité en temps réel. Il génère une liste personnalisée d\'activités triées par pertinence et compatibilité horaire.' },
  { q: 'Les activités sont-elles adaptées aux escales courtes ?', a: 'Oui. Chaque fiche activité indique la durée totale incluant le transport aller-retour. Vous pouvez filtrer spécifiquement les activités compatibles avec une escale de 3h, 4h, 6h ou plus. Pour les escales très courtes, nous proposons des tours express aéroport et des visites virtuelles.' },
  { q: 'Que se passe-t-il en cas de retard de vol ?', a: 'Si votre vol est retardé et que vous ne pouvez plus participer à l\'activité, nous proposons : un report gratuit à une date ultérieure, un échange contre une activité alternative compatible avec votre nouvel horaire, ou un remboursement intégral sous 48h. Notre IA ajuste automatiquement les suggestions en temps réel.' },
]

export default function PageTourisme() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <PageShell
      title="Tourisme"
      subtitle="Explorez les meilleures activités et excursions locales. Guides personnalisés et billets pour les attractions."
      badge="Produit"
      badgeColor="bg-emerald-600"
    >
      {/* How It Works */}
      <section className="py-16">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-2">
          Comment ça fonctionne
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mb-10 max-w-2xl">
          Transformez votre escale en une expérience inoubliable.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((s) => (
            <div key={s.step} className="relative group">
              <div className="text-5xl font-black text-emerald-100 dark:text-emerald-900/40 mb-3">{s.step}</div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">{s.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Activity Types */}
      <section className="py-16 border-t border-slate-100 dark:border-slate-800">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-2">
          Types d&apos;activités
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mb-10 max-w-2xl">
          Des expériences variées pour tous les goûts et toutes les durées d&apos;escale.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {activityTypes.map((a) => (
            <div key={a.name} className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">{a.icon}</div>
              <h3 className="font-semibold text-slate-900 dark:text-white mb-1">{a.name}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-3">{a.desc}</p>
              <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">{a.price}</p>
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
          Des recommandations intelligentes pour chaque passager.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <div key={f.title} className="border border-slate-200 dark:border-slate-700 rounded-2xl p-6 hover:border-emerald-300 dark:hover:border-emerald-600 transition-colors">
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
          Avantages pour votre aéroport
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mb-10 max-w-2xl">
          Boostez l&apos;économie locale et améliorez l&apos;attractivité de votre destination.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            'Commission sur chaque activité et excursion réservée',
            'Recommandations IA adaptées à la durée d\'escale du passager',
            'Mise en valeur du tissu touristique local et de la destination',
            'Conversion des escales en séjours : augmentation du tourisme local',
            'Annulation et report gratuits en cas de retard de vol',
            'Guides francophones certifiés pour l\'expérience client',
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
          <MapPin className="w-12 h-12 text-emerald-600 dark:text-emerald-400 mx-auto mb-4" />
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-3">
            Valorisez votre destination
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mb-8">
            Transformez chaque escale en opportunité touristique. 2 000+ activités partenaires.
          </p>
          <button
            onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: { page: 'devenir-partenaire' } }))}
            className="inline-flex items-center gap-2 bg-emerald-900 hover:bg-emerald-800 text-white font-semibold px-8 py-3 rounded-full transition-colors"
          >
            Devenir partenaire
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </PageShell>
  )
}
