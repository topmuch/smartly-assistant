'use client'

import { Cookie, List, Table2, Settings, RefreshCw, Mail, ChevronRight } from 'lucide-react'
import PageShell from '../page-shell'

const tocItems = [
  { id: 'quest-ce-cookie', label: '1. Qu\'est-ce qu\'un cookie ?' },
  { id: 'types-cookies', label: '2. Types de cookies' },
  { id: 'cookies-utilises', label: '3. Cookies utilisés' },
  { id: 'gestion', label: '4. Gestion des cookies' },
  { id: 'mise-a-jour', label: '5. Mise à jour' },
  { id: 'contact', label: '6. Contact' },
]

const cookies = [
  {
    name: 'aeroassist_session',
    category: 'Essentiel',
    purpose: 'Maintien de la session utilisateur et authentification',
    duration: '24 heures',
    provider: 'Smartly Assistant',
  },
  {
    name: 'aeroassist_csrf',
    category: 'Essentiel',
    purpose: 'Protection contre les attaques CSRF (Cross-Site Request Forgery)',
    duration: '24 heures',
    provider: 'Smartly Assistant',
  },
  {
    name: 'aeroassist_preferences',
    category: 'Préférence',
    purpose: 'Sauvegarde des préférences linguistiques et du thème (clair/sombre)',
    duration: '1 an',
    provider: 'Smartly Assistant',
  },
  {
    name: 'aeroassist_consent',
    category: 'Essentiel',
    purpose: 'Enregistrement du consentement aux cookies',
    duration: '1 an',
    provider: 'Smartly Assistant',
  },
  {
    name: '_ga',
    category: 'Analytique',
    purpose: 'Analyse des visites et du comportement utilisateur (Google Analytics)',
    duration: '2 ans',
    provider: 'Google',
  },
  {
    name: '_ga_*',
    category: 'Analytique',
    purpose: 'Maintien de la session analytique (Google Analytics 4)',
    duration: '2 ans',
    provider: 'Google',
  },
  {
    name: '_clck',
    category: 'Analytique',
    purpose: 'Suivi et analyse de la performance du site (Microsoft Clarity)',
    duration: '1 an',
    provider: 'Microsoft',
  },
  {
    name: '_fbp',
    category: 'Marketing',
    purpose: 'Mesure de l\'efficacité publicitaire via Meta Pixel',
    duration: '90 jours',
    provider: 'Meta',
  },
]

