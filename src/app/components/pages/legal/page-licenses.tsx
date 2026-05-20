'use client'

import { FileCode2, BookOpen, Package } from 'lucide-react'
import PageShell from '../page-shell'

const openSourcePackages = [
  {
    name: 'React',
    license: 'MIT',
    version: '19.x',
    description: 'Bibliothèque JavaScript pour la construction d\'interfaces utilisateur',
  },
  {
    name: 'Next.js',
    license: 'MIT',
    version: '15.x',
    description: 'Framework React pour la production avec SSR, SSG et App Router',
  },
  {
    name: 'TypeScript',
    license: 'Apache-2.0',
    version: '5.x',
    description: 'Superset typé de JavaScript pour un code plus robuste',
  },
  {
    name: 'Tailwind CSS',
    license: 'MIT',
    version: '4.x',
    description: 'Framework CSS utilitaire pour un développement rapide d\'interfaces',
  },
  {
    name: 'Framer Motion',
    license: 'MIT',
    version: '12.x',
    description: 'Bibliothèque d\'animations pour React avec API déclarative',
  },
  {
    name: 'Prisma',
    license: 'Apache-2.0',
    version: '6.x',
    description: 'ORM next-generation pour Node.js et TypeScript',
  },
  {
    name: 'Lucide React',
    license: 'ISC',
    version: '0.x',
    description: 'Ensemble d\'icônes SVG beautiful & consistent pour React',
  },
  {
    name: 'shadcn/ui',
    license: 'MIT',
    version: 'latest',
    description: 'Composants UI réutilisables accessibles et personnalisables',
  },
  {
    name: 'Zustand',
    license: 'MIT',
    version: '5.x',
    description: 'Gestion d\'état client légère et flexible pour React',
  },
  {
    name: 'TanStack Query',
    license: 'MIT',
    version: '5.x',
    description: 'Bibliothèque de synchronisation de données serveur-asynchrone',
  },
  {
    name: 'Zod',
    license: 'MIT',
    version: '3.x',
    description: 'Validation de schémas TypeScript-first avec inférence de types',
  },
  {
    name: 'next-themes',
    license: 'MIT',
    version: '0.4.x',
    description: 'Gestion du thème clair/sombre pour les applications Next.js',
  },
  {
    name: 'date-fns',
    license: 'MIT',
    version: '4.x',
    description: 'Bibliothèque de manipulation de dates moderne et légère',
  },
  {
    name: 'clsx',
    license: 'MIT',
    version: '2.x',
    description: 'Utilitaire léger pour la construction conditionnelle de classNames',
  },
  {
    name: 'NextAuth.js',
    license: 'ISC',
    version: '4.x',
    description: 'Authentification complète pour les applications Next.js',
  },
]

