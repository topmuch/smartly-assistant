'use client'

import {
  CheckCircle2,
  Server,
  ScanLine,
  Luggage,
  CreditCard,
  Smartphone,
  Bell,
  Brain,
  LayoutDashboard,
  Clock,
  AlertTriangle,
  CheckCircle,
  AlertCircle,
  BellRing,
  Mail,
  Activity,
  TrendingUp,
} from 'lucide-react'
import { useState } from 'react'
import PageShell from '../page-shell'

const services = [
  { name: 'API Core', icon: Server, uptime: '99.98%', latency: '45ms', status: 'operational' },
  { name: 'Check-in Service', icon: ScanLine, uptime: '99.95%', latency: '62ms', status: 'operational' },
  { name: 'Baggage Tracking', icon: Luggage, uptime: '99.97%', latency: '38ms', status: 'operational' },
  { name: 'Payment Gateway', icon: CreditCard, uptime: '99.99%', latency: '55ms', status: 'operational' },
  { name: 'Mobile App', icon: Smartphone, uptime: '99.90%', latency: '120ms', status: 'operational' },
  { name: 'Notification Service', icon: Bell, uptime: '99.96%', latency: '28ms', status: 'operational' },
  { name: 'AI Engine', icon: Brain, uptime: '99.85%', latency: '230ms', status: 'operational' },
  { name: 'Admin Dashboard', icon: LayoutDashboard, uptime: '99.92%', latency: '75ms', status: 'operational' },
]

const incidents = [
  {
    date: '12 Février 2025',
    title: 'Latence élevée sur le Check-in Service',
    description: 'Temps de réponse dégradé (>500ms) pendant 45 minutes lors d\'un pic de trafic sur les vols AfCFTA.',
    resolution: '2h 15min',
    severity: 'partial',
    resolved: true,
  },
  {
    date: '28 Janvier 2025',
    title: 'Interruption du Payment Gateway',
    description: 'Panne du processeur de paiement partenaire ayant causé des échecs de transaction pendant 1h30.',
    resolution: '1h 30min',
    severity: 'major',
    resolved: true,
  },
  {
    date: '15 Janvier 2025',
    title: 'Dégradation des notifications push',
    description: 'Délai d\'acheminement des notifications push iOS augmenté à 8-12 minutes au lieu de <30 secondes.',
    resolution: '3h 45min',
    severity: 'minor',
    resolved: true,
  },
]

