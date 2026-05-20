'use client'

import PageShell from '../page-shell'
import {
  ScanFace,
  Eye,
  Fingerprint,
  ShieldCheck,
  CheckCircle2,
  ChevronDown,
  ArrowRight,
  Lock,
  Award,
  Scale,
} from 'lucide-react'
import { useState } from 'react'

const steps = [
  { step: '01', title: 'Arrivée au point', desc: 'Le passager s\'approche du portique biométrique. Aucune préparation nécessaire, le système est actif en permanence.' },
  { step: '02', title: 'Capture multi-biometrie', desc: 'En une seule passe, le système capture le visage (3D), l\'iris et les empreintes si nécessaire. Temps : moins de 3 secondes.' },
  { step: '03', title: 'Vérification croisée', desc: 'L\'IA compare les données capturées avec le passeport biométrique et la base de données de l\'aéroport. Matching en temps réel.' },
  { step: '04', title: 'Passage validé', desc: 'Le portique s\'ouvre automatiquement. La trace d\'audit est enregistrée et chiffrée. Aucune action du passager requise.' },
]

const features = [
  { icon: ScanFace, title: 'Reconnaissance faciale 3D', desc: 'Capture en 3D avec détection de profondeur. Fonctionne même avec des variations d\'éclairage, de coiffure ou d\'accessoires.' },
  { icon: Eye, title: 'Scan de l\'iris', desc: 'Technologie NIR (Near-Infrared) pour une identification unique. Précision de 1 erreur sur 1.2 million.' },
  { icon: Fingerprint, title: 'Empreintes digitales', desc: 'Capteurs capacitifs multi-doigts haute résolution. Compatible avec les bases INTERPOL et nationales.' },
  { icon: Lock, title: 'Détection de vivacité', desc: '3 tests anti-spoofing simultanés : texture, mouvement oculaire et analyse thermique. Aucune attaque par photo ou vidéo possible.' },
]

const compliance = [
  { icon: Award, title: 'IATA One ID', desc: 'Conformité complète avec le standard One ID de l\'IATA pour l\'identité numérique du voyageur.' },
  { icon: ShieldCheck, title: 'ICAO Doc 9303', desc: 'Interopérabilité certifiée avec les spécifications de passeports biométriques de l\'OACI.' },
  { icon: Scale, title: 'RGPD / GDPR', desc: 'Traitement des données biométriques conforme au RGPD européen : consentement explicite, droit à l\'effacement, DPO dédié.' },
]

const stats = [
  { value: '0.01%', label: 'Taux de faux positifs' },
  { value: '<3s', label: 'Temps de scan moyen' },
  { value: 'ISO 27001', label: 'Certification sécurité' },
  { value: '99.99%', label: 'Disponibilité système' },
]

const faqs = [
  { q: 'Les données biométriques sont-elles stockées de manière permanente ?', a: 'Non. Les données biométriques sont stockées temporairement pendant la durée du voyage (maximum 72h) puis supprimées automatiquement conformément au RGPD. Les gabarits biométriques sont chiffrés en AES-256 et ne sont jamais partagés avec des tiers. Le passager peut demander la suppression immédiate à tout moment.' },
  { q: 'Le système fonctionne-t-il avec tous les types de peau et de morphologie ?', a: 'Oui. Notre algorithme a été entraîné sur un dataset de 12 millions de visages couvrant toutes les ethnies, âges et conditions. Nous avons un biais démographique inférieur à 0.1%, testé et certifié par le NIST (National Institute of Standards and Technology).' },
  { q: 'Comment l\'installation se déroule-t-elle dans un aéroport existant ?', a: 'L\'installation est modulaire et non intrusive. Les portiques biométriques remplacent les tourniquets existants sans travaux majeurs. Le déploiement complet pour un terminal moyen (10 points de contrôle) prend entre 3 et 5 jours. Notre équipe assure la formation du personnel et l\'accompagnement pendant 3 mois.' },
]

export default function PageBiometrics() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <PageShell
      title="Sécurité Biométrique"
      subtitle="Contrôle d'identité par reconnaissance faciale. Plus rapide, plus sûr, plus fluide."
      badge="Produit"
      badgeColor="bg-violet-600"
    >
      {/* Biometric Journey */}
      <section className="py-16">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-2">
          Le parcours biométrique
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mb-10 max-w-2xl">
          Un flux continu sans friction, de l'entrée à l'embarquement.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s) => (
            <div key={s.step} className="relative group">
              <div className="text-5xl font-black text-violet-100 dark:text-violet-900/40 mb-3">{s.step}</div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">{s.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-16 border-t border-slate-100 dark:border-slate-800">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-2">
          Technologies biométriques
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mb-10 max-w-2xl">
          Multi-biométrie pour une sécurité maximale et un confort sans précédent.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <div key={f.title} className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-violet-100 dark:bg-violet-900/50 rounded-xl flex items-center justify-center mb-4">
                <f.icon className="w-6 h-6 text-violet-600 dark:text-violet-400" />
              </div>
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2">{f.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Compliance */}
      <section className="py-16 border-t border-slate-100 dark:border-slate-800">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-2">
          Conformité & certifications
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mb-10 max-w-2xl">
          Une solution conforme aux standards internationaux les plus stricts.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {compliance.map((c) => (
            <div key={c.title} className="border border-slate-200 dark:border-slate-700 rounded-2xl p-6 hover:border-violet-300 dark:hover:border-violet-600 transition-colors">
              <div className="w-12 h-12 bg-violet-100 dark:bg-violet-900/50 rounded-xl flex items-center justify-center mb-4">
                <c.icon className="w-6 h-6 text-violet-600 dark:text-violet-400" />
              </div>
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2">{c.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{c.desc}</p>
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
          <ShieldCheck className="w-12 h-12 text-violet-600 dark:text-violet-400 mx-auto mb-4" />
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-3">
            Sécurisez votre aéroport avec la biométrie
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mb-8">
            Audit de sécurité gratuit et rapport de conformité personnalisé pour votre infrastructure.
          </p>
          <button
            onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: { page: 'landing' } }))}
            className="inline-flex items-center gap-2 bg-violet-900 hover:bg-violet-800 text-white font-semibold px-8 py-3 rounded-full transition-colors"
          >
            Demander un audit gratuit
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </PageShell>
  )
}
