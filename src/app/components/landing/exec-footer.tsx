'use client'

import { Plane, Mail, Phone, MapPin, ArrowRight } from 'lucide-react'
import { useState } from 'react'

const footerLinks: Record<string, { label: string; page: string }[]> = {
  Produits: [
    { label: 'Infos Vols', page: 'infos-vols' },
    { label: 'Duty Free Shop', page: 'duty-free' },
    { label: 'Location Voiture', page: 'car-rental' },
    { label: 'Restauration', page: 'restauration' },
    { label: 'Transfert Aéroport', page: 'transfert' },
  ],
  Entreprise: [
    { label: 'À Propos', page: 'about' },
    { label: 'Carrières', page: 'careers' },
    { label: 'Blog', page: 'blog' },
    { label: 'Presse', page: 'press' },
    { label: 'Partenaires', page: 'partners-page' },
    { label: 'Devenir Partenaire', page: 'devenir-partenaire' },
  ],
  Support: [
    { label: "Centre d'aide", page: 'help' },
    { label: 'Documentation API', page: 'api-docs' },
    { label: 'Statut des services', page: 'status' },
    { label: 'Communauté', page: 'community' },
    { label: 'Contact', page: 'contact-page' },
  ],
  Legal: [
    { label: 'Confidentialité', page: 'privacy' },
    { label: "Conditions d'utilisation", page: 'terms' },
    { label: 'Cookies', page: 'cookies' },
    { label: 'RGPD', page: 'gdpr' },
    { label: 'Licences', page: 'licenses' },
  ],
}

export default function ExecFooter() {
  const [email, setEmail] = useState('')

  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const navigateTo = (page: string) => {
    window.dispatchEvent(new CustomEvent('navigate', { detail: { page } }))
  }

  return (
    <footer className="bg-slate-900 text-white">
      {/* Contact Section */}
      <div id="contact" className="border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
                Contactez-nous
              </h2>
              <p className="text-slate-400 text-lg mb-8 max-w-md">
                Découvrez comment Smartly Assistant peut transformer votre expérience aéroportuaire. 
                Notre équipe est à votre écoute.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-slate-300">
                  <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center">
                    <Mail className="w-5 h-5 text-blue-400" />
                  </div>
                  <span>info@smartlyassistant.pro</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center">
                    <Phone className="w-5 h-5 text-blue-400" />
                  </div>
                  <span>+221 78 48 58 226</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-blue-400" />
                  </div>
                  <span>Dakar-Sénégal</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-800/50 rounded-2xl p-6 sm:p-8 border border-slate-700">
              <h3 className="text-xl font-bold mb-6">Demande de démo</h3>
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  setEmail('')
                  alert('Merci ! Notre équipe vous contactera sous 24h.')
                }}
                className="space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Prénom"
                    className="w-full bg-slate-700/50 border border-slate-600 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all"
                    required
                  />
                  <input
                    type="text"
                    placeholder="Nom"
                    className="w-full bg-slate-700/50 border border-slate-600 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all"
                    required
                  />
                </div>
                <input
                  type="email"
                  placeholder="Email professionnel"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-700/50 border border-slate-600 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all"
                  required
                />
                <input
                  type="text"
                  placeholder="Entreprise"
                  className="w-full bg-slate-700/50 border border-slate-600 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all"
                />
                <select className="w-full bg-slate-700/50 border border-slate-600 rounded-xl px-4 py-3 text-sm text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all">
                  <option value="">Type de structure</option>
                  <option value="airline">Compagnie aérienne</option>
                  <option value="airport">Aéroport</option>
                  <option value="agency">Agence de voyage</option>
                  <option value="government">Gouvernement</option>
                  <option value="other">Autre</option>
                </select>
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white px-6 py-3.5 rounded-xl text-sm font-bold hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2"
                >
                  Envoyer ma demande
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {/* Logo Column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1 mb-4 lg:mb-0">
            <a href="#" onClick={scrollToContact} className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center">
                <Plane className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight">
                Smartly<span className="text-blue-400"> Assistant</span>
              </span>
            </a>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              La plateforme IA N°1 pour l&apos;assistance aéroportuaire en Afrique.
            </p>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold text-white mb-4 text-sm">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.page}>
                    <button
                      onClick={() => navigateTo(link.page)}
                      className="text-sm text-slate-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} Smartly Assistant. Tous droits réservés.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" onClick={(e) => e.preventDefault()} className="text-slate-500 hover:text-white transition-colors">
              <span className="text-sm">Twitter</span>
            </a>
            <a href="#" onClick={(e) => e.preventDefault()} className="text-slate-500 hover:text-white transition-colors">
              <span className="text-sm">LinkedIn</span>
            </a>
            <a href="#" onClick={(e) => e.preventDefault()} className="text-slate-500 hover:text-white transition-colors">
              <span className="text-sm">YouTube</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
