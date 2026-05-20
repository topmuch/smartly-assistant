'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Play, Shield, Zap, Globe, MessageCircle } from 'lucide-react'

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

          {/* RIGHT — Marketing Image with Floating Badges */}
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.3, ease: 'easeOut' }}
            className="hidden lg:block relative"
          >
            {/* Glow behind image */}
            <div className="absolute -inset-8 bg-gradient-to-br from-emerald-500/20 via-blue-400/10 to-cyan-500/15 blur-3xl rounded-full" />

            {/* Marketing Image Container */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/15">
              {/* Gradient overlay for bottom text area */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent z-10 pointer-events-none" />

              {/* Image */}
              <img
                src="/hero-marketing.png"
                alt="Voyageur utilisant Smartly Assistant à l'aéroport"
                className="w-full h-auto object-cover"
              />

              {/* Bottom CTA overlay — Smartly Assistant chat style */}
              <div className="absolute bottom-0 left-0 right-0 z-20 px-5 py-4">
                <div className="flex items-center gap-3 bg-emerald-600/90 backdrop-blur-md rounded-2xl px-4 py-3 shadow-xl">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-bold text-sm">Smartly Assistant</p>
                    <p className="text-emerald-100 text-xs">Bonjour ! Comment puis-je vous aider ?</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating badges around image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2, duration: 0.5 }}
              className="absolute -top-4 -right-4 bg-white/15 backdrop-blur-md border border-white/25 rounded-2xl px-4 py-2.5 shadow-xl flex items-center gap-2"
            >
              <Zap className="w-4 h-4 text-amber-400" />
              <span className="text-white text-xs font-semibold">Réponse en &lt;2s</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.5, duration: 0.5 }}
              className="absolute -bottom-3 -left-6 bg-white/15 backdrop-blur-md border border-white/25 rounded-2xl px-4 py-2.5 shadow-xl flex items-center gap-2"
            >
              <Globe className="w-4 h-4 text-cyan-400" />
              <span className="text-white text-xs font-semibold">12 langues</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.8, duration: 0.5 }}
              className="absolute top-1/2 -right-8 bg-white/15 backdrop-blur-md border border-white/25 rounded-2xl px-4 py-2.5 shadow-xl flex items-center gap-2"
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
