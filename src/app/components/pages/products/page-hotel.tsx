'use client'

import PageShell from '../page-shell'
import {
  Hotel,
  MapPin,
  Clock,
  ShieldCheck,
  CheckCircle2,
  ChevronDown,
  ArrowRight,
  Star,
  Wifi,
  Car,
} from 'lucide-react'
import { useState } from 'react'

const steps = [
  { step: '01', title: 'Recherche d\'hôtel', desc: 'Entrez vos dates et consultez les hôtels disponibles près de votre aéroport. Filtrez par prix, étoiles, avis et équipements.' },
  { step: '02', title: 'Comparez et réservez', desc: 'Comparez les prix de 10 000+ établissements. Photos HD, avis vérifiés et carte interactive pour choisir le meilleur.' },
  { step: '03', title: 'Confirmation instantanée', desc: 'Réservation confirmée en 30 secondes. E-voucher envoyé par email et WhatsApp. Aucun frais de réservation.' },
]

const hotelTypes = [
  { name: 'Économique', desc: 'Hôtels 1-2 étoiles idéaux pour les courts séjours et escales.', icon: '🏨', price: 'Dès 25€/nuit' },
  { name: 'Standard', desc: 'Hôtels 3 étoiles avec confort moderne et petit-déjeuner inclus.', icon: '🏨', price: 'Dès 55€/nuit' },
  { name: 'Premium', desc: 'Hôtels 4 étoiles avec spa, restaurant et navette aéroport.', icon: '🏩', price: 'Dès 120€/nuit' },
  { name: 'Luxe', desc: 'Hôtels 5 étoiles, suites et palaces pour un séjour exceptionnel.', icon: '🏰', price: 'Dès 250€/nuit' },
]

const features = [
  { icon: MapPin, title: 'Géolocalisation', desc: 'Trouvez les hôtels les plus proches de votre terminal. Tri par distance et temps de trajet avec la navette.' },
  { icon: Car, title: 'Navette aéroport', desc: 'Filtrez les hôtels avec navette gratuite incluse. Horaires et fréquence affichés en temps réel.' },
  { icon: Star, title: 'Avis vérifiés', desc: 'Plus de 2 millions d\'avis de voyageurs vérifiés. Notes détaillées : propreté, service, emplacement, rapport qualité-prix.' },
  { icon: Wifi, title: 'Meilleur prix garanti', desc: 'Si vous trouvez moins cher ailleurs, nous remboursons la différence. Comparaison en temps réel sur 50+ plateformes.' },
]

const stats = [
  { value: '10 000+', label: 'Établissements' },
  { value: '150+', label: 'Pays couverts' },
  { value: '4.5/5', label: 'Note moyenne' },
  { value: '0€', label: 'Frais de réservation' },
]

const faqs = [
  { q: 'Comment fonctionne la garantie meilleur prix ?', a: 'Si vous trouvez un prix inférieur pour le même hôtel, mêmes dates et mêmes conditions, sur une autre plateforme dans les 24h suivant votre réservation, nous remboursons 100% de la différence. Notre algorithme compare en temps réel les prix sur plus de 50 plateformes de voyage.' },
  { q: 'Les hôtels proposent-ils tous une navette aéroport ?', a: 'Non, mais chaque fiche hôtel indique clairement si la navette est incluse, payante ou non disponible. Vous pouvez filtrer spécifiquement les hôtels avec navette gratuite. Pour ceux sans navette, nous proposons une option de transfert Smartly Assistant à prix réduit.' },
  { q: 'Puis-je annuler ma réservation gratuitement ?', a: 'La politique d\'annulation dépend de l\'hôtel et du type de tarif choisi. Beaucoup de nos hôtels proposent un tarif « annulation gratuite » jusqu\'à 24h ou 48h avant l\'arrivée. Le type de tarif et la politique sont clairement affichés avant la réservation.' },
]

export default function PageHotel() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <PageShell
      title="Réservation Hôtel"
      subtitle="Trouvez l'hôtel idéal près de l'aéroport. 10 000+ établissements vérifiés, meilleurs prix garantis."
      badge="Produit"
      badgeColor="bg-indigo-600"
    >
      {/* How It Works */}
      <section className="py-16">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-2">
          Comment ça fonctionne
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mb-10 max-w-2xl">
          Trouvez, comparez et réservez votre hôtel en quelques clics.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((s) => (
            <div key={s.step} className="relative group">
              <div className="text-5xl font-black text-indigo-100 dark:text-indigo-900/40 mb-3">{s.step}</div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">{s.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Hotel Types */}
      <section className="py-16 border-t border-slate-100 dark:border-slate-800">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-2">
          Nos catégories d&apos;hôtels
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mb-10 max-w-2xl">
          Du économique au luxe, un hébergement adapté à chaque budget.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {hotelTypes.map((h) => (
            <div key={h.name} className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">{h.icon}</div>
              <h3 className="font-semibold text-slate-900 dark:text-white mb-1">{h.name}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-3">{h.desc}</p>
              <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">{h.price}</p>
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
          Une recherche d&apos;hôtel intelligente et transparente.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <div key={f.title} className="border border-slate-200 dark:border-slate-700 rounded-2xl p-6 hover:border-indigo-300 dark:hover:border-indigo-600 transition-colors">
              <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/50 rounded-xl flex items-center justify-center mb-4">
                <f.icon className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
              </div>
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2">{f.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="py-16">
        <div className="bg-indigo-900 rounded-3xl p-8 sm:p-12 text-white">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-3xl sm:text-4xl font-extrabold mb-1">{s.value}</div>
                <div className="text-indigo-200 text-sm">{s.label}</div>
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
          Générez des revenus sur l&apos;hébergement et améliorez le service passager.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            'Commission sur chaque réservation effectuée via la plateforme',
            'Meilleur prix garanti : comparaison sur 50+ plateformes en temps réel',
            'Navette aéroport intégrée pour les hôtels partenaires',
            'Recommandation IA basée sur le PNR et les préférences passager',
            'Gestion des nuitées pour les passagers en escale ou vol retardé',
            'Programme de fidélité cross-services intégré',
          ].map((benefit) => (
            <div key={benefit} className="flex items-start gap-3 p-4 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
              <CheckCircle2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400 mt-0.5 shrink-0" />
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
          <Hotel className="w-12 h-12 text-indigo-600 dark:text-indigo-400 mx-auto mb-4" />
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-3">
            Intégrez la réservation hôtelière
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mb-8">
            Commission sur chaque nuitée. 10 000+ hôtels partenaires. Déploiement en 2 semaines.
          </p>
          <button
            onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: { page: 'devenir-partenaire' } }))}
            className="inline-flex items-center gap-2 bg-indigo-900 hover:bg-indigo-800 text-white font-semibold px-8 py-3 rounded-full transition-colors"
          >
            Devenir partenaire
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </PageShell>
  )
}