export default function LicensesPage() {
  return (
    <PageShell
      title="Licences et Open Source"
      subtitle="Logiciels et licences utilisés par la plateforme Smartly Assistant."
      badge="Legal"
      badgeColor="bg-slate-600"
    >
      <div className="max-w-4xl mx-auto space-y-10">
        {/* 1. Licence Smartly Assistant */}
        <section>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <FileCode2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            1. Licence Smartly Assistant
          </h2>
          <div className="space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            <p>
              La plateforme Smartly Assistant est un service logiciel propriétaire proposé sous forme de SaaS
              (Software as a Service). L&apos;utilisation de la plateforme est régie par le contrat de
              licence conclu entre Smartly Assistant SAS et le client, en complément des Conditions
              Générales d&apos;Utilisation.
            </p>

            <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
              <h3 className="text-base font-medium text-slate-800 dark:text-slate-200 mb-2">
                Nature de la licence
              </h3>
              <p>
                Smartly Assistant accorde au client un droit non exclusif, non transférable, limité et
                révocable d&apos;utiliser la plateforme via internet, conformément aux termes du contrat
                de service. Cette licence est accordée pour la durée du contrat et se renouvelle
                tacitement sauf résiliation selon les modalités prévues.
              </p>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
              <h3 className="text-base font-medium text-slate-800 dark:text-slate-200 mb-2">
                Utilisations autorisées
              </h3>
              <ul className="space-y-1.5 ml-4 list-disc list-outside">
                <li>Accès à la plateforme via les interfaces web et mobile prévues à cet effet</li>
                <li>Utilisation des fonctionnalités incluses dans le plan souscrit</li>
                <li>Intégration avec les systèmes autorisés du client (APIs documentées)</li>
                <li>Création de rapports et exports dans les formats prévus par la plateforme</li>
                <li>Utilisation par le personnel autorisé du client dans le cadre de ses activités professionnelles</li>
              </ul>
            </div>

            <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-xl border border-red-200 dark:border-red-800">
              <h3 className="text-base font-medium text-red-800 dark:text-red-300 mb-2">
                Restrictions
              </h3>
              <p className="mb-2">Sauf autorisation écrite préalable d&apos;Smartly Assistant, il est interdit de :</p>
              <ul className="space-y-1.5 ml-4 list-disc list-outside text-red-700 dark:text-red-400">
                <li>Reproduire, copier, distribuer ou modifier le code source de la plateforme</li>
                <li>Effectuer une ingénierie inverse, décompiler ou désassembler la plateforme</li>
                <li>Revendre, sous-licencier ou redistribuer la plateforme à des tiers</li>
                <li>Utiliser la plateforme pour des services concurrents ou des fins illégales</li>
                <li>Contourner les limitations techniques, les restrictions d&apos;accès ou les systèmes de gestion des droits</li>
                <li>Extraire massivement des données ou des contenus de la plateforme</li>
                <li>Supprimer ou altérer les mentions de propriété intellectuelle d&apos;Smartly Assistant</li>
              </ul>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
              <h3 className="text-base font-medium text-slate-800 dark:text-slate-200 mb-2">
                Propriété intellectuelle
              </h3>
              <p>
                L&apos;ensemble de la plateforme Smartly Assistant, y compris mais sans s&apos;y limiter le code
                source, les modèles d&apos;intelligence artificielle, les bases de données, les designs,
                les logos, les textes, les graphismes et la documentation, est la propriété exclusive
                d&apos;Smartly Assistant SAS et est protégé par les lois françaises et internationales relatives
                à la propriété intellectuelle.
              </p>
              <p>
                Toute reproduction, représentation, modification, distribution ou exploitation, totale
                ou partielle, de tout ou partie des éléments de la plateforme, par quelque moyen que
                ce soit, sans l&apos;autorisation écrite préalable d&apos;Smartly Assistant, est strictement
                interdite et constitue une contrefaçon sanctionnée par le Code de la Propriété
                Intellectuelle.
              </p>
            </div>
          </div>
        </section>

        {/* 2. Bibliothèques Open Source */}
        <section>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            2. Bibliothèques Open Source
          </h2>
          <div className="space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            <p>
              Smartly Assistant utilise et intègre diverses bibliothèques et frameworks open source dans sa
              plateforme. Nous reconnaissons avec gratitude le travail de la communauté open source et
              nous nous engageons à respecter les conditions de licence de chaque composant.
            </p>
            <p>
              Le tableau ci-dessous présente les principales bibliothèques open source utilisées par
              Smartly Assistant :
            </p>

            <div className="mt-4 flex items-center gap-2 mb-2">
              <Package className="w-4 h-4 text-slate-500 dark:text-slate-400" />
              <span className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                15 packages open source
              </span>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                  <tr>
                    <th className="px-4 py-3 font-semibold whitespace-nowrap">Package</th>
                    <th className="px-4 py-3 font-semibold whitespace-nowrap">Licence</th>
                    <th className="px-4 py-3 font-semibold whitespace-nowrap">Version</th>
                    <th className="px-4 py-3 font-semibold min-w-[280px]">Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
                  {openSourcePackages.map((pkg, idx) => (
                    <tr
                      key={idx}
                      className="bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                    >
                      <td className="px-4 py-3 font-medium text-slate-800 dark:text-slate-200 whitespace-nowrap">
                        {pkg.name}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className="inline-block text-xs font-medium px-2 py-0.5 rounded-full bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300">
                          {pkg.license}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-mono text-xs text-slate-600 dark:text-slate-400 whitespace-nowrap">
                        {pkg.version}
                      </td>
                      <td className="px-4 py-3 text-slate-600 dark:text-slate-400">
                        {pkg.description}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
              <h3 className="text-base font-medium text-slate-800 dark:text-slate-200 mb-2">
                Remerciements
              </h3>
              <p>
                Smartly Assistant tient à remercier chaleureusement les contributeurs et mainteneurs de
                ces projets open source. Leur travail exceptionnel contribue de manière significative
                à la qualité et à la performance de notre plateforme.
              </p>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
              <h3 className="text-base font-medium text-slate-800 dark:text-slate-200 mb-2">
                Code source et notices de licence
              </h3>
              <p>
                Les notices de licence complètes de chaque bibliothèque open source sont incluses dans
                les fichiers distributifs de la plateforme. Pour obtenir une copie du code source des
                bibliothèques utilisées ou pour toute question relative à leurs licences, veuillez
                nous contacter à{' '}
                <a href="mailto:legal@smartlyassistant.pro" className="text-blue-600 dark:text-blue-400 hover:underline">
                  legal@smartlyassistant.pro
                </a>
                .
              </p>
            </div>

            <div className="p-4 bg-amber-50 dark:bg-amber-900/20 rounded-xl border border-amber-200 dark:border-amber-800">
              <p className="text-sm text-amber-800 dark:text-amber-300">
                <strong>Note :</strong> Cette liste reflète les bibliothèques principales utilisées par
                Smartly Assistant au 1er janvier 2025. Elle peut être mise à jour au fil des évolutions de
                notre plateforme. Les versions indiquées sont les versions actuelles au moment de la
                publication et peuvent différer des versions effectivement déployées.
              </p>
            </div>
          </div>
        </section>
      </div>
    </PageShell>
  )
}
