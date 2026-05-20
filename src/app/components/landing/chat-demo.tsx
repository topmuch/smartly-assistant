'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Bot, Send, Plane, Shield, Globe, Zap } from 'lucide-react'

interface Message {
  id: number
  role: 'user' | 'bot'
  text: string
  timestamp: string
}

const initialMessages: Message[] = [
  {
    id: 1,
    role: 'bot',
    text: '👋 Bienvenue sur Smartly Assistant AI ! Je suis votre assistant voyage intelligent. Comment puis-je vous aider aujourd\'hui ?',
    timestamp: '09:00',
  },
  {
    id: 2,
    role: 'bot',
    text: 'Vous pouvez me demander :\n✈️ Infos vol (ex: "Mon vol AF123 est à quelle heure ?")\n🏨 Réservation hôtel\n🚗 Location de voiture\n🍽️ Restaurants\n🛋️ Salon VIP\n✅ Check-in\nEt bien plus encore !',
    timestamp: '09:00',
  },
]

const botResponses: Record<string, string> = {
  'retard': '✅ **Vol AF123 — Paris → Abidjan**\n\n📋 Statut : Retardé de 45 min\n🕐 Nouveau départ : 14h35 (porte B42)\n🧳 Bagages : En transit — livraison garantie\n\n🔔 Voulez-vous activer les notifications en temps réel pour ce vol ?',
  'retardé': '✅ **Vol AF123 — Paris → Abidjan**\n\n📋 Statut : Retardé de 45 min\n🕐 Nouveau départ : 14h35 (porte B42)\n🧳 Bagages : En transit — livraison garantie\n\n🔔 Voulez-vous activer les notifications en temps réel pour ce vol ?',
  'retardée': '✅ **Vol AF123 — Paris → Abidjan**\n\n📋 Statut : Retardé de 45 min\n🕐 Nouveau départ : 14h35 (porte B42)\n🧳 Bagages : En transit — livraison garantie\n\n🔔 Voulez-vous activer les notifications en temps réel pour ce vol ?',
  'vol': '✈️ **Recherche de vol en cours...**\n\nVeuillez m\'indiquer votre numéro de vol (ex: AF123) ou votre trajet (ex: Paris → Abidjan) pour obtenir les informations en temps réel.',
  'hôtel': '🏨 **Hôtels disponibles près de l\'aéroport :**\n\n1⃣ **Pullman Abidjan** ⭐⭐⭐⭐⭐ — 89€/nuit\n   📍 2 min de l\'aéroport\n   🏊 Piscine • Spa • Restaurant\n\n2⃣ **Novotel Plateau** ⭐⭐⭐⭐ — 65€/nuit\n   📍 10 min de l\'aéroport\n   🍽️ Petit-déjeuner inclus\n\n3⃣ **Ibis Budget** ⭐⭐⭐ — 35€/nuit\n   📍 5 min de l\'aéroport\n   🚌 Navette gratuite\n\nVoulez-vous réserver l\'un de ces hôtels ?',
  'hotel': '🏨 **Hôtels disponibles près de l\'aéroport :**\n\n1⃣ **Pullman Abidjan** ⭐⭐⭐⭐⭐ — 89€/nuit\n   📍 2 min de l\'aéroport\n   🏊 Piscine • Spa • Restaurant\n\n2⃣ **Novotel Plateau** ⭐⭐⭐⭐ — 65€/nuit\n   📍 10 min de l\'aéroport\n   🍽️ Petit-déjeuner inclus\n\n3⃣ **Ibis Budget** ⭐⭐⭐ — 35€/nuit\n   📍 5 min de l\'aéroport\n   🚌 Navette gratuite\n\nVoulez-vous réserver l\'un de ces hôtels ?',
  'voiture': '🚗 **Location de voiture :**\n\n🔹 Toyota RAV4 — 45€/jour\n🔹 Renault Duster — 35€/jour\n🔹 Mercedes Classe C — 85€/jour\n\n✅ Livraison à l\'aéroport en 15 min\n✅ Assurance tous risques incluse\n✅ Kilométrage illimité\n\nLequel vous intéresse ?',
  'location': '🚗 **Location de voiture :**\n\n🔹 Toyota RAV4 — 45€/jour\n🔹 Renault Duster — 35€/jour\n🔹 Mercedes Classe C — 85€/jour\n\n✅ Livraison à l\'aéroport en 15 min\n✅ Assurance tous risques incluse\n✅ Kilométrage illimité\n\nLequel vous intéresse ?',
  'restaurant': '🍽️ **Restaurants de l\'aéroport :**\n\n1️⃣ **Le Bistrot Parisien** — Cuisine française\n   ⏰ 06h00 - 22h00 • Terminal 2\n\n2️⃣ **Sushi Express** — Japonais\n   ⏰ 07h00 - 21h00 • Terminal 1\n\n3️⃣ **Café Afro** — Cuisine locale\n   ⏰ 05h30 - 23h00 • Hall principal\n\n📱 Commandez en ligne et récupérez avant votre embarquement !',
  'restauration': '🍽️ **Restaurants de l\'aéroport :**\n\n1️⃣ **Le Bistrot Parisien** — Cuisine française\n   ⏰ 06h00 - 22h00 • Terminal 2\n\n2️⃣ **Sushi Express** — Japonais\n   ⏰ 07h00 - 21h00 • Terminal 1\n\n3️⃣ **Café Afro** — Cuisine locale\n   ⏰ 05h30 - 23h00 • Hall principal\n\n📱 Commandez en ligne et récupérez avant votre embarquement !',
  'salon': '🛋️ **Salons VIP disponibles :**\n\n👑 **Salon Yennenga Premium**\n   📍 Terminal 2 — Porte 2A\n   🕐 Ouvert 24h/24\n   🍷 Buffet • Douche • Wi-Fi • Spa\n   💰 Accès : 25€ ou 3000 miles\n\n🎯 J\'ai réservé votre accès. Votre QR code a été envoyé sur votre portable. Profitez de votre attente !',
  'vip': '🛋️ **Salons VIP disponibles :**\n\n👑 **Salon Yennenga Premium**\n   📍 Terminal 2 — Porte 2A\n   🕐 Ouvert 24h/24\n   🍷 Buffet • Douche • Wi-Fi • Spa\n   💰 Accès : 25€ ou 3000 miles\n\n🎯 J\'ai réservé votre accès. Votre QR code a été envoyé sur votre portable. Profitez de votre attente !',
  'check-in': '✅ **Check-in en cours...**\n\n🎫 Vol AF123 — Paris CDG → Abidjan\n👤 Passager : Jean Dupont\n💺 Siège : 14A (Fenêtre) ✈️\n🧳 Bagages : 1 cabine + 23kg en soute\n\n📋 **Carte d\'embarquement générée !**\n📥 Téléchargement automatique...\n\n⏰ Enregistrement terminé en 47 secondes !',
  'transfert': '🚐 **Transfert Aéroport :**\n\n🔹 **Transfert Privé** — 35€\n   🚗 Véhicule confort • 4 passagers max\n   ⏱️ Durée : 25 min\n\n🔹 **Transfert Partagé** — 12€\n   🚐 Navette partagée • Départ toutes les 30 min\n   ⏱️ Durée : 40 min\n\n🔹 **Transfert Premium** — 55€\n   🚘 Mercedes E-Class • Chauffeur personnel\n   ⏱️ Durée : 20 min\n\nLequel préférez-vous ?',
  'duty': '🛍️ **Duty Free Shop :**\n\nParfums • Cosmétiques • Électronique • Alcool\n\n🔥 Promotions du jour :\n- Chanel N°5 — 75€ (-20%)\n- iPhone 15 Pro — 999€ (-10%)\n- Macallan 18 ans — 120€ (-15%)\n\n📦 Livraison à votre porte d\'embarquement en 20 min !\n\nVoulez-vous passer commande ?',
  'duty free': '🛍️ **Duty Free Shop :**\n\nParfums • Cosmétiques • Électronique • Alcool\n\n🔥 Promotions du jour :\n- Chanel N°5 — 75€ (-20%)\n- iPhone 15 Pro — 999€ (-10%)\n- Macallan 18 ans — 120€ (-15%)\n\n📦 Livraison à votre porte d\'embarquement en 20 min !\n\nVoulez-vous passer commande ?',
  'tourisme': '🌍 **Activités touristiques à Abidjan :**\n\n🏛️ **Basilique Saint-Pierre** — Visite guidée (15€)\n🏖️ **Grand-Bassam** — Excursion demi-journée (40€)\n🎨 **Village de l\'Art** — Atelier + expo (10€)\n🌿 **Parc National Banco** — Safari (25€)\n🌙 **Coupé-Décalé Tour** — Soirée immersive (30€)\n\n🎟️ Billets électroniques — pas de file d\'attente !\n\nQuelle activité vous intéresse ?',
  'tour': '🌍 **Activités touristiques à Abidjan :**\n\n🏛️ **Basilique Saint-Pierre** — Visite guidée (15€)\n🏖️ **Grand-Bassam** — Excursion demi-journée (40€)\n🎨 **Village de l\'Art** — Atelier + expo (10€)\n🌿 **Parc National Banco** — Safari (25€)\n🌙 **Coupé-Décalé Tour** — Soirée immersive (30€)\n\n🎟️ Billets électroniques — pas de file d\'attente !\n\nQuelle activité vous intéresse ?',
}

