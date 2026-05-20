'use client'

import PageShell from '../page-shell'
import {
  Car,
  Search,
  MapPin,
  KeyRound,
  ShieldCheck,
  Clock,
  Headphones,
  CheckCircle2,
  ChevronDown,
  ArrowRight,
  Star,
} from 'lucide-react'
import { useState } from 'react'

const steps = [
  { step: '01', title: 'Recherche & réservation', desc: 'Le passager recherche un véhicule depuis l\'application : dates, catégorie, options. Réservation confirmée en 30 secondes.' },
  { step: '02', title: 'Livraison à l\'aéroport', desc: 'Le véhicule est livré au terminal de sortie. Le chauffeur attend avec une pancarte nominative ou le véhicule est stationné au point designé.' },
  { step: '03', title: 'Remise sans contact', desc: 'Déverrouillage du véhicule via l\'application. État des lieux numérique avec photos. Clé physique dans le boîtier intégré.' },
]

const fleetTypes = [
  { name: 'Économique', desc: 'Toyota Yaris, Renault Clio, Peugeot 208. Idéal pour les déplacements urbains.', icon: '🚗', price: 'À partir de 25€/jour' },
  { name: 'Premium', desc: 'Mercedes Classe C, BMW Série 3, Audi A4. Pour les voyages d\'affaires.', icon: '🏎️', price: 'À partir de 65€/jour' },
  { name: 'SUV', desc: 'Toyota RAV4, Volvo XC60, Range Rover Evoque. Familles et terrains variés.', icon: '🚙', price: 'À partir de 45€/jour' },
  { name: 'Utilitaire', desc: 'Renault Trafic, Mercedes Vito, Volkswagen Transporter. Groupes et marchandises.', icon: '🚐', price: 'À partir de 55€/jour' },
]

const features = [
  { icon: MapPin, title: 'Livraison à l\'aéroport', desc: 'Votre véhicule vous attend à la sortie du terminal. Délai moyen de livraison : 15 minutes.' },
  { icon: KeyRound, title: 'Remise sans contact', desc: 'Déverrouillage via Bluetooth. État des lieux digitalisé. Aucune file d\'attente au comptoir.' },
  { icon: ShieldCheck, title: 'Assurance tous risques', desc: 'Couverture complète incluse : collision, vol, assistance 24/7. Franchise optionnelle à 0€.' },
  { icon: Headphones, title: 'Support 24/7', desc: 'Assistance téléphonique, chat et WhatsApp en 8 langues. Intervention sur site en moins de 45 minutes.' },
]

const partners = [
  'Hertz', 'Europcar', 'Sixt', 'Avis', 'Budget', 'Enterprise',
]

const stats = [
  { value: '5 000+', label: 'Véhicules disponibles' },
  { value: '150+', label: 'Points de location' },
  { value: '4.8/5', label: 'Note moyenne' },
  { value: '<15 min', label: 'Temps de livraison' },
]

const faqs = [
  { q: 'Comment fonctionne la remise sans contact du véhicule ?', a: 'Après confirmation de la réservation, vous recevez un code unique et un lien Bluetooth dans l\'application. À votre arrivée, vous localisez le véhicule via GPS intégré, vous authentifiez avec le code, et le véhicule se déverrouille. L\'état des lieux est fait numériquement avec un guide photo : vous prenez 8 photos de l\'extérieur et 4 de l\'intérieur, puis validez. Aucune clé physique n\'est nécessaire.' },
  { q: 'Quels documents sont nécessaires pour louer un véhicule ?', a: 'Permis de conduire valide (international si nécessaire), passeport ou carte d\'identité, et une carte de crédit au nom du conducteur principal. Pour les entreprises, un bon de commande et une attestation d\'assurance peuvent suffire. Le processus de vérification est entièrement digital via l\'application.' },
  { q: 'Quelle est la politique en cas d\'accident ou de panne ?', a: 'En cas d\'accident : appelez le 24/7, prenez des photos via l\'application, déclarez l\'incident en 3 clics. Un véhicule de remplacement est livré en moins de 2 heures. En cas de panne : assistance routière incluse, dépannage sur site en 45 minutes ou remplacement immédiat. L\'assurance tous risques couvre tous les sinistres avec franchise minimale.' },
]

