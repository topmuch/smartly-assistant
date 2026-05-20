'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, MessageCircle, X, Send } from 'lucide-react'

const faqs = [
  {
    question: 'Comment fonctionne Smartly Assistant ?',
    answer: 'Smartly Assistant utilise l\'intelligence artificielle pour automatiser chaque étape du voyage aéroportuaire. De l\'enregistrement au débarquement, notre plateforme connecte tous les services en une seule interface intuitive.',
  },
  {
    question: 'Dans quels aéroports Smartly Assistant est-il disponible ?',
    answer: 'Smartly Assistant est opérationnel dans plus de 150 aéroports à travers l\'Afrique, couvrant les hubs majeurs de Dakar, Abidjan, Lagos, Nairobi, Addis-Abeba, Johannesburg, Le Caire, Casablanca et bien d\'autres.',
  },
  {
    question: 'Comment intégrer Smartly Assistant à nos systèmes existants ?',
    answer: 'Nous proposons une API REST complète et des SDK pour les principaux langages de programmation. Notre équipe technique accompagne chaque partenaire pour une intégration fluide en moins de 2 semaines.',
  },
  {
    question: 'Quelles garanties de sécurité sont offertes ?',
    answer: 'Smartly Assistant est certifié ISO 27001 et conforme aux normes IATA. Nous utilisons un chiffrement AES-256 de bout en bout et notre système biométrique respecte les réglementations RGPD et les lois locales de protection des données.',
  },
  {
    question: 'Quels sont les modèles de tarification ?',
    answer: 'Nous proposons des tarifs adaptés à chaque structure : SaaS mensuel pour les PME, licences entreprise pour les grands groupes, et un modèle revenue-share pour les agences de voyage. Contactez-nous pour un devis personnalisé.',
  },
]

function FAQItem({ faq, isOpen, onToggle }: { faq: typeof faqs[0]; isOpen: boolean; onToggle: () => void }) {
  return (
    <div className="border-b border-slate-100 dark:border-slate-700 last:border-0">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-5 sm:py-6 text-left group"
      >
        <span className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white pr-4 group-hover:text-blue-900 dark:group-hover:text-blue-400 transition-colors">
          {faq.question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="flex-shrink-0"
        >
          <ChevronDown className="w-5 h-5 text-slate-400" />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pb-5 sm:pb-6 text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function ExecFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const [chatOpen, setChatOpen] = useState(false)

  return (
    <section className="py-20 sm:py-28 bg-slate-50 dark:bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left: FAQ */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-blue-600 dark:text-blue-400 font-semibold text-sm uppercase tracking-wider mb-3">
              Questions Fréquentes
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-8">
              Vous avez des questions ?
            </h2>

            <div className="bg-white dark:bg-slate-700 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-600 p-6 sm:p-8">
              {faqs.map((faq, index) => (
                <FAQItem
                  key={index}
                  faq={faq}
                  isOpen={openIndex === index}
                  onToggle={() => setOpenIndex(openIndex === index ? null : index)}
                />
              ))}
            </div>
          </motion.div>

          {/* Right: Chat Widget */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col items-center justify-center"
          >
            <div className="text-center mb-8">
              <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-3">
                Besoin d&apos;aide ?
              </h3>
              <p className="text-slate-500 dark:text-slate-400">
                Notre assistant IA est disponible 24h/24 pour répondre à vos questions.
              </p>
            </div>

            {/* Chat Window */}
            <div className="w-full max-w-md bg-white dark:bg-slate-700 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-600 overflow-hidden">
              {/* Chat Header */}
              <div className="bg-blue-900 px-5 py-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">Assistant Smartly Assistant</p>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                    <span className="text-blue-200 text-xs">En ligne</span>
                  </div>
                </div>
              </div>

              {/* Chat Messages */}
              <div className="p-5 h-64 overflow-y-auto space-y-4 bg-slate-50 dark:bg-slate-800">
                <div className="flex gap-2">
                  <div className="w-7 h-7 bg-blue-900 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-xs font-bold">AI</span>
                  </div>
                  <div className="bg-white dark:bg-slate-700 rounded-2xl rounded-tl-sm px-4 py-3 text-sm text-slate-700 dark:text-slate-200 shadow-sm border border-slate-100 dark:border-slate-600 max-w-[80%]">
                    Bonjour ! 👋 Je suis l&apos;assistant Smartly Assistant. Comment puis-je vous aider aujourd&apos;hui ?
                  </div>
                </div>
              </div>

              {/* Chat Input */}
              <div className="px-4 py-3 border-t border-slate-100 dark:border-slate-600 bg-white dark:bg-slate-700">
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="Tapez votre message..."
                    className="flex-1 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-xl px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-300 dark:focus:border-blue-500 transition-all"
                  />
                  <button className="w-10 h-10 bg-blue-900 text-white rounded-xl flex items-center justify-center hover:bg-blue-800 transition-colors shadow-lg shadow-blue-900/20">
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating Chat Button (Mobile) */}
      <button
        onClick={() => setChatOpen(!chatOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-blue-900 text-white rounded-full shadow-2xl shadow-blue-900/30 flex items-center justify-center hover:bg-blue-800 transition-all hover:scale-105 z-40"
      >
        {chatOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </button>
    </section>
  )
}
