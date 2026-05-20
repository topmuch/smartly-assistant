'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Play, Bot, User, Shield, Zap, Globe } from 'lucide-react'

const chatMessages = [
  {
    role: 'user' as const,
    text: "Mon vol AF123 est retardé. Quelle est la nouvelle heure d'embarquement ?",
  },
  {
    role: 'bot' as const,
    text: "✅ Vol AF123 — Nouvelle porte B42, embarquement à 14h35. Votre bagage est en transit. Voulez-vous une notification ?",
  },
  {
    role: 'user' as const,
    text: "Oui, merci ! Et un lounge ?",
  },
  {
    role: 'bot' as const,
    text: "🎯 Lounge Yennenga accessible avec votre passe. J'ai envoyé le QR code sur votre portable. Profitez de votre attente !",
  },
]

export default function ExecHero() {
  const goToDemo = () => {
    window.dispatchEvent(new CustomEvent('navigate', { detail: { page: 'chat' } }))
    window.scrollTo({ top: 0 })
  }

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-slate-900">
      {/* Background Image — Unsplash B2B corporate airport */}
      <img
        src="https://images.unsplash.com/photo-1530521954074-e64f6810b32d?auto=format&fit=crop&w=1920&q=80"
        alt="Terminal aéroportuaire moderne"
        className="absolute inset-0 w-full h-full object-cover opacity-55"
      />

      {/* Gradient Overlay — WCAG AA contrast */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-950/92 via-blue-900/75 to-blue-800/35" />
      <div className="absolute inset-0 bg-gradient-to-t from-blue-950/60 via-transparent to-blue-950/30" />

      {/* Subtle network grid pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      />

      {/* Floating light orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/3 w-72 h-72 bg-cyan-400/8 rounded-full blur-[100px] pointer-events-none" />

      {/* Content — Split layout */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 sm:py-36 lg:py-24 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* LEFT — Text + CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-blue-800/50 backdrop-blur-md border border-blue-700/60 rounded-full px-4 py-2 mb-6 sm:mb-8"
            >
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              <span className="text-blue-100 text-xs sm:text-sm font-semibold tracking-wide">
                Solution Infrastructure Aéroportuaire
              </span>
            </motion.div>

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-5xl lg:text-[3.5rem] xl:text-6xl font-extrabold text-white leading-[1.1] mb-6">
              Offrez à votre aéroport{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-cyan-300 to-blue-400">
                le cerveau opérationnel
              </span>{' '}
              de demain
            </h1>

            {/* Subheading */}
            <p className="text-base sm:text-lg text-blue-100/80 leading-relaxed mb-8 sm:mb-10 max-w-xl">
              Automatisez 80% des interactions passagers. Réduisez la charge au standard. 
              Déployez une IA d&apos;infrastructure puissante, multilingue et immédiatement rentable 
              — en 2 semaines.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10 sm:mb-12">
              <button
                onClick={goToDemo}
                className="group inline-flex items-center justify-center gap-2.5 bg-white text-blue-950 px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl text-base sm:text-lg font-bold hover:bg-blue-50 transition-all shadow-2xl shadow-black/20 hover:shadow-black/30 hover:-translate-y-0.5"
              >
                Voir la demo
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => {
                  window.dispatchEvent(new CustomEvent('navigate', { detail: { page: 'devenir-partenaire' } }))
                  window.scrollTo({ top: 0 })
                }}
                className="group inline-flex items-center justify-center gap-2.5 bg-white/10 backdrop-blur-md border border-white/25 text-white px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl text-base sm:text-lg font-semibold hover:bg-white/20 transition-all hover:-translate-y-0.5"
              >
                <Play className="w-5 h-5" />
                Obtenez votre assistant
              </button>
            </div>

            {/* Trust Row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-wrap items-center gap-5 sm:gap-8"
            >
              <div className="flex items-center gap-2">
                <span className="text-2xl sm:text-3xl font-extrabold text-white">150+</span>
                <span className="text-xs sm:text-sm text-blue-200/60">Aéroports couverts</span>
              </div>
              <div className="w-px h-8 bg-white/15 hidden sm:block" />
              <div className="flex items-center gap-2">
                <span className="text-2xl sm:text-3xl font-extrabold text-white">2M+</span>
                <span className="text-xs sm:text-sm text-blue-200/60">Voyageurs assistés</span>
              </div>
              <div className="w-px h-8 bg-white/15 hidden sm:block" />
              <div className="flex items-center gap-2">
                <span className="text-2xl sm:text-3xl font-extrabold text-white">99.8%</span>
                <span className="text-xs sm:text-sm text-blue-200/60">Satisfaction client</span>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT — Floating WhatsApp/IA Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.3, ease: 'easeOut' }}
            className="hidden lg:block relative"
          >
            {/* Glow behind mockup */}
            <div className="absolute -inset-8 bg-gradient-to-br from-blue-500/15 via-cyan-400/10 to-blue-600/15 blur-3xl rounded-full" />

            {/* Phone/Chat Mockup */}
            <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl overflow-hidden">
              {/* Mockup Header — WhatsApp style */}
              <div className="bg-gradient-to-r from-emerald-600 to-emerald-500 px-5 py-4 flex items-center gap-3">
                <div className="w-11 h-11 bg-white/20 rounded-full flex items-center justify-center">
                  <Bot className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white font-bold text-sm">Smartly Assistant AI</p>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-emerald-200 rounded-full animate-pulse" />
                    <span className="text-emerald-100 text-xs">En ligne • Temps réel</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center">
                    <Shield className="w-4 h-4 text-white/80" />
                  </div>
                </div>
              </div>

              {/* Chat Messages */}
              <div className="px-4 py-5 space-y-3 bg-[#0b141a] min-h-[280px]">
                {chatMessages.map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.6 + i * 0.25 }}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-[13px] leading-relaxed ${
                        msg.role === 'user'
                          ? 'bg-[#005c4b] text-white rounded-tr-md'
                          : 'bg-[#202c33] text-[#e9edef] rounded-tl-md'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </motion.div>
                ))}

                {/* Typing indicator */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.8, duration: 0.5 }}
                  className="flex justify-start"
                >
                  <div className="bg-[#202c33] rounded-2xl rounded-tl-md px-4 py-3 flex items-center gap-1">
                    <span className="w-2 h-2 bg-white/40 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 bg-white/40 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 bg-white/40 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </motion.div>
              </div>

              {/* Mockup Input */}
              <div className="px-4 py-3 bg-[#1a2731] flex items-center gap-2 border-t border-white/5">
                <div className="flex-1 bg-[#2a3942] rounded-full px-4 py-2.5 text-xs text-white/40">
                  Écrire un message...
                </div>
                <div className="w-9 h-9 bg-emerald-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Floating badges around mockup */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2, duration: 0.5 }}
              className="absolute -top-4 -right-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-4 py-2.5 shadow-xl flex items-center gap-2"
            >
              <Zap className="w-4 h-4 text-amber-400" />
              <span className="text-white text-xs font-semibold">Réponse en &lt;2s</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.5, duration: 0.5 }}
              className="absolute -bottom-3 -left-6 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-4 py-2.5 shadow-xl flex items-center gap-2"
            >
              <Globe className="w-4 h-4 text-cyan-400" />
              <span className="text-white text-xs font-semibold">12 langues</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.8, duration: 0.5 }}
              className="absolute top-1/2 -right-8 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-4 py-2.5 shadow-xl flex items-center gap-2"
            >
              <Shield className="w-4 h-4 text-emerald-400" />
              <span className="text-white text-xs font-semibold">ISO 27001</span>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-white dark:from-slate-900 to-transparent" />
    </section>
  )
}