export default function PageCarRental() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <PageShell
      title="Location de Véhicule"
      subtitle="Réservez votre véhicule directement depuis l'application. Livraison à l'aéroport en 15 minutes."
      badge="Produit"
      badgeColor="bg-orange-600"
    >
      {/* How It Works */}
      <section className="py-16">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-2">
          Comment ça fonctionne
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mb-10 max-w-2xl">
          Réservez, atterrissez, roulez. Le tout en 3 étapes simples.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((s) => (
            <div key={s.step} className="relative group">
              <div className="text-5xl font-black text-orange-100 dark:text-orange-900/40 mb-3">{s.step}</div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">{s.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Fleet Types */}
      <section className="py-16 border-t border-slate-100 dark:border-slate-800">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-2">
          Notre flotte
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mb-10 max-w-2xl">
          Du véhicule économique au SUV premium, trouvez le véhicule adapté à chaque besoin.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {fleetTypes.map((f) => (
            <div key={f.name} className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">{f.icon}</div>
              <h3 className="font-semibold text-slate-900 dark:text-white mb-1">{f.name}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-3">{f.desc}</p>
              <p className="text-xs font-semibold text-orange-600 dark:text-orange-400">{f.price}</p>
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
          Une expérience de location conçue pour les voyageurs modernes.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <div key={f.title} className="border border-slate-200 dark:border-slate-700 rounded-2xl p-6 hover:border-orange-300 dark:hover:border-orange-600 transition-colors">
              <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/50 rounded-xl flex items-center justify-center mb-4">
                <f.icon className="w-6 h-6 text-orange-600 dark:text-orange-400" />
              </div>
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2">{f.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Partners */}
      <section className="py-16 border-t border-slate-100 dark:border-slate-800">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-2">
          Nos partenaires de flotte
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mb-10 max-w-2xl">
          Les plus grandes marques de location automobile au service de vos passagers.
        </p>
        <div className="flex flex-wrap gap-4">
          {partners.map((p) => (
            <div key={p} className="px-6 py-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-700 dark:text-slate-300">
              {p}
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="py-16">
        <div className="bg-orange-900 rounded-3xl p-8 sm:p-12 text-white">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-3xl sm:text-4xl font-extrabold mb-1">{s.value}</div>
                <div className="text-orange-200 text-sm">{s.label}</div>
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
          Transformez chaque passager en source de revenus non-aéronautiques.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            'Commission sur chaque réservation effectuée via la plateforme',
            'Réduction de 80% de l\'espace nécessaire au comptoir location',
            'Intégration avec le PNR pour des offres personnalisées',
            'Dashboard de performance avec métriques en temps réel',
            'Support multilingue intégré dans l\'application',
            'Programme de fidélité commun avec les autres services aéroport',
          ].map((benefit) => (
            <div key={benefit} className="flex items-start gap-3 p-4 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
              <CheckCircle2 className="w-5 h-5 text-orange-600 dark:text-orange-400 mt-0.5 shrink-0" />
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
          <Car className="w-12 h-12 text-orange-600 dark:text-orange-400 mx-auto mb-4" />
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-3">
            Intégrez la location auto à votre offre
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mb-8">
            Nouvelle source de revenus sans investissement immobilier. Déploiement en 3 semaines.
          </p>
          <button
            onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: { page: 'landing' } }))}
            className="inline-flex items-center gap-2 bg-orange-900 hover:bg-orange-800 text-white font-semibold px-8 py-3 rounded-full transition-colors"
          >
            Devenir partenaire
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </PageShell>
  )
}
