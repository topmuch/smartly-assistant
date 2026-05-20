'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Shield, Cookie, X, ChevronDown, ChevronUp } from 'lucide-react'

const STORAGE_KEY = 'smartly_rgpd_consent'

interface ConsentPreferences {
  necessary: boolean
  analytics: boolean
  marketing: boolean
}

const defaultPreferences: ConsentPreferences = {
  necessary: true,
  analytics: false,
  marketing: false,
}

const cookieCategories = [
  {
    key: 'necessary' as keyof ConsentPreferences,
    title: 'Cookies strictement nécessaires',
    description:
      'Ces cookies sont indispensables au fonctionnement du site. Ils permettent la navigation de base et l\'accès aux zones sécurisées. Le site ne peut pas fonctionner sans eux.',
    required: true,
  },
  {
    key: 'analytics' as keyof ConsentPreferences,
    title: 'Cookies de mesure d\'audience',
    description:
      'Ces cookies nous permettent de collecter des informations anonymes sur la façon dont les visiteurs utilisent le site. Nous les utilisons pour améliorer le contenu et les performances.',
    required: false,
  },
  {
    key: 'marketing' as keyof ConsentPreferences,
    title: 'Cookies marketing',
    description:
      'Ces cookies peuvent être déposés via notre site par nos partenaires publicitaires. Ils peuvent être utilisés par ces entreprises pour créer un profil de vos intérêts.',
    required: false,
  },
]

export default function GdprBanner() {
  const [visible, setVisible] = useState(false)
  const [showDetails, setShowDetails] = useState(false)
  const [preferences, setPreferences] = useState<ConsentPreferences>(defaultPreferences)

  useEffect(() => {
    const consent = localStorage.getItem(STORAGE_KEY)
    if (!consent) {
      // Show banner after a short delay for better UX
      const timer = setTimeout(() => setVisible(true), 1500)
      return () => clearTimeout(timer)
    }
  }, [])

  const saveConsent = (prefs: ConsentPreferences) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      ...prefs,
      timestamp: new Date().toISOString(),
    }))
    setVisible(false)
  }

  const handleAcceptAll = () => {
    saveConsent({ necessary: true, analytics: true, marketing: true })
  }

  const handleRejectOptional = () => {
    saveConsent(defaultPreferences)
  }

  const handleSave = () => {
    saveConsent(preferences)
  }

  const togglePreference = (key: keyof ConsentPreferences) => {
    if (key === 'necessary') return // Can't disable necessary
    setPreferences({ ...preferences, [key]: !preferences[key] })
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 80 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="fixed bottom-0 left-0 right-0 z-[60] p-4 sm:p-6"
        >
          <div className="max-w-4xl mx-auto">
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
              {/* Header */}
              <div className="bg-gradient-to-r from-slate-800 to-slate-900 px-5 sm:px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                    <Shield className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-sm sm:text-base">
                      Vie privée & Cookies
                    </h3>
                    <p className="text-slate-400 text-xs">
                      Conformément au RGPD
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      window.dispatchEvent(new CustomEvent('navigate', { detail: { page: 'gdpr' } }))
                      window.scrollTo({ top: 0 })
                    }}
                    className="text-xs text-slate-300 hover:text-white transition-colors underline underline-offset-2 hidden sm:block"
                  >
                    En savoir plus
                  </button>
                  <button
                    onClick={handleRejectOptional}
                    className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-white transition-colors rounded-lg hover:bg-white/10"
                    aria-label="Refuser"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Body */}
              <div className="px-5 sm:px-6 py-4 sm:py-5">
                <div className="flex items-start gap-3 mb-4">
                  <Cookie className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Nous utilisons des cookies pour améliorer votre expérience, analyser le trafic et
                    personnaliser le contenu. En cliquant sur « Accepter tout », vous consentez à
                    l'utilisation de tous les cookies. Vous pouvez personnaliser vos préférences à tout moment.
                  </p>
                </div>

                {/* Expandable Details */}
                <AnimatePresence>
                  {showDetails && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-3 mb-4 pb-4 border-b border-slate-200 dark:border-slate-700">
                        {cookieCategories.map((cat) => (
                          <div
                            key={cat.key}
                            className="flex items-start gap-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4"
                          >
                            <div className="flex-1">
                              <p className="text-sm font-semibold text-slate-900 dark:text-white mb-1">
                                {cat.title}
                              </p>
                              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                                {cat.description}
                              </p>
                            </div>
                            <button
                              onClick={() => togglePreference(cat.key)}
                              disabled={cat.required}
                              className={`relative w-11 h-6 rounded-full transition-colors flex-shrink-0 mt-0.5 ${
                                preferences[cat.key]
                                  ? 'bg-violet-600'
                                  : 'bg-slate-300 dark:bg-slate-600'
                              } ${cat.required ? 'opacity-70 cursor-not-allowed' : 'cursor-pointer'}`}
                              aria-label={cat.required ? 'Toujours activé' : `Toggle ${cat.title}`}
                            >
                              <div
                                className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-transform ${
                                  preferences[cat.key] ? 'translate-x-[22px]' : 'translate-x-0.5'
                                }`}
                              />
                            </button>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Toggle details button */}
                <button
                  onClick={() => setShowDetails(!showDetails)}
                  className="flex items-center gap-1.5 text-xs text-violet-600 dark:text-violet-400 font-medium hover:underline mb-4"
                >
                  {showDetails ? (
                    <>
                      <ChevronUp className="w-3.5 h-3.5" />
                      Masquer les détails
                    </>
                  ) : (
                    <>
                      <ChevronDown className="w-3.5 h-3.5" />
                      Personnaliser les cookies
                    </>
                  )}
                </button>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <button
                    onClick={handleAcceptAll}
                    className="bg-violet-600 hover:bg-violet-700 text-white text-sm font-bold px-6 py-3 rounded-xl transition-colors shadow-lg shadow-violet-600/20"
                  >
                    Accepter tout
                  </button>
                  {showDetails && (
                    <button
                      onClick={handleSave}
                      className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-bold px-6 py-3 rounded-xl hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors"
                    >
                      Enregistrer mes choix
                    </button>
                  )}
                  <button
                    onClick={handleRejectOptional}
                    className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-sm font-semibold px-6 py-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                  >
                    Refuser les cookies optionnels
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
