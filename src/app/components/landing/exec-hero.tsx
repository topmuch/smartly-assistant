'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Play } from 'lucide-react'

export default function ExecHero() {
  const scrollToContact = () => {
    const el = document.querySelector('#contact')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-executive.jpg"
          alt="AeroAssist - Terminal moderne"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/90 via-blue-900/75 to-blue-950/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-blue-950/50 via-transparent to-transparent" />
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-white/20 rounded-full"
            style={{ left: `${15 + i * 15}%`, top: `${20 + (i % 3) * 25}%` }}
            animate={{ y: [0, -20, 0], opacity: [0.2, 0.6, 0.2] }}
            transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.5 }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 sm:py-40">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-2 mb-6 sm:mb-8"
          >
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            <span className="text-white/90 text-xs sm:text-sm font-medium">
              Plateforme N°1 de l&apos;assistance aéroportuaire en Afrique
            </span>
          </motion.div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
            Révolutionnez votre{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-cyan-300">
              expérience aéroportuaire
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl text-blue-100/80 leading-relaxed mb-8 sm:mb-10 max-w-2xl">
            AeroAssist connecte voyageurs, compagnies aériennes et prestataires 
            aéroportuaires grâce à une plateforme IA intelligente. Simplifiez chaque 
            étape du voyage, de l&apos;enregistrement à l&apos;embarquement.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Primary CTA */}
            <button
              onClick={scrollToContact}
              className="group inline-flex items-center justify-center gap-2 bg-white text-blue-900 px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl text-base sm:text-lg font-bold hover:bg-blue-50 transition-all shadow-2xl shadow-black/20 hover:shadow-black/30 hover:-translate-y-0.5"
            >
              Voir la demo
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            {/* Secondary CTA - Obtenez votre assistant → scroll to contact */}
            <button
              onClick={scrollToContact}
              className="group inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-md border border-white/30 text-white px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl text-base sm:text-lg font-semibold hover:bg-white/20 transition-all hover:-translate-y-0.5"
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
            className="mt-10 sm:mt-12 flex flex-wrap items-center gap-6 sm:gap-8 text-white/60"
          >
            <div className="flex items-center gap-2">
              <span className="text-2xl sm:text-3xl font-bold text-white">150+</span>
              <span className="text-xs sm:text-sm">Aéroports couverts</span>
            </div>
            <div className="w-px h-8 bg-white/20 hidden sm:block" />
            <div className="flex items-center gap-2">
              <span className="text-2xl sm:text-3xl font-bold text-white">2M+</span>
              <span className="text-xs sm:text-sm">Voyageurs assistés</span>
            </div>
            <div className="w-px h-8 bg-white/20 hidden sm:block" />
            <div className="flex items-center gap-2">
              <span className="text-2xl sm:text-3xl font-bold text-white">99.8%</span>
              <span className="text-xs sm:text-sm">Satisfaction client</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white dark:from-slate-900 to-transparent" />
    </section>
  )
}
