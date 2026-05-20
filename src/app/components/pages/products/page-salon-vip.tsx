'use client'

import PageShell from '../page-shell'
import {
  Crown,
  Wifi,
  Utensils,
  ShowerHead,
  CheckCircle2,
  ChevronDown,
  ArrowRight,
  Clock,
  Star,
  CreditCard,
} from 'lucide-react'
import { useState } from 'react'

const steps = [
  { step: '01', title: 'Consultez les salons', desc: 'Découvrez tous les salons VIP disponibles dans votre terminal : photos, équipements, avis et tarifs en temps réel.' },
  { step: '02', title: 'Réservez instantanément', desc: 'Choisissez votre créneau, la durée d\'accès et payez directement. Accès immédiat ou réservation jusqu\'à 72h à l\'avance.' },
  { step: '03', title: 'Profitez du confort', desc: 'Présentez votre QR code à l\'entrée et accédez au salon : buffet, douche, Wi-Fi, espace calme et plus encore.' },
]

const amenities = [
  { icon: Utensils, title: 'Restauration premium', desc: 'Buffet gratuit avec plats chauds, boissons, snacks et pâtisseries. Option barman pour cocktails.' },
  { icon: Wifi, title: 'Wi-Fi Haut Débit', desc: 'Connexion fibre dédiée avec vitesse garantie de 100 Mbps. Prises électriques et USB à chaque place.' },
  { icon: ShowerHead, title: 'Douche & spa', desc: 'Cabines de douche privées avec serviettes et produits de soin. Espace détente avec massages.' },
  { icon: Clock, title: 'Accès flexible', desc: 'Réservation à l\'heure, demi-journée ou journée. Accès immédiat ou jusqu\'à 72h à l\'avance.' },
]

const stats = [
  { value: '30+', label: 'Salons partenaires' },
  { value: '4.7/5', label: 'Note moyenne' },
  { value: '3s', label: 'Réservation' },
  { value: '-60%', label: 'Vs. billet annuel' },
]

const faqs = [
  { q: 'Comment accède-t-on au salon VIP avec Smartly Assistant ?', a: 'Après réservation sur l\'application, vous recevez un QR code de confirmation. Présentez-le à l\'entrée du salon : le code est scanné et vous accédez immédiatement. Aucun billet physique, aucun échange avec le personnel. L\'accès est garanti pendant votre créneau réservé.' },
  { q: 'Les salons sont-ils accessibles en cas de retard de vol ?', a: 'Oui. Si votre vol est retardé, votre créneau est automatiquement prolongé sans frais supplémentaires. Notre système surveille en temps réel le statut de votre vol. Si le retard excède 3 heures, vous pouvez demander un salon alternatif ou un remboursement partiel.' },
  { q: 'Puis-je offrir un accès salon à un autre passager ?', a: 'Absolument. Sélectionnez l\'option \"Offrir\" lors de la réservation : entrez le nom et l\'email du bénéficiaire, ajoutez un message personnalisé et payez. Le bénéficiaire reçoit un QR code nominatif par email et par WhatsApp. Idéal pour les cadeaux d\'affaires ou les surprises de voyage.' },
]

export default function PageSalonVip() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <PageShell
      title="Salon VIP"
      subtitle="Accédez aux salons VIP : détente, restauration premium, Wi-Fi et douche avant votre vol."
      badge="Produit"
      badgeColor="bg-violet-600"
    >
      {/* How It Works */}
      <section className="py-16">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-2">
          Comment ça fonctionne
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mb-10 max-w-2xl">
          Réservez votre accès salon en 3 clics et profitez du confort avant votre vol.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((s) => (
            <div key={s.step} className="relative group">
              <div className="text-5xl font-black text-violet-100 dark:text-violet-900/40 mb-3">{s.step}</div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">{s.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Amenities */}
      <section className="py-16 border-t border-slate-100 dark:border-slate-800">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-2">
          Équipements inclus
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mb-10 max-w-2xl">
          Tout ce dont vous avez besoin pour un moment de détente avant de voler.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {amenities.map((a) => (
            <div key={a.title} className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-violet-100 dark:bg-violet-900/50 rounded-xl flex items-center justify-center mb-4">
                <a.icon className="w-6 h-6 text-violet-600 dark:text-violet-400" />
              </div>
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2">{a.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{a.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="py-16">
        <div className="bg-violet-900 rounded-3xl p-8 sm:p-12 text-white">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-3xl sm:text-4xl font-extrabold mb-1">{s.value}</div>
                <div className="text-violet-200 text-sm">{s.label}</div>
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
          Maximisez la rentabilité de vos salons et améliorez l'expérience premium.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            'Augmentation de 45% du taux de remplissage des salons',
            'Accès à la demande sans abonnement annuel — plus accessible',
            'Commission sur chaque accès vendu via la plateforme',
            'Prolongation automatique en cas de retard de vol',
            'Données d\'utilisation en temps réel pour optimiser les services',
            'Cadeau d\'accès : nouvelle source de revenus B2B',
          ].map((benefit) => (
            <div key={benefit} className="flex items-start gap-3 p-4 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
              <CheckCircle2 className="w-5 h-5 text-violet-600 dark:text-violet-400 mt-0.5 shrink-0" />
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
          <Crown className="w-12 h-12 text-violet-600 dark:text-violet-400 mx-auto mb-4" />
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-3">
            Digitalisez vos salons VIP
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mb-8">
            Taux de remplissage +45%. Accessible à tous sans abonnement. Déploiement en 2 semaines.
          </p>
          <button
            onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: { page: 'devenir-partenaire' } }))}
            className="inline-flex items-center gap-2 bg-violet-900 hover:bg-violet-800 text-white font-semibold px-8 py-3 rounded-full transition-colors"
          >
            Devenir partenaire
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </PageShell>
  )
}
