'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Plane } from 'lucide-react'
import Link from 'next/link'

interface PageShellProps {
  children: React.ReactNode
  title: string
  subtitle?: string
  badge?: string
  badgeColor?: string
}

export default function PageShell({ children, title, subtitle, badge, badgeColor = 'bg-blue-600' }: PageShellProps) {
  const goHome = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    // Dispatch custom event to tell page.tsx to go home
    window.dispatchEvent(new CustomEvent('navigate', { detail: { page: 'landing' } }))
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen bg-white dark:bg-slate-900"
    >
      {/* Top Bar */}
      <div className="sticky top-0 z-50 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <button onClick={goHome} className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-blue-900 rounded-lg flex items-center justify-center">
              <Plane className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-bold text-blue-900 dark:text-white tracking-tight">
              Smartly<span className="text-blue-600 dark:text-blue-400"> Assistant</span>
            </span>
          </button>
          <button
            onClick={goHome}
            className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300 hover:text-blue-900 dark:hover:text-blue-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour à l&apos;accueil
          </button>
        </div>
      </div>

      {/* Page Header */}
      <div className="bg-gradient-to-b from-slate-50 to-white dark:from-slate-800 dark:to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          {badge && (
            <span className={`inline-block ${badgeColor} text-white text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full mb-4`}>
              {badge}
            </span>
          )}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-3">
            {title}
          </h1>
          {subtitle && (
            <p className="text-lg text-slate-500 dark:text-slate-400 max-w-3xl">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {/* Page Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {children}
      </div>

      {/* Mini Footer */}
      <footer className="bg-slate-900 text-white border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} Smartly Assistant. Tous droits réservés.
          </p>
          <button
            onClick={goHome}
            className="text-sm text-slate-500 hover:text-white transition-colors"
          >
            Retour à l&apos;accueil →
          </button>
        </div>
      </footer>
    </motion.div>
  )
}
