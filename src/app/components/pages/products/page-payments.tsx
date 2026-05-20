'use client'

import PageShell from '../page-shell'
import {
  Smartphone,
  CreditCard,
  Wallet,
  Bitcoin,
  Globe,
  Zap,
  Receipt,
  BarChart3,
  CheckCircle2,
  ChevronDown,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react'
import { useState } from 'react'

const steps = [
  { step: '01', title: 'Sélection du service', desc: 'Le passager choisit un service (boutique, lounge, parking, upgrade) directement dans l\'application ou via un QR code au comptoir.' },
  { step: '02', title: 'Paiement unifié', desc: 'Une seule interface pour payer : carte, mobile money, wallet ou crypto. Le montant est converti en temps réel si nécessaire.' },
  { step: '03', title: 'Confirmation instantanée', desc: 'Reçu digital envoyé immédiatement. Le paiement est garanti et la settlement s\'effectue en moins de 24h pour le commerçant.' },
]

const methods = [
  { icon: Smartphone, title: 'Mobile Money', desc: 'MTN Mobile Money, Orange Money, M-Pesa et plus de 30 opérateurs africains et asiatiques.' },
  { icon: CreditCard, title: 'Visa / Mastercard', desc: 'Cartes à débit et crédit, y compris les cartes virtuelles prépayées. 3D Secure intégré.' },
  { icon: Wallet, title: 'Apple Pay / Google Pay', desc: 'Paiement sans contact NFC avec les wallets natifs. Tokenisation pour une sécurité maximale.' },
  { icon: Bitcoin, title: 'Crypto-monnaies', desc: 'Bitcoin, Ethereum, USDC et USDT acceptés. Conversion automatique en monnaie locale à la settlement.' },
]

const features = [
  { icon: Globe, title: 'Multi-devises', desc: 'Support de plus de 15 devises avec conversion automatique au taux de change interbancaire. Zéro frais cachés.' },
  { icon: Zap, title: 'Settlement instantané', desc: 'Fonds disponibles en T+0 pour les paiements par carte et T+1 pour mobile money. Cashflow optimisé.' },
  { icon: Receipt, title: 'Reçus intelligents', desc: 'Reçus automatiques envoyés par email et SMS. Factures conformes aux normes fiscales locales disponibles.' },
  { icon: BarChart3, title: 'Suivi des dépenses', desc: 'Dashboard analytique pour les entreprises : ventilation par service, par employé, par devise. Export CSV et API.' },
]

const stats = [
  { value: '15+', label: 'Devises supportées' },
  { value: '$2B+', label: 'Volume traité' },
  { value: '0.1%', label: 'Frais moyen' },
  { value: 'T+0', label: 'Settlement carte' },
]

const faqs = [
  { q: 'Comment fonctionne la conversion multi-devises en temps réel ?', a: 'Nous utilisons des taux de change interbancaires actualisés toutes les 60 secondes via nos partenaires FX agréés. Le passager voit toujours le montant final dans sa devise avant de confirmer. Aucune marge cachée : le taux affiché est le taux appliqué.' },
  { q: 'Les paiements crypto sont-ils conformes à la réglementation ?', a: 'Oui. Nous opérons avec des licences d\'établissement de paiement dans chaque juridiction. Les cryptos sont converties en monnaie fiduciaire dès la transaction, ce qui signifie que les commerçants reçoivent toujours des fonds en devise locale. Conformité AML/KYC complète.' },
  { q: 'Quels rapports analytiques sont disponibles pour les gestionnaires ?', a: 'Notre dashboard fournit des métriques en temps réel : volume par point de vente, méthode de paiement préférée, panier moyen, taux de conversion et plus encore. Les exportations sont disponibles en CSV, Excel et via API REST pour l\'intégration dans vos systèmes BI.' },
]

export default function PagePayments() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <PageShell
      title="Paiements Sans Contact"
      subtitle="Paiements unifiés dans tout l'aéroport avec une seule interface. Mobile money, cartes, crypto."
      badge="Produit"
      badgeColor="bg-amber-600"
    >
      {/* Payment Flow */}
      <section className="py-16">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-2">
          Le parcours de paiement
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mb-10 max-w-2xl">
          3 étapes simples pour un paiement rapide et sécurisé dans tout l'aéroport.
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

      {/* Payment Methods */}
      <section className="py-16 border-t border-slate-100 dark:border-slate-800">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-2">
          Méthodes de paiement
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mb-10 max-w-2xl">
          Une interface unique pour tous les moyens de paiement, partout dans l'aéroport.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {methods.map((m) => (
            <div key={m.title} className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900/50 rounded-xl flex items-center justify-center mb-4">
                <m.icon className="w-6 h-6 text-amber-600 dark:text-amber-400" />
              </div>
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2">{m.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{m.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-16 border-t border-slate-100 dark:border-slate-800">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-2">
          Fonctionnalités pour les gestionnaires
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mb-10 max-w-2xl">
          Outils puissants pour optimiser vos revenus non-aéronautiques.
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
          Avantages économiques
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mb-10 max-w-2xl">
          Maximisez vos revenus non-aéronautiques avec une infrastructure de paiement moderne.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            'Augmentation de 35% du panier moyen dans les boutiques',
            'Réduction de 90% des coûts de traitement par rapport au cash',
            'Conformité PCI-DSS niveau 1 certifiée',
            'API RESTful complète pour l\'intégration POS et e-commerce',
            'Programme de cashback et fidélité intégré',
            'Reconciliation automatique en fin de journée',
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
          <ShieldCheck className="w-12 h-12 text-amber-600 dark:text-amber-400 mx-auto mb-4" />
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-3">
            Unifiez vos paiements aéroportuaires
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mb-8">
            Integration en 1 semaine avec votre infrastructure existante. Première transaction gratuite.
          </p>
          <button
            onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: { page: 'landing' } }))}
            className="inline-flex items-center gap-2 bg-amber-900 hover:bg-amber-800 text-white font-semibold px-8 py-3 rounded-full transition-colors"
          >
            Demander une démonstration
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </PageShell>
  )
}