const severityConfig: Record<string, { color: string; bg: string; icon: React.ComponentType<{ className?: string }> }> = {
  major: { color: 'text-rose-600 dark:text-rose-400', bg: 'bg-rose-50 dark:bg-rose-950/30', icon: AlertCircle },
  partial: { color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-50 dark:bg-amber-950/30', icon: AlertTriangle },
  minor: { color: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-50 dark:bg-blue-950/30', icon: Bell },
}

export default function PageStatus() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail('')
    }
  }

  return (
    <PageShell
      title="Statut des services"
      subtitle="Surveillance en temps réel de la plateforme Smartly Assistant."
      badge="Support"
      badgeColor="bg-amber-600"
    >
      {/* Overall Status Banner */}
      <div className="bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 rounded-2xl p-6 sm:p-8 mb-10 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="w-14 h-14 rounded-xl bg-emerald-100 dark:bg-emerald-900/60 flex items-center justify-center flex-shrink-0">
          <CheckCircle2 className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
        </div>
        <div className="flex-1">
          <h2 className="text-lg font-bold text-emerald-900 dark:text-emerald-300 mb-1">
            Tous les systèmes opérationnels
          </h2>
          <p className="text-sm text-emerald-700 dark:text-emerald-400">
            Dernière vérification : il y a 2 minutes. Aucune interruption en cours.
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/40 px-4 py-2 rounded-lg">
          <Activity className="w-4 h-4" />
          <span className="font-medium">Uptime 30j : 99.96%</span>
        </div>
      </div>

      {/* Services Status Grid */}
      <section className="mb-14">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
          <Server className="w-5 h-5 text-amber-600 dark:text-amber-400" />
          Services surveillés
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((svc) => (
            <div
              key={svc.name}
              className="p-5 rounded-xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-800 hover:shadow-md transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-lg bg-slate-50 dark:bg-slate-700 flex items-center justify-center">
                  <svc.icon className="w-5 h-5 text-slate-600 dark:text-slate-300" />
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">OK</span>
                </div>
              </div>
              <h3 className="font-semibold text-slate-900 dark:text-white text-sm mb-3">{svc.name}</h3>
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
                  <TrendingUp className="w-3.5 h-3.5" />
                  {svc.uptime}
                </div>
                <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
                  <Clock className="w-3.5 h-3.5" />
                  {svc.latency}
                </div>
              </div>
              {/* Uptime bar */}
              <div className="mt-3 h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-500 rounded-full"
                  style={{ width: svc.uptime }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Incident History */}
      <section className="mb-14">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400" />
          Historique des incidents
        </h2>
        <div className="space-y-4">
          {incidents.map((inc, i) => {
            const severity = severityConfig[inc.severity]
            const SevIcon = severity.icon
            return (
              <div
                key={i}
                className={`p-5 rounded-xl border ${severity.bg} border-slate-100 dark:border-slate-800 hover:shadow-sm transition-all`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <SevIcon className={`w-5 h-5 ${severity.color}`} />
                    <h3 className="font-semibold text-slate-900 dark:text-white text-sm">{inc.title}</h3>
                  </div>
                  <div className="flex items-center gap-3">
                    {inc.resolved && (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                        <CheckCircle className="w-3.5 h-3.5" /> Résolu
                      </span>
                    )}
                    <span className="text-xs text-slate-400 dark:text-slate-500">{inc.date}</span>
                  </div>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">{inc.description}</p>
                <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                  <Clock className="w-3.5 h-3.5" />
                  Temps de résolution : <span className="font-medium text-slate-700 dark:text-slate-300">{inc.resolution}</span>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Subscribe to Alerts */}
      <section className="mb-14">
        <div className="bg-gradient-to-r from-slate-800 to-slate-900 dark:from-slate-800 dark:to-slate-950 rounded-2xl p-8 sm:p-10">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <BellRing className="w-5 h-5 text-amber-400" />
                <h2 className="text-xl font-bold text-white">S&apos;abonner aux alertes</h2>
              </div>
              <p className="text-sm text-slate-400 mb-1">
                Recevez des notifications en temps réel par email et SMS en cas d&apos;interruption de service.
              </p>
              <div className="flex items-center gap-4 text-xs text-slate-500">
                <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5" /> Email</span>
                <span className="flex items-center gap-1"><Bell className="w-3.5 h-3.5" /> SMS</span>
                <span className="flex items-center gap-1"><Smartphone className="w-3.5 h-3.5" /> Push</span>
              </div>
            </div>
            <div className="w-full md:w-auto">
              {subscribed ? (
                <div className="flex items-center gap-2 bg-emerald-900/40 border border-emerald-700 rounded-xl px-5 py-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <span className="text-sm font-medium text-emerald-300">Abonné avec succès !</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    type="email"
                    placeholder="votre@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="px-4 py-3 bg-slate-700 border border-slate-600 rounded-xl text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500 w-full md:w-64"
                  />
                  <button
                    type="submit"
                    className="px-5 py-3 bg-amber-600 hover:bg-amber-500 text-white font-semibold rounded-xl transition-colors text-sm flex-shrink-0"
                  >
                    S&apos;abonner
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Status Page Info */}
      <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-6 text-center">
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Cette page est mise à jour automatiquement toutes les <span className="font-medium text-slate-700 dark:text-slate-300">60 secondes</span>.
          Données collectées depuis <span className="font-medium text-slate-700 dark:text-slate-300">8 emplacements</span> à travers l&apos;Afrique et l&apos;Europe.
        </p>
      </div>
    </PageShell>
  )
}
