'use client'

import PageShell from '../page-shell'
import {
  Utensils,
  Clock,
  CreditCard,
  MapPin,
  CheckCircle2,
  ChevronDown,
  ArrowRight,
  Smartphone,
  Star,
  Leaf,
} from 'lucide-react'
import { useState } from 'react'

const steps = [
  { step: '01', title: 'Explorez les restaurants', desc: 'Découvrez tous les restaurants, cafés et bars de l\'aéroport : menus, photos, avis clients et temps d\'attente en temps réel.' },
  { step: '02', title: 'Commandez en ligne', desc: 'Composez votre repas, personnalisez votre commande et payez directement depuis l\'application. Menu halal, végétarien et sans gluten disponibles.' },
  { step: '03', title: 'Retrait express', desc: 'Passez récupérer votre commande au comptoir dédié Skip-The-Line. Votre repas est prêt à l\'heure, sans aucune attente.' },
]

const restaurantTypes = [
  { name: 'Fast Food & Snacks', desc: 'Burgers, pizzas, sandwichs et wraps pour les repas rapides.', icon: '🍔', price: 'Dès 5€' },
  { name: 'Restauration du monde', desc: 'Cuisine africaine, asiatique, méditerranéenne et plus encore.', icon: '🍜', price: 'Dès 12€' },
  { name: 'Bars & Lounge', desc: 'Cocktails, vins, bières artisanales et tapas premium.', icon: '🍸', price: 'Dès 8€' },
  { name: 'Pâtisserie & Café', desc: 'Croissants, viennoiseries, dessert et café de spécialité.', icon: '🥐', price: 'Dès 4€' },
]

const features = [
  { icon: Clock, title: 'Temps d\'attente live', desc: 'Consultez le temps d\'attente réel de chaque restaurant avant de commander. Optimisez votre temps avant le vol.' },
  { icon: Leaf, title: 'Filtres alimentaires', desc: 'Filtrez par régime : halal, végétarien, sans gluten, sans porc, végan. Allergènes affichés pour chaque plat.' },
  { icon: Smartphone, title: 'Paiement mobile', desc: 'Apple Pay, Google Pay, carte bancaire et e-wallet. Aucun contact physique, paiement 100% sécurisé.' },
  { icon: Star, title: 'Avis & notes', desc: 'Notes et avis des voyageurs pour chaque restaurant. Recommendations personnalisées selon vos préférences.' },
]

const stats = [
  { value: '80+', label: 'Restaurants partenaires' },
  { value: '15 min', label: 'Temps de préparation' },
  { value: '4.6/5', label: 'Satisfaction clients' },
  { value: '-70%', label: "Temps d'attente" },
]

const faqs = [
  { q: 'Puis-je commander avant de passer le contrôle de sécurité ?', a: 'Oui, vous pouvez parcourir les menus et préparer votre commande depuis chez vous ou en file de sécurité. Cependant, le paiement et la finalisation de la commande ne seront possibles qu\'une fois en zone d\'embarquement. Vous recevrez une notification dès que vous serez éligible pour commander.' },
  { q: 'Comment fonctionne le retrait Skip-The-Line ?', a: 'Après paiement, vous recevez un numéro de commande et un QR code. Rendez-vous au comptoir \"Skip-The-Line\" du restaurant concerné. Votre repas est préparé en priorité et vous est remis sans passer par la caisse. Temps de retrait moyen : 45 secondes.' },
  { q: 'Les options alimentaires spéciales sont-elles disponibles ?', a: 'Absolument. Chaque restaurant affiche les labels : halal certifié, végétarien, végan, sans gluten, sans porc, sans lactose. Les allergènes sont listés pour chaque plat conformément à la réglementation INCO. Vous pouvez filtrer directement dans l\'application selon vos besoins alimentaires.' },
]

export default function PageRestauration() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <PageShell
      title="Restauration"
      subtitle="Découvrez les restaurants de l'aéroport. Commandez en ligne et récupérez votre repas avant l'embarquement."
      badge="Produit"
      badgeColor="bg-amber-600"
    >
      {/* How It Works */}
      <section className="py-16">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-2">
          Comment ça fonctionne
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mb-10 max-w-2xl">
          Commandez votre repas en avance et évitez les files d'attente.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((s) => (
            <div key={s.step} className="relative group">
              <div className="text-5xl font-black text-amber-100 dark:text-amber-900/40 mb-3">{s.step}</div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">{s.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Restaurant Types */}
      <section className="py-16 border-t border-slate-100 dark:border-slate-800">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-2">
          Nos restaurants
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mb-10 max-w-2xl">
          Une variété de cuisines pour tous les goûts et tous les budgets.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {restaurantTypes.map((r) => (
            <div key={r.name} className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">{r.icon}</div>
              <h3 className="font-semibold text-slate-900 dark:text-white mb-1">{r.name}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-3">{r.desc}</p>
              <p className="text-xs font-semibold text-amber-600 dark:text-amber-400">{r.price}</p>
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
          Une expérience restauration fluide et sans stress.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <div key={f.title} className="border border-slate-200 dark:border-slate-700 rounded-2xl p-6 hover:border-amber-300 dark:hover:border-amber-600 transition-colors">
              <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900/50 rounded-xl flex items-center justify-center mb-4">
                <f.icon className="w-6 h-6 text-amber-600 dark:text-amber-400" />
              </div>
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2">{f.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="py-16">
        <div className="bg-amber-900 rounded-3xl p-8 sm:p-12 text-white">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-3xl sm:text-4xl font-extrabold mb-1">{s.value}</div>
                <div className="text-amber-200 text-sm">{s.label}</div>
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
          Augmentez les revenus restauration tout en améliorant l'expérience passager.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            'Augmentation de 40% du chiffre d\'affaires restauration',
            'Réduction de 70% des temps d\'attente aux comptoirs',
            'Commande anticipée avec préparation à l\'heure du vol',
            'Filtres alimentaires : halal, végétarien, sans gluten, sans porc',
            'Intégration avec les systèmes POS et de caisse existants',
            'Données analytics : plats populaires, pics d\'affluence, panier moyen',
          ].map((benefit) => (
            <div key={benefit} className="flex items-start gap-3 p-4 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
              <CheckCircle2 className="w-5 h-5 text-amber-600 dark:text-amber-400 mt-0.5 shrink-0" />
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
          <Utensils className="w-12 h-12 text-amber-600 dark:text-amber-400 mx-auto mb-4" />
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-3">
            Modernisez votre offre restauration
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mb-8">
            Digitalisez vos restaurants et boostez vos revenus. Intégration en 2 semaines.
          </p>
          <button
            onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: { page: 'devenir-partenaire' } }))}
            className="inline-flex items-center gap-2 bg-amber-900 hover:bg-amber-800 text-white font-semibold px-8 py-3 rounded-full transition-colors"
          >
            Devenir partenaire
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </PageShell>
  )
}
