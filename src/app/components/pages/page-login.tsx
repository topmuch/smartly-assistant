'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Plane,
  Shield,
  Zap,
  Bot,
  MessageCircle,
  Globe,
  TrendingUp,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  CheckCircle2,
  Clock,
  BarChart3,
  Headphones,
} from 'lucide-react'

const advantages = [
  { icon: Bot, text: 'Assistant IA multilingue 24/7' },
  { icon: MessageCircle, text: 'Intégration WhatsApp native' },
  { icon: Clock, text: 'Réponse en moins de 2 secondes' },
  { icon: Globe, text: 'Disponible en 12 langues' },
  { icon: BarChart3, text: 'Tableau de bord en temps réel' },
  { icon: Shield, text: 'Conformité RGPD certifiée' },
  { icon: TrendingUp, text: 'Réduction de 60% des coûts' },
  { icon: Headphones, text: 'Support dédié premium' },
]

export default function PageLogin() {
  const [activeTab, setActiveTab] = useState<'partner' | 'superadmin'>('partner')
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const goHome = () => {
    window.scrollTo({ top: 0 })
    window.dispatchEvent(new CustomEvent('navigate', { detail: { page: 'landing' } }))
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen flex"
    >
      {/* LEFT SIDE — Login Form */}
      <div className="w-full lg:w-1/2 flex flex-col">
        {/* Top Bar */}
        <div className="flex items-center justify-between px-6 sm:px-10 py-5">
          <button onClick={goHome} className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-blue-900 rounded-xl flex items-center justify-center">
              <Plane className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold text-blue-900 dark:text-white tracking-tight">
              Smartly<span className="text-blue-600 dark:text-blue-400"> Assistant</span>
            </span>
          </button>
        </div>

        {/* Form Content */}
        <div className="flex-1 flex items-center justify-center px-6 sm:px-10 pb-10">
          <div className="w-full max-w-md">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-2">
                Connexion
              </h1>
              <p className="text-slate-500 dark:text-slate-400 mb-8">
                Accédez à votre espace de gestion Smartly Assistant.
              </p>
            </motion.div>

            {/* Tabs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex bg-slate-100 dark:bg-slate-800 rounded-xl p-1 mb-8"
            >
              {(['partner', 'superadmin'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 py-3 rounded-lg text-sm font-semibold transition-all ${
                    activeTab === tab
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'
                  }`}
                >
                  {tab === 'partner' ? 'Partenaire' : 'Super Admin'}
                </button>
              ))}
            </motion.div>

            {/* Form */}
            <AnimatePresence mode="wait">
              <motion.form
                key={activeTab}
                initial={{ opacity: 0, x: activeTab === 'partner' ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: activeTab === 'partner' ? 20 : -20 }}
                transition={{ duration: 0.25 }}
                onSubmit={handleSubmit}
                className="space-y-5"
              >
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder={
                      activeTab === 'partner'
                        ? 'vous@entreprise.com'
                        : 'admin@smartlyassistant.pro'
                    }
                    className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3.5 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Mot de passe
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                      placeholder="Votre mot de passe"
                      className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3.5 pr-12 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500/30"
                    />
                    <span className="text-sm text-slate-600 dark:text-slate-400">Se souvenir de moi</span>
                  </label>
                  <button type="button" className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                    Mot de passe oublié ?
                  </button>
                </div>

                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-xl p-4 flex items-center gap-3"
                    >
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                      <span className="text-sm text-emerald-700 dark:text-emerald-400 font-medium">
                        Connexion réussie ! Redirection...
                      </span>
                    </motion.div>
                  ) : (
                    <motion.button
                      initial={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      type="submit"
                      className="w-full bg-blue-900 hover:bg-blue-800 text-white px-6 py-3.5 rounded-xl text-sm font-bold transition-all shadow-lg shadow-blue-900/20 hover:shadow-blue-900/30 flex items-center justify-center gap-2"
                    >
                      Se connecter
                      <ArrowRight className="w-4 h-4" />
                    </motion.button>
                  )}
                </AnimatePresence>

                {/* Security notice */}
                <div className="flex items-center gap-2 text-xs text-slate-400 dark:text-slate-500 pt-2">
                  <Lock className="w-3.5 h-3.5" />
                  <span>Connexion sécurisée SSL 256-bit — Conformité RGPD</span>
                </div>
              </motion.form>
            </AnimatePresence>

            {/* Mobile advantages (shown on small screens) */}
            <div className="lg:hidden mt-10">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4 uppercase tracking-wider">
                Pourquoi Smartly Assistant ?
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {advantages.slice(0, 6).map((adv) => (
                  <div key={adv.text} className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                    <adv.icon className="w-4 h-4 text-blue-600 flex-shrink-0" />
                    <span>{adv.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE — Visual Panel with WhatsApp Airport Theme */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-slate-900 overflow-hidden">
        {/* Background Airport Image */}
        <img
          src="https://images.unsplash.com/photo-1436491865332-7a61a109db05?auto=format&fit=crop&w=1920&q=80"
          alt="Aéroport moderne"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-slate-900/60" />
        {/* Accent glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[150px] pointer-events-none" />

        <div className="relative z-10 flex flex-col justify-between p-10 sm:p-14 w-full">
          {/* WhatsApp Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-8"
          >
            <div className="max-w-sm mx-auto">
              {/* Phone frame */}
              <div className="bg-[#111b21] rounded-3xl overflow-hidden shadow-2xl border border-white/10">
                {/* WhatsApp Header */}
                <div className="bg-[#1f2c34] px-5 py-4 flex items-center gap-3 border-b border-white/5">
                  <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center">
                    <Bot className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-semibold text-sm">Smartly Assistant AI</p>
                    <div className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                      <span className="text-emerald-400 text-xs">En ligne</span>
                    </div>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">
                    <Plane className="w-4 h-4 text-emerald-400" />
                  </div>
                </div>

                {/* Chat messages */}
                <div className="px-4 py-5 space-y-3 min-h-[200px]">
                  <div className="flex justify-end">
                    <div className="bg-[#005c4b] text-white rounded-2xl rounded-tr-md px-3.5 py-2.5 text-[13px] max-w-[80%]">
                      Mon vol est retardé, aidez-moi !
                    </div>
                  </div>
                  <div className="flex justify-start">
                    <div className="bg-[#202c33] text-[#e9edef] rounded-2xl rounded-tl-md px-3.5 py-2.5 text-[13px] max-w-[80%]">
                      ✅ Vol BK502 — Nouvelle porte A12, embarquement 16h45. Voulez-vous un pass lounge ?
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <div className="bg-[#005c4b] text-white rounded-2xl rounded-tr-md px-3.5 py-2.5 text-[13px] max-w-[80%]">
                      Oui, merci ! 🙏
                    </div>
                  </div>
                  <div className="flex justify-start">
                    <div className="bg-[#202c33] text-[#e9edef] rounded-2xl rounded-tl-md px-3.5 py-2.5 text-[13px] max-w-[80%]">
                      🎫 QR code envoyé sur votre portable. Bon vol !
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Advantages List */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <h2 className="text-2xl font-extrabold text-white mb-6">
              La puissance de l&apos;IA{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
                au service de votre aéroport
              </span>
            </h2>
            <div className="grid grid-cols-2 gap-x-6 gap-y-4">
              {advantages.map((adv, i) => (
                <motion.div
                  key={adv.text}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -15 : 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + i * 0.08, duration: 0.4 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0 backdrop-blur-sm border border-white/10">
                    <adv.icon className="w-4 h-4 text-emerald-400" />
                  </div>
                  <span className="text-sm text-slate-300 leading-tight">{adv.text}</span>
                </motion.div>
              ))}
            </div>

            {/* Stats row */}
            <div className="flex items-center gap-8 mt-8 pt-6 border-t border-white/10">
              {[
                { value: '150+', label: 'Aéroports' },
                { value: '2M+', label: 'Voyageurs' },
                { value: '99.8%', label: 'Satisfaction' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-xl font-extrabold text-white">{stat.value}</p>
                  <p className="text-xs text-slate-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}
