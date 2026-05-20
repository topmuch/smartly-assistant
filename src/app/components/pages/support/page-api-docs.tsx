'use client'

import {
  Key,
  Globe,
  Zap,
  Code,
  Copy,
  CheckCircle2,
  Terminal,
  Box,
  FileCode,
  Timer,
  ArrowRight,
} from 'lucide-react'
import { useState } from 'react'
import PageShell from '../page-shell'

const endpoints = [
  { method: 'GET', path: '/api/v1/flights', desc: 'Rechercher et lister les vols disponibles', category: 'Flights' },
  { method: 'POST', path: '/api/v1/baggage/tracking', desc: 'Suivi en temps réel des bagages', category: 'Baggage' },
  { method: 'POST', path: '/api/v1/checkin', desc: 'Enregistrement en ligne des passagers', category: 'Check-in' },
  { method: 'POST', path: '/api/v1/payments/charge', desc: 'Initier un paiement sécurisé', category: 'Payments' },
  { method: 'GET', path: '/api/v1/users/:id', desc: 'Récupérer le profil d\'un utilisateur', category: 'Users' },
  { method: 'POST', path: '/api/v1/notifications/send', desc: 'Envoyer une notification push ou SMS', category: 'Notifications' },
  { method: 'GET', path: '/api/v1/analytics/dashboard', desc: 'Statistiques et métriques de performance', category: 'Analytics' },
  { method: 'POST', path: '/api/v1/webhooks/subscribe', desc: 'Configurer un webhook pour les événements', category: 'Webhooks' },
]

const sdks = [
  { name: 'Python', version: 'v3.2.1', icon: '🐍', install: 'pip install smartlyassistant-sdk', color: 'border-yellow-300 dark:border-yellow-700 bg-yellow-50 dark:bg-yellow-950/30' },
  { name: 'Node.js', version: 'v2.8.0', icon: '🟢', install: 'npm install @smartlyassistant/sdk', color: 'border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/30' },
  { name: 'Java', version: 'v1.5.3', icon: '☕', install: 'Maven: com.smartlyassistant:sdk', color: 'border-orange-300 dark:border-orange-700 bg-orange-50 dark:bg-orange-950/30' },
  { name: 'Go', version: 'v1.1.0', icon: '🔵', install: 'go get github.com/smartlyassistant/sdk-go', color: 'border-cyan-300 dark:border-cyan-700 bg-cyan-50 dark:bg-cyan-950/30' },
]

const rateLimits = [
  { tier: 'Gratuit', rpm: '60', burst: '100', features: 'Endpoints publics, Sandbox' },
  { tier: 'Pro', rpm: '300', burst: '500', features: 'Tous endpoints, Support prioritaire' },
  { tier: 'Enterprise', rpm: '1 000+', burst: '2 000+', features: 'Dédicacé, SLA 99.99%, On-premise' },
]

const methodColors: Record<string, string> = {
  GET: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-300',
  POST: 'bg-blue-100 text-blue-700 dark:bg-blue-900/60 dark:text-blue-300',
  PUT: 'bg-amber-100 text-amber-700 dark:bg-amber-900/60 dark:text-amber-300',
  DELETE: 'bg-rose-100 text-rose-700 dark:bg-rose-900/60 dark:text-rose-300',
}

const codeExample = `curl -X GET "https://api.smartlyassistant.com/api/v1/flights" \\
  -H "Authorization: Bearer sk_live_abc123..." \\
  -H "Content-Type: application/json" \\
  -d '{
    "origin": "DSS",
    "destination": "ABJ",
    "date": "2025-03-15",
    "passengers": 1
  }'

// Réponse 200 OK
{
  "status": "success",
  "data": {
    "flights": [
      {
        "id": "FL-2847",
        "airline": "Air Sénégal",
        "flight_number": "HC301",
        "departure": "2025-03-15T08:30:00Z",
        "arrival": "2025-03-15T10:15:00Z",
        "origin": "DSS",
        "destination": "ABJ",
        "price": { "amount": 185000, "currency": "XOF" },
        "seats_available": 42
      }
    ],
    "meta": { "total": 12, "page": 1, "per_page": 10 }
  }
}`

