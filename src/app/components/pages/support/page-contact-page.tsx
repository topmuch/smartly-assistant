'use client'

import {
  Send,
  User,
  Mail,
  Phone,
  MessageSquare,
  Building2,
  HeadphonesIcon,
  Briefcase,
  MapPin,
  Clock,
  CheckCircle2,
  ChevronDown,
} from 'lucide-react'
import { useState } from 'react'
import PageShell from '../page-shell'

const contactTeams = [
  {
    title: 'Équipe commerciale',
    description: 'Demandes de devis, démonstrations personnalisées et plans tarifaires entreprise.',
    icon: Briefcase,
    email: 'sales@aeroassist.com',
    phone: '+221 33 800 00 01',
    color: 'bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800',
    iconColor: 'text-blue-600 dark:text-blue-400',
  },
  {
    title: 'Support technique',
    description: 'Assistance pour l\'intégration API, résolution de bugs et questions techniques.',
    icon: HeadphonesIcon,
    email: 'support@aeroassist.com',
    phone: '+221 33 800 00 02',
    color: 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800',
    iconColor: 'text-emerald-600 dark:text-emerald-400',
  },
  {
    title: 'Presse & Médias',
    description: 'Demandes d\'interviews, communiqués de presse et partenariats médias.',
    icon: MessageSquare,
    email: 'press@aeroassist.com',
    phone: '+221 33 800 00 03',
    color: 'bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800',
    iconColor: 'text-amber-600 dark:text-amber-400',
  },
]

const offices = [
  {
    city: 'Dakar',
    label: 'Siège social',
    address: '45 Avenue Roume, Point E',
    country: 'Sénégal',
    phone: '+221 33 800 00 00',
    hours: 'Lun-Ven 8h-18h',
    flag: '🇸🇳',
  },
  {
    city: 'Abidjan',
    label: 'Bureau Afrique de l\'Ouest',
    address: '12 Boulevard de France, Plateau',
    country: "Côte d'Ivoire",
    phone: '+225 27 20 00 00',
    hours: 'Lun-Ven 8h-17h',
    flag: '🇨🇮',
  },
  {
    city: 'Nairobi',
    label: 'Bureau Afrique de l\'Est',
    address: 'Westlands Road, Delta Towers, 4ème étage',
    country: 'Kenya',
    phone: '+254 20 800 000',
    hours: 'Lun-Ven 8h-17h',
    flag: '🇰🇪',
  },
]

const subjectOptions = [
  'Demande de démonstration',
  'Support technique',
  'Partenariat commercial',
  'Presse & Médias',
  'Question générale',
  'Autre',
]