const defaultResponse = '🤖 Je suis désolé, je n\'ai pas bien compris. Voici ce que je peux faire pour vous :\n\n✈️ Infos vol — dites "mon vol"\n🏨 Hôtel — dites "hôtel"\n🚗 Voiture — dites "location voiture"\n🍽️ Restaurant — dites "restaurant"\n🛋️ Salon VIP — dites "salon VIP"\n✅ Check-in — dites "check-in"\n🚐 Transfert — dites "transfert"\n🛍️ Duty Free — dites "duty free"\n🌍 Tourisme — dites "tourisme"\n\nEssayez l\'un de ces mots-clés !'

function getBotResponse(userText: string): string {
  const lower = userText.toLowerCase().trim()
  for (const [keyword, response] of Object.entries(botResponses)) {
    if (lower.includes(keyword)) {
      return response
    }
  }
  return defaultResponse
}

function getTimestamp(): string {
  const now = new Date()
  return `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`
}

export default function ChatDemo() {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages, isTyping, scrollToBottom])

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const sendMessage = () => {
    const text = input.trim()
    if (!text || isTyping) return

    const userMsg: Message = {
      id: Date.now(),
      role: 'user',
      text,
      timestamp: getTimestamp(),
    }

    setMessages(prev => [...prev, userMsg])
    setInput('')
    setIsTyping(true)

    // Simulate bot typing delay
    setTimeout(() => {
      const botResponse = getBotResponse(text)
      const botMsg: Message = {
        id: Date.now() + 1,
        role: 'bot',
        text: botResponse,
        timestamp: getTimestamp(),
      }
      setMessages(prev => [...prev, botMsg])
      setIsTyping(false)
    }, 800 + Math.random() * 1200)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const goBack = () => {
    window.dispatchEvent(new CustomEvent('navigate', { detail: { page: 'landing' } }))
  }

  const quickActions = [
    { label: '✈️ Mon vol', text: 'Mon vol AF123 est à quelle heure ?' },
    { label: '🏨 Hôtel', text: 'Je cherche un hôtel' },
    { label: '🚗 Voiture', text: 'Location de voiture' },
    { label: '🍽️ Restaurant', text: 'Quels restaurants ?' },
    { label: '🛋️ Salon VIP', text: 'Accès salon VIP' },
    { label: '✅ Check-in', text: 'Je veux faire mon check-in' },
  ]

  return (
    <div className="min-h-screen bg-[#0b141a] flex flex-col">
      {/* Top Bar */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-emerald-600 to-emerald-500 px-4 py-3 flex items-center gap-3 shadow-lg"
      >
        <button
          onClick={goBack}
          className="p-2 hover:bg-white/10 rounded-full transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>

        <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
          <Bot className="w-5 h-5 text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-white font-bold text-sm sm:text-base">Smartly Assistant AI</p>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 bg-emerald-200 rounded-full animate-pulse" />
            <span className="text-emerald-100 text-xs">En ligne • Démo interactive</span>
          </div>
        </div>

        {/* Info badges */}
        <div className="hidden sm:flex items-center gap-2">
          <div className="flex items-center gap-1.5 bg-white/10 rounded-full px-3 py-1.5">
            <Zap className="w-3.5 h-3.5 text-amber-300" />
            <span className="text-white text-xs font-medium">&lt;2s</span>
          </div>
          <div className="flex items-center gap-1.5 bg-white/10 rounded-full px-3 py-1.5">
            <Globe className="w-3.5 h-3.5 text-cyan-300" />
            <span className="text-white text-xs font-medium">12 langues</span>
          </div>
          <div className="flex items-center gap-1.5 bg-white/10 rounded-full px-3 py-1.5">
            <Shield className="w-3.5 h-3.5 text-emerald-300" />
            <span className="text-white text-xs font-medium">Sécurisé</span>
          </div>
        </div>
      </motion.div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-3 max-h-[calc(100vh-140px)]">
        {/* Demo banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="text-center mb-6"
        >
          <div className="inline-flex items-center gap-2 bg-blue-900/30 border border-blue-500/20 rounded-full px-4 py-2 mb-4">
            <Plane className="w-4 h-4 text-blue-400" />
            <span className="text-blue-300 text-xs font-semibold">DÉMO INTERACTIVE — Testez l&apos;assistant IA</span>
          </div>
        </motion.div>

        {/* Messages */}
        <AnimatePresence>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.3 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className="max-w-[85%] sm:max-w-[75%]">
                <div
                  className={`px-3.5 py-2.5 text-[13px] sm:text-sm leading-relaxed whitespace-pre-line ${
                    msg.role === 'user'
                      ? 'bg-[#005c4b] text-white rounded-2xl rounded-tr-md'
                      : 'bg-[#202c33] text-[#e9edef] rounded-2xl rounded-tl-md'
                  }`}
                >
                  {msg.text}
                </div>
                <div className={`flex items-center gap-1 mt-1 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <span className="text-[10px] text-white/30">{msg.timestamp}</span>
                  {msg.role === 'user' && (
                    <svg className="w-3.5 h-3.5 text-[#53bdeb]" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18 7l-1.41-1.41-6.34 6.34 1.41 1.41L18 7zm4.24-1.41L11.66 16.17 7.48 12l-1.41 1.41L11.66 19l12-12-1.42-1.41zM.41 13.41L6 19l1.41-1.41L1.83 12 .41 13.41z" />
                    </svg>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Typing indicator */}
        <AnimatePresence>
          {isTyping && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex justify-start"
            >
              <div className="bg-[#202c33] rounded-2xl rounded-tl-md px-4 py-3 flex items-center gap-1.5">
                <span className="w-2 h-2 bg-white/40 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 bg-white/40 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2 h-2 bg-white/40 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Actions */}
      <div className="px-4 py-2 bg-[#111b21] border-t border-white/5 overflow-x-auto">
        <div className="flex gap-2 min-w-max sm:min-w-0 sm:flex-wrap sm:justify-center">
          {quickActions.map((action) => (
            <button
              key={action.label}
              onClick={() => {
                setInput(action.text)
                setTimeout(() => {
                  const userMsg: Message = {
                    id: Date.now(),
                    role: 'user',
                    text: action.text,
                    timestamp: getTimestamp(),
                  }
                  setMessages(prev => [...prev, userMsg])
                  setInput('')
                  setIsTyping(true)
                  setTimeout(() => {
                    const botResponse = getBotResponse(action.text)
                    const botMsg: Message = {
                      id: Date.now() + 1,
                      role: 'bot',
                      text: botResponse,
                      timestamp: getTimestamp(),
                    }
                    setMessages(prev => [...prev, botMsg])
                    setIsTyping(false)
                  }, 800 + Math.random() * 1200)
                }, 50)
              }}
              className="flex-shrink-0 bg-[#202c33] hover:bg-[#2a3942] text-[#e9edef] text-xs font-medium px-3 py-1.5 rounded-full transition-colors border border-white/5"
            >
              {action.label}
            </button>
          ))}
        </div>
      </div>

      {/* Input Area */}
      <div className="px-4 py-3 bg-[#1a2731] flex items-center gap-2 border-t border-white/5">
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Tapez un message..."
          className="flex-1 bg-[#2a3942] rounded-full px-4 py-2.5 text-sm text-white placeholder-white/40 outline-none focus:ring-2 focus:ring-emerald-500/50 transition-shadow"
        />
        <button
          onClick={sendMessage}
          disabled={!input.trim() || isTyping}
          className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
            input.trim() && !isTyping
              ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
              : 'bg-[#2a3942] text-white/30'
          }`}
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
