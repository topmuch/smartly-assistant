'use client'

import PageShell from '../page-shell'
import {
  ShoppingBag,
  Package,
  Truck,
  ShieldCheck,
  CheckCircle2,
  ChevronDown,
  ArrowRight,
  Smartphone,
  CreditCard,
  QrCode,
} from 'lucide-react'
import { useState } from 'react'

const steps = [
  { step: '01', title: 'Parcourez le catalogue', desc: 'Accédez au catalogue complet des boutiques duty-free directement depuis l\'application : parfums, cosmétiques, électronique, montres, spiritueux.' },
  { step: '02', title: 'Commandez en ligne', desc: 'Sélectionnez vos articles, comparez les prix et validez votre commande. Paiement sécurisé mobile ou carte bancaire.' },
  { step: '03', title: 'Retrait à la porte', desc: 'Vos achats vous attendent au point de collecte près de votre porte d\'embarquement. Scan du QR code et c\'est parti.' },
]

const categories = [
  { name: 'Parfums & Cosmétiques', desc: 'Plus de 2 000 références des grandes marques : Chanel, Dior, Lancôme, YSL.', price: 'Jusqu\'à -40%' },
  { name: 'Électronique', desc: 'Smartphones, écouteurs, montres connectées, tablettes. Apple, Samsung, Sony.', price: 'Jusqu\'à -25%' },
  { name: 'Spiritueux & Tabac', desc: 'Whisky, cognac, champagne, cigares. Sélection premium et éditions limitées.', price: 'Jusqu\'à -50%' },
  { name: 'Montres & Bijoux', desc: 'Montres, bracelets, bijoux fantaisie. Tissot, Swarovski, Pandora.', price: 'Jusqu\'à -30%' },
]

const features = [
  { icon: Smartphone, title: 'Catalogue mobile', desc: 'Parcourez 10 000+ articles en HD depuis votre smartphone. Zoom, avis clients et comparaison de prix intégrés.' },
  { icon: QrCode, title: 'Click & Collect porte', desc: 'Retrait en 30 secondes au point de collecte de votre terminal. Simple scan du QR code de commande.' },
  { icon: CreditCard, title: 'Paiement sécurisé', desc: 'Paiement mobile, carte bancaire ou e-wallet. Conformité PCI-DSS et chiffrement 3D Secure.' },
  { icon: Truck, title: 'Livraison à bord', desc: 'Option de livraison directement à votre siège en cabine pour les articles volumineux ou fragiles.' },
]

const stats = [
  { value: '10 000+', label: 'Articles disponibles' },
  { value: '200+', label: 'Marques partenaires' },
  { value: '-40%', label: 'Économie moyenne' },
  { value: '<30s', label: 'Temps de retrait' },
]

const faqs = [
  { q: 'Comment fonctionne le retrait duty-free via Smartly Assistant ?', a: 'Après avoir commandé vos articles sur l\'application, vous recevez un QR code de confirmation. À l\'aéroport, dirigez-vous vers le point de collecte Smartly Assistant situé dans la zone départ internationale, présentez votre QR code, et vos achats vous sont remis en 30 secondes. Pas de file d\'attente, pas de stress.' },
  { q: 'Les prix duty-free sont-ils vraiment moins chers ?', a: 'Oui. En tant que plateforme duty-free officielle, nous appliquons les exonérations de taxes et de droits de douane conformément à la réglementation internationale. En moyenne, nos clients réalisent 40% d\'économies sur les parfums et cosmétiques, 25% sur l\'électronique et jusqu\'à 50% sur les spiritueux.' },
  { q: 'Puis-je commander avant d\'arriver à l\'aéroport ?', a: 'Absolument. Vous pouvez parcourir le catalogue et préparer votre panier jusqu\'à 30 jours avant votre vol. La commande est finalisée et le paiement est effectué une fois que vous avez passé le contrôle de sécurité et êtes en zone internationale. Vous recevez alors votre QR code de retrait.' },
]

export default function PageDutyFree() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <PageShell
      title="Duty Free Shop"
      subtitle="Parcourez et commandez vos articles duty-free. Parfums, cosmétiques, électronique — livraison à la porte d'embarquement."
      badge="Produit"
      badgeColor="bg-pink-600"
    >
      {/* How It Works */}
      <section className="py-16">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-2">
          Comment ça fonctionne
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mb-10 max-w-2xl">
          Achetez duty-free sans stress, du catalogue à la livraison à votre porte.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((s) => (
            <div key={s.step} className="relative group">
              <div className="text-5xl font-black text-pink-100 dark:text-pink-900/40 mb-3">{s.step}</div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">{s.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 border-t border-slate-100 dark:border-slate-800">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-2">
          Nos catégories
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mb-10 max-w-2xl">
          Des milliers d'articles premium aux meilleurs prix duty-free.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((c) => (
            <div key={c.name} className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-1">{c.name}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-3">{c.desc}</p>
              <p className="text-xs font-semibold text-pink-600 dark:text-pink-400">{c.price}</p>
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
          Une expérience d'achat duty-free moderne et sans friction.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <div key={f.title} className="border border-slate-200 dark:border-slate-700 rounded-2xl p-6 hover:border-pink-300 dark:hover:border-pink-600 transition-colors">
              <div className="w-12 h-12 bg-pink-100 dark:bg-pink-900/50 rounded-xl flex items-center justify-center mb-4">
                <f.icon className="w-6 h-6 text-pink-600 dark:text-pink-400" />
              </div>
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2">{f.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="py-16">
        <div className="bg-pink-900 rounded-3xl p-8 sm:p-12 text-white">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-3xl sm:text-4xl font-extrabold mb-1">{s.value}</div>
                <div className="text-pink-200 text-sm">{s.label}</div>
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
          Boostez vos revenus non-aéronautiques avec une expérience d'achat digitale.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            'Commission sur chaque transaction effectuée via la plateforme',
            'Augmentation de 35% du panier moyen grâce aux recommandations IA',
            'Zéro file d\'attente : le passager commande depuis son siège',
            'Catalogue étendu sans contrainte d\'espace physique en boutique',
            'Intégration avec les systèmes POS et d\'inventaire existants',
            'Programme de fidélité cross-services intégré',
          ].map((benefit) => (
            <div key={benefit} className="flex items-start gap-3 p-4 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
              <CheckCircle2 className="w-5 h-5 text-pink-600 dark:text-pink-400 mt-0.5 shrink-0" />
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
          <ShoppingBag className="w-12 h-12 text-pink-600 dark:text-pink-400 mx-auto mb-4" />
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-3">
            Digitalisez votre offre duty-free
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mb-8">
            Revenus non-aéronautiques augmentés de 35%. Déploiement en 3 semaines.
          </p>
          <button
            onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: { page: 'devenir-partenaire' } }))}
            className="inline-flex items-center gap-2 bg-pink-900 hover:bg-pink-800 text-white font-semibold px-8 py-3 rounded-full transition-colors"
          >
            Devenir partenaire
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </PageShell>
  )
}
