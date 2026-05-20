'use client'

import PageShell from '../page-shell'
import {
  ArrowRightLeft,
  MapPin,
  Clock,
  ShieldCheck,
  CheckCircle2,
  ChevronDown,
  ArrowRight,
  Navigation,
  Users,
  CreditCard,
} from 'lucide-react'
import { useState } from 'react'

const steps = [
  { step: '01', title: 'Réservez votre transfert', desc: 'Entrez votre adresse de destination, sélectionnez votre véhicule et validez. Réservation en 30 secondes avec prix fixe garanti.' },
  { step: '02', title: 'Suivi en temps réel', desc: 'Recevez les coordonnées de votre chauffeur 2h avant le vol. Suivez le véhicule en temps réel sur la carte intégrée.' },
  { step: '03', title: 'Trajet serein', desc: 'Votre chauffeur vous attend à la sortie bagages avec une pancarte. Trajet direct sans arrêt, bagages pris en charge.' },
]

const vehicleTypes = [
  { name: 'Berline Standard', desc: 'Véhicule confortable pour 1-3 passagers. Climatisation et Wi-Fi.', icon: '🚗', price: 'Dès 20€' },
  { name: 'Berline Premium', desc: 'Mercedes, BMW ou Audi pour 1-3 passagers. Cuir, eau, journaux.', icon: '🏎️', price: 'Dès 45€' },
  { name: 'Van 8 places', desc: 'Véhicule spacieux pour groupes et familles. Jusqu\'à 8 passagers + bagages.', icon: '🚐', price: 'Dès 55€' },
  { name: 'Bus VIP', desc: 'Mini-bus premium pour groupes de 10-20 personnes.', icon: '🚌', price: 'Sur devis' },
]

const features = [
  { icon: MapPin, title: 'Prix fixe garanti', desc: 'Pas de surprise : le prix est fixé à la réservation et ne change jamais, même en cas de trafic ou de retard de vol.' },
  { icon: Navigation, title: 'Suivi GPS live', desc: 'Suivez votre chauffeur en temps réel sur la carte. Notification d\'approche et partage de position avec vos proches.' },
  { icon: ShieldCheck, title: 'Chauffeurs vérifiés', desc: 'Tous nos chauffeurs sont vérifiés : casier judiciaire, permis professionnel, formation sécurité et évaluation continue.' },
  { icon: Clock, title: 'Adaptation aux retards', desc: 'Votre vol est retardé ? Pas de souci. Le chauffeur est notifié automatiquement et ajuste son heure d\'arrivée.' },
]

const stats = [
  { value: '150+', label: 'Villes desservies' },
  { value: '5 000+', label: 'Chauffeurs vérifiés' },
  { value: '4.9/5', label: 'Note moyenne' },
  { value: '<15 min', label: 'Temps d\'attente' },
]

const faqs = [
  { q: 'Que se passe-t-il si mon vol est retardé ou annulé ?', a: 'Nous surveillons en temps réel le statut de votre vol via les systèmes ADS-B et SITA. En cas de retard, votre chauffeur est automatiquement notifié et ajuste son heure d\'arrivée. En cas d\'annulation, un remboursement intégral est effectué sous 24h sur votre moyen de paiement initial.' },
  { q: 'Comment le chauffeur me retrouve-t-il à l\'aéroport ?', a: 'Votre chauffeur vous attend à la sortie des livraisons bagages avec une pancarte nominative affichant votre nom et prénom. Vous recevez 2h avant l\'atterrissage : photo du chauffeur, immatriculation du véhicule, numéro de téléphone direct et position GPS en temps réel.' },
  { q: 'Les véhicules sont-ils équipés pour les passagers à mobilité réduite ?', a: 'Oui. Nous proposons des véhicules accessibles avec rampe d\'accès et attachements pour fauteuils roulants. Lors de la réservation, sélectionnez l\'option PMR et précisez vos besoins. Aucun supplément n\'est facturé pour ce service.' },
]

export default function PageTransfert() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <PageShell
      title="Transfert Aéroport"
      subtitle="Réservez votre transfert privé ou partagé. Chauffeurs vérifiés, prix fixes, suivi GPS en temps réel."
      badge="Produit"
      badgeColor="bg-teal-600"
    >
      {/* How It Works */}
      <section className="py-16">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-2">
          Comment ça fonctionne
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mb-10 max-w-2xl">
          Réservez, atterrissez, roulez. Votre chauffeur vous attend.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((s) => (
            <div key={s.step} className="relative group">
              <div className="text-5xl font-black text-teal-100 dark:text-teal-900/40 mb-3">{s.step}</div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">{s.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Vehicle Types */}
      <section className="py-16 border-t border-slate-100 dark:border-slate-800">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-2">
          Nos véhicules
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mb-10 max-w-2xl">
          Du standard au VIP, choisissez le véhicule adapté à vos besoins.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {vehicleTypes.map((v) => (
            <div key={v.name} className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">{v.icon}</div>
              <h3 className="font-semibold text-slate-900 dark:text-white mb-1">{v.name}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-3">{v.desc}</p>
              <p className="text-xs font-semibold text-teal-600 dark:text-teal-400">{v.price}</p>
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
          Un service de transfert fiable et transparent.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <div key={f.title} className="border border-slate-200 dark:border-slate-700 rounded-2xl p-6 hover:border-teal-300 dark:hover:border-teal-600 transition-colors">
              <div className="w-12 h-12 bg-teal-100 dark:bg-teal-900/50 rounded-xl flex items-center justify-center mb-4">
                <f.icon className="w-6 h-6 text-teal-600 dark:text-teal-400" />
              </div>
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2">{f.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="py-16">
        <div className="bg-teal-900 rounded-3xl p-8 sm:p-12 text-white">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-3xl sm:text-4xl font-extrabold mb-1">{s.value}</div>
                <div className="text-teal-200 text-sm">{s.label}</div>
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
          Fluidifiez les flux de sortie et offrez un service premium aux passagers.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            'Commission sur chaque transfert réservé via la plateforme',
            'Réduction de 50% du temps de sortie des passagers terminaux',
            'Flux de taxis et VTC régulé et organisé',
            'Suivi GPS pour la sécurité et la satisfaction client',
            'Adaptation automatique aux retards et perturbations de vol',
            'Accessibilité PMR : véhicules adaptés disponibles',
          ].map((benefit) => (
            <div key={benefit} className="flex items-start gap-3 p-4 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
              <CheckCircle2 className="w-5 h-5 text-teal-600 dark:text-teal-400 mt-0.5 shrink-0" />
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
          <ArrowRightLeft className="w-12 h-12 text-teal-600 dark:text-teal-400 mx-auto mb-4" />
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-3">
            Intégrez le transfert à votre plateforme
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mb-8">
            Nouvelle source de revenus avec commission sur chaque course. Déploiement en 2 semaines.
          </p>
          <button
            onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: { page: 'devenir-partenaire' } }))}
            className="inline-flex items-center gap-2 bg-teal-900 hover:bg-teal-800 text-white font-semibold px-8 py-3 rounded-full transition-colors"
          >
            Devenir partenaire
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </PageShell>
  )
}