export default function PageApiDocs() {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(codeExample)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <PageShell
      title="Documentation API"
      subtitle="Intégrez Smartly Assistant dans vos systèmes avec notre API REST complète."
      badge="Support"
      badgeColor="bg-emerald-600"
    >
      {/* Getting Started */}
      <section className="mb-14">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
          <Key className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          Prise en main
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-900/60 flex items-center justify-center">
                <Key className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              </div>
              <h3 className="font-semibold text-slate-900 dark:text-white text-sm">Clé API</h3>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Obtenez votre clé API depuis le tableau de bord développeur. Deux modes : <code className="text-xs bg-slate-100 dark:bg-slate-700 px-1.5 py-0.5 rounded">sk_test_...</code> pour les tests et <code className="text-xs bg-slate-100 dark:bg-slate-700 px-1.5 py-0.5 rounded">sk_live_...</code> pour la production.
            </p>
          </div>
          <div className="p-5 rounded-xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/60 flex items-center justify-center">
                <Globe className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="font-semibold text-slate-900 dark:text-white text-sm">URL de base</h3>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Base URL : <code className="text-xs bg-slate-100 dark:bg-slate-700 px-1.5 py-0.5 rounded">https://api.smartlyassistant.com/api/v1</code>. Toutes les requêtes doivent utiliser HTTPS. Le endpoint sandbox est accessible sur <code className="text-xs bg-slate-100 dark:bg-slate-700 px-1.5 py-0.5 rounded">sandbox.smartlyassistant.com</code>.
            </p>
          </div>
          <div className="p-5 rounded-xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-900/60 flex items-center justify-center">
                <Zap className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              </div>
              <h3 className="font-semibold text-slate-900 dark:text-white text-sm">Authentification</h3>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Utilisez le header <code className="text-xs bg-slate-100 dark:bg-slate-700 px-1.5 py-0.5 rounded">Authorization: Bearer sk_live_...</code>. Les tokens expirent après 24h. Utilisez le refresh token pour renouveler automatiquement.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Start Code Example */}
      <section className="mb-14">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
          <Terminal className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          Démarrage rapide
        </h2>
        <div className="relative rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700">
          <div className="flex items-center justify-between bg-slate-800 dark:bg-slate-900 px-4 py-3">
            <div className="flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <span className="text-xs text-slate-400 ml-2">recherche-vols.sh</span>
            </div>
            <button onClick={handleCopy} className="text-xs text-slate-400 hover:text-white transition-colors flex items-center gap-1">
              {copied ? <CheckCircle2 className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copié !' : 'Copier'}
            </button>
          </div>
          <pre className="bg-slate-900 dark:bg-slate-950 p-6 overflow-x-auto text-sm leading-relaxed">
            <code className="text-slate-200">{codeExample}</code>
          </pre>
        </div>
      </section>

      {/* Available Endpoints */}
      <section className="mb-14">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
          <Code className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          Endpoints disponibles
        </h2>
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-800 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80">
                  <th className="text-left px-5 py-3 font-semibold text-slate-600 dark:text-slate-300">Méthode</th>
                  <th className="text-left px-5 py-3 font-semibold text-slate-600 dark:text-slate-300">Endpoint</th>
                  <th className="text-left px-5 py-3 font-semibold text-slate-600 dark:text-slate-300 hidden sm:table-cell">Description</th>
                  <th className="text-left px-5 py-3 font-semibold text-slate-600 dark:text-slate-300 hidden md:table-cell">Catégorie</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 dark:divide-slate-700/50">
                {endpoints.map((ep, i) => (
                  <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                    <td className="px-5 py-3.5">
                      <span className={`inline-block px-2.5 py-1 rounded-md text-xs font-bold ${methodColors[ep.method]}`}>
                        {ep.method}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs text-slate-700 dark:text-slate-300">{ep.path}</td>
                    <td className="px-5 py-3.5 text-slate-500 dark:text-slate-400 hidden sm:table-cell">{ep.desc}</td>
                    <td className="px-5 py-3.5 hidden md:table-cell">
                      <span className="text-xs bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded-full text-slate-600 dark:text-slate-300">
                        {ep.category}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* SDKs */}
      <section className="mb-14">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
          <Box className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          Kits de développement (SDK)
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {sdks.map((sdk) => (
            <div key={sdk.name} className={`p-5 rounded-xl border ${sdk.color} transition-all hover:shadow-md hover:-translate-y-0.5`}>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl">{sdk.icon}</span>
                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-white text-sm">{sdk.name}</h3>
                  <span className="text-xs text-slate-500 dark:text-slate-400">{sdk.version}</span>
                </div>
              </div>
              <code className="block text-xs bg-white/60 dark:bg-slate-900/40 px-3 py-2 rounded-lg font-mono text-slate-700 dark:text-slate-300 mb-3">
                {sdk.install}
              </code>
              <button className="text-xs font-medium text-emerald-700 dark:text-emerald-400 flex items-center gap-1 hover:gap-2 transition-all">
                Voir la doc <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Rate Limits */}
      <section className="mb-14">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
          <Timer className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          Limites de requêtes
        </h2>
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-800 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80">
                <th className="text-left px-5 py-3 font-semibold text-slate-600 dark:text-slate-300">Plan</th>
                <th className="text-left px-5 py-3 font-semibold text-slate-600 dark:text-slate-300">Requêtes/min</th>
                <th className="text-left px-5 py-3 font-semibold text-slate-600 dark:text-slate-300">Burst</th>
                <th className="text-left px-5 py-3 font-semibold text-slate-600 dark:text-slate-300">Fonctionnalités</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-700/50">
              {rateLimits.map((tier, i) => (
                <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                  <td className="px-5 py-3.5 font-semibold text-slate-900 dark:text-white">{tier.tier}</td>
                  <td className="px-5 py-3.5 font-mono text-slate-700 dark:text-slate-300">{tier.rpm}</td>
                  <td className="px-5 py-3.5 font-mono text-slate-700 dark:text-slate-300">{tier.burst}</td>
                  <td className="px-5 py-3.5 text-slate-500 dark:text-slate-400">{tier.features}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* CTA */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 dark:from-emerald-800 dark:to-teal-800 rounded-2xl p-8 sm:p-10 text-center">
        <FileCode className="w-10 h-10 text-emerald-200 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-white mb-2">Prêt à intégrer Smartly Assistant ?</h3>
        <p className="text-emerald-100 mb-6 max-w-lg mx-auto text-sm">
          Commencez avec notre sandbox gratuit. 10 000 requêtes/mois incluses, sans carte bancaire requise.
        </p>
        <button className="px-6 py-3 bg-white text-emerald-700 font-semibold rounded-xl hover:bg-emerald-50 transition-colors text-sm">
          Obtenir une clé API gratuite
        </button>
      </div>
    </PageShell>
  )
}