export default function CookiesPage() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <PageShell
      title="Politique de Cookies"
      subtitle="Dernière mise à jour : 1er janvier 2025"
      badge="Legal"
      badgeColor="bg-slate-600"
    >
      <div className="max-w-4xl mx-auto">
        {/* Table of Contents */}
        <div className="mb-10 p-6 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <List className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            Table des matières
          </h2>
          <nav className="space-y-1">
            {tocItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="w-full flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 py-1.5 px-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors text-left"
              >
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Sections */}
        <div className="space-y-10">
          {/* 1. Qu'est-ce qu'un cookie */}
          <section id="quest-ce-cookie">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <Cookie className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              1. Qu&apos;est-ce qu&apos;un cookie ?
            </h2>
            <div className="space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              <p>
                Un cookie est un petit fichier texte déposé sur votre appareil (ordinateur, tablette
                ou smartphone) lorsque vous visitez un site web. Il permet au site de mémoriser
                des informations sur votre visite, comme vos préférences, votre langue ou vos
                paramètres de connexion.
              </p>
              <p>
                Les cookies peuvent être déposés par le site que vous visitez (&ldquo;cookies propriétaires&rdquo;)
                ou par des tiers, comme des services d&apos;analyse ou de publicité (&ldquo;cookies tiers&rdquo;).
                Ils peuvent être &ldquo;persistants&rdquo; (restent sur votre appareil pendant une durée
                déterminée) ou &ldquo;de session&rdquo; (sont supprimés lorsque vous fermez votre navigateur).
              </p>
              <p>
                Les cookies sont essentiels au bon fonctionnement de nombreux sites web. Cependant,
                certains cookies peuvent être utilisés pour suivre votre navigation à travers
                différents sites. C&apos;est pourquoi la réglementation exige que vous soyez informé
                et que vous donniez votre consentement pour les cookies non essentiels.
              </p>
            </div>
          </section>

          {/* 2. Types de cookies */}
          <section id="types-cookies">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <List className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              2. Types de Cookies
            </h2>
            <div className="space-y-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              <p>Nous utilisons quatre catégories de cookies sur notre plateforme :</p>

              <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border border-emerald-200 dark:border-emerald-800">
                <h3 className="text-base font-medium text-emerald-800 dark:text-emerald-300 mb-2">
                  🟢 Cookies essentiels
                </h3>
                <p>
                  Nécessaires au fonctionnement de base du site. Ils permettent la navigation,
                  l&apos;authentification et la sécurité. Sans ces cookies, le site ne peut pas
                  fonctionner correctement. Ils ne nécessitent pas votre consentement.
                </p>
              </div>

              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200 dark:border-blue-800">
                <h3 className="text-base font-medium text-blue-800 dark:text-blue-300 mb-2">
                  🔵 Cookies analytiques
                </h3>
                <p>
                  Nous permettent de comprendre comment les visiteurs interagissent avec notre site
                  en collectant des données anonymisées (nombre de visites, pages consultées, sources
                  de trafic). Nous utilisons Google Analytics 4 et Microsoft Clarity. Votre
                  consentement est requis.
                </p>
              </div>

              <div className="p-4 bg-violet-50 dark:bg-violet-900/20 rounded-xl border border-violet-200 dark:border-violet-800">
                <h3 className="text-base font-medium text-violet-800 dark:text-violet-300 mb-2">
                  🟣 Cookies de préférence
                </h3>
                <p>
                  Permettent au site de mémoriser vos choix et préférences (langue, thème,
                  mise en page). Ils améliorent votre expérience personnalisée. Votre consentement
                  est requis.
                </p>
              </div>

              <div className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-xl border border-orange-200 dark:border-orange-800">
                <h3 className="text-base font-medium text-orange-800 dark:text-orange-300 mb-2">
                  🟠 Cookies marketing
                </h3>
                <p>
                  Utilisés pour vous proposer des publicités pertinentes et mesurer l&apos;efficacité
                  des campagnes marketing. Ils peuvent être déposés par nos partenaires publicitaires
                  (Meta, Google Ads). Votre consentement est requis.
                </p>
              </div>
            </div>
          </section>

          {/* 3. Cookies utilisés */}
          <section id="cookies-utilises">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <Table2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              3. Cookies Utilisés
            </h2>
            <div className="space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              <p>
                Le tableau ci-dessous présente l&apos;ensemble des cookies utilisés sur notre plateforme :
              </p>
              <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                    <tr>
                      <th className="px-4 py-3 font-semibold whitespace-nowrap">Nom</th>
                      <th className="px-4 py-3 font-semibold whitespace-nowrap">Catégorie</th>
                      <th className="px-4 py-3 font-semibold whitespace-nowrap">Objectif</th>
                      <th className="px-4 py-3 font-semibold whitespace-nowrap">Durée</th>
                      <th className="px-4 py-3 font-semibold whitespace-nowrap">Fournisseur</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
                    {cookies.map((cookie, idx) => (
                      <tr
                        key={idx}
                        className="bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                      >
                        <td className="px-4 py-3 font-mono text-xs text-blue-700 dark:text-blue-400 whitespace-nowrap">
                          {cookie.name}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span
                            className={`inline-block text-xs font-medium px-2 py-0.5 rounded-full ${
                              cookie.category === 'Essentiel'
                                ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300'
                                : cookie.category === 'Analytique'
                                  ? 'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300'
                                  : cookie.category === 'Préférence'
                                    ? 'bg-violet-100 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300'
                                    : 'bg-orange-100 dark:bg-orange-900/40 text-orange-700 dark:text-orange-300'
                            }`}
                          >
                            {cookie.category}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-slate-600 dark:text-slate-400 max-w-xs">
                          {cookie.purpose}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-slate-600 dark:text-slate-400">
                          {cookie.duration}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-slate-600 dark:text-slate-400">
                          {cookie.provider}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* 4. Gestion des cookies */}
          <section id="gestion">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <Settings className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              4. Gestion des Cookies
            </h2>
            <div className="space-y-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              <p>
                Vous pouvez gérer vos préférences en matière de cookies de plusieurs façons :
              </p>

              <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
                <h3 className="text-base font-medium text-slate-800 dark:text-slate-200 mb-2">
                  Via notre bannière de consentement
                </h3>
                <p>
                  Lors de votre première visite, une bannière de consentement vous permet d&apos;accepter
                  ou de refuser les cookies non essentiels. Vous pouvez modifier vos préférences à tout
                  moment en cliquant sur le lien &ldquo;Gérer les cookies&rdquo; en pied de page.
                </p>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
                <h3 className="text-base font-medium text-slate-800 dark:text-slate-200 mb-2">
                  Via les paramètres de votre navigateur
                </h3>
                <p>
                  Vous pouvez configurer votre navigateur pour bloquer ou supprimer les cookies. Voici
                  les liens vers les pages d&apos;aide des navigateurs les plus courants :
                </p>
                <ul className="mt-2 space-y-1.5 ml-4 list-disc list-outside">
                  <li>
                    <a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">
                      Google Chrome
                    </a>
                  </li>
                  <li>
                    <a href="https://support.mozilla.org/fr/kb/cookies-informations-sites-enregistrent" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">
                      Mozilla Firefox
                    </a>
                  </li>
                  <li>
                    <a href="https://support.apple.com/fr-fr/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">
                      Apple Safari
                    </a>
                  </li>
                  <li>
                    <a href="https://support.microsoft.com/fr-fr/microsoft-edge/supprimer-les-cookies-dans-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">
                      Microsoft Edge
                    </a>
                  </li>
                </ul>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
                <h3 className="text-base font-medium text-slate-800 dark:text-slate-200 mb-2">
                  Via des plateformes de consentement
                </h3>
                <p>
                  Vous pouvez exercer vos droits de consentement via la plateforme{' '}
                  <a href="https://www.youronlinechoices.com/fr/" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">
                    Your Online Choices
                  </a>{' '}
                  ou{' '}
                  <a href="https://optout.aboutads.info/?c=2&lang=FR" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">
                    Your Ad Choices
                  </a>{' '}
                  pour gérer les cookies publicitaires tiers.
                </p>
              </div>

              <div className="p-4 bg-amber-50 dark:bg-amber-900/20 rounded-xl border border-amber-200 dark:border-amber-800">
                <p className="text-sm text-amber-800 dark:text-amber-300">
                  <strong>Attention :</strong> La désactivation des cookies peut affecter certaines
                  fonctionnalités de notre site. Les cookies essentiels ne peuvent pas être désactivés
                  car ils sont nécessaires au bon fonctionnement de la plateforme.
                </p>
              </div>
            </div>
          </section>

          {/* 5. Mise à jour */}
          <section id="mise-a-jour">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <RefreshCw className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              5. Mise à jour de la Politique
            </h2>
            <div className="space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              <p>
                Smartly Assistant se réserve le droit de mettre à jour la présente Politique de Cookies à
                tout moment afin de refléter les changements dans les cookies que nous utilisons ou
                pour d&apos;autres raisons opérationnelles, légales ou réglementaires.
              </p>
              <p>
                Nous vous encourageons à consulter régulièrement cette page pour rester informé de
                l&apos;utilisation des cookies. Toute modification substantielle sera signalée par la
                mise à jour de la date de &ldquo;Dernière mise à jour&rdquo; en haut de cette page
                et, si nécessaire, par une notification sur notre site.
              </p>
            </div>
          </section>

          {/* 6. Contact */}
          <section id="contact">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <Mail className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              6. Contact
            </h2>
            <div className="space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              <p>
                Si vous avez des questions concernant notre utilisation des cookies ou la présente
                politique, n&apos;hésitez pas à nous contacter :
              </p>
              <div className="p-5 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                <p className="text-sm">
                  <strong className="text-slate-800 dark:text-slate-200">Smartly Assistant SAS</strong>
                </p>
                <p className="text-sm">
                  15 Rue de la Paix, 75002 Paris, France
                </p>
                <p className="text-sm">
                  <a href="mailto:privacy@smartlyassistant.pro" className="text-blue-600 dark:text-blue-400 hover:underline">
                    privacy@smartlyassistant.pro
                  </a>
                </p>
                <p className="text-sm">
                  Téléphone : +33 1 23 45 67 89
                </p>
              </div>
              <p>
                Pour toute réclamation relative au traitement de vos données personnelles, vous
                pouvez également contacter la{' '}
                <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">
                  CNIL (Commission Nationale de l&apos;Informatique et des Libertés)
                </a>
                .
              </p>
            </div>
          </section>
        </div>
      </div>
    </PageShell>
  )
}