export default function PageContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <PageShell
      title="Contactez-nous"
      subtitle="Notre équipe est disponible pour répondre à toutes vos questions."
      badge="Support"
      badgeColor="bg-rose-600"
    >
      {/* Contact Form + Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-14">
        {/* Form */}
        <div className="lg:col-span-3">
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-800 p-6 sm:p-8">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Message envoyé !</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 max-w-md mx-auto">
                  Merci {formData.name || ''}, nous avons bien reçu votre message. Notre équipe vous répondra dans les 24 heures.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', subject: '', message: '' }) }}
                  className="text-sm font-medium text-rose-600 dark:text-rose-400 hover:text-rose-700 dark:hover:text-rose-300 transition-colors"
                >
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-1">Envoyez-nous un message</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">Remplissez le formulaire ci-dessous et nous vous répondrons rapidement.</p>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                        <User className="inline w-3.5 h-3.5 mr-1 -mt-0.5" />
                        Nom complet
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        placeholder="Amadou Diallo"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-rose-500 dark:focus:ring-rose-400 focus:border-transparent text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                        <Mail className="inline w-3.5 h-3.5 mr-1 -mt-0.5" />
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder="amadou@exemple.com"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-rose-500 dark:focus:ring-rose-400 focus:border-transparent text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                      Sujet
                    </label>
                    <div className="relative">
                      <select
                        required
                        value={formData.subject}
                        onChange={(e) => handleChange('subject', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white appearance-none focus:outline-none focus:ring-2 focus:ring-rose-500 dark:focus:ring-rose-400 focus:border-transparent text-sm pr-10"
                      >
                        <option value="" disabled>Choisir un sujet...</option>
                        {subjectOptions.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                      Message
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      placeholder="Décrivez votre demande en détail..."
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-rose-500 dark:focus:ring-rose-400 focus:border-transparent text-sm resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-8 py-3 bg-rose-600 hover:bg-rose-500 text-white font-semibold rounded-xl transition-colors text-sm flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    Envoyer le message
                  </button>
                </form>
              </>
            )}
          </div>
        </div>

        {/* Contact Cards */}
        <div className="lg:col-span-2 space-y-4">
          {contactTeams.map((team) => (
            <div
              key={team.title}
              className={`p-5 rounded-xl border ${team.color} hover:shadow-md transition-all`}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-white dark:bg-slate-800 flex items-center justify-center flex-shrink-0">
                  <team.icon className={`w-5 h-5 ${team.iconColor}`} />
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-white text-sm">{team.title}</h3>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 mb-3 leading-relaxed">{team.description}</p>
              <div className="space-y-2">
                <a href={`mailto:${team.email}`} className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  <Mail className="w-3.5 h-3.5" /> {team.email}
                </a>
                <a href={`tel:${team.phone}`} className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  <Phone className="w-3.5 h-3.5" /> {team.phone}
                </a>
              </div>
            </div>
          ))}

          {/* Quick info */}
          <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
            <h4 className="font-semibold text-slate-900 dark:text-white text-sm mb-3 flex items-center gap-2">
              <Clock className="w-4 h-4 text-slate-500" />
              Heures de disponibilité
            </h4>
            <div className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
              <div className="flex justify-between">
                <span>Lundi - Vendredi</span>
                <span className="font-medium text-slate-900 dark:text-white">8h00 - 18h00 GMT</span>
              </div>
              <div className="flex justify-between">
                <span>Samedi</span>
                <span className="font-medium text-slate-900 dark:text-white">9h00 - 14h00 GMT</span>
              </div>
              <div className="flex justify-between">
                <span>Dimanche</span>
                <span className="text-slate-400">Fermé</span>
              </div>
            </div>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-3">
              Support technique 24/7 pour les clients Enterprise.
            </p>
          </div>
        </div>
      </div>

      {/* Office Locations */}
      <section className="mb-14">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
          <Building2 className="w-5 h-5 text-rose-600 dark:text-rose-400" />
          Nos bureaux
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {offices.map((office) => (
            <div
              key={office.city}
              className="p-6 rounded-xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-800 hover:shadow-md transition-all group"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">{office.flag}</span>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-base group-hover:text-rose-700 dark:group-hover:text-rose-300 transition-colors">
                    {office.city}
                  </h3>
                  <span className="text-xs text-rose-600 dark:text-rose-400 font-medium">{office.label}</span>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-slate-400" />
                  <div>
                    <p>{office.address}</p>
                    <p>{office.country}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                  <Phone className="w-4 h-4 flex-shrink-0 text-slate-400" />
                  <a href={`tel:${office.phone}`} className="hover:text-rose-600 dark:hover:text-rose-400 transition-colors">
                    {office.phone}
                  </a>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                  <Clock className="w-4 h-4 flex-shrink-0 text-slate-400" />
                  <span>{office.hours}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Map placeholder */}
      <div className="bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 rounded-2xl p-12 text-center border border-slate-200 dark:border-slate-700">
        <MapPin className="w-10 h-10 text-slate-400 mx-auto mb-3" />
        <h3 className="text-lg font-semibold text-slate-600 dark:text-slate-300 mb-1">Carte interactive</h3>
        <p className="text-sm text-slate-400 dark:text-slate-500 max-w-md mx-auto">
          Découvrez nos 3 bureaux en Afrique. La carte interactive sera bientôt disponible.
        </p>
      </div>
    </PageShell>
  )
}
