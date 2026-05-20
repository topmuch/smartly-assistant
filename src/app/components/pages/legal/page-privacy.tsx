'use client'

import { Shield, Database, Lock, UserCheck, Mail, ChevronRight } from 'lucide-react'
import PageShell from '../page-shell'

const tocItems = [
  { id: 'introduction', label: '1. Introduction' },
  { id: 'donnees-collectees', label: '2. Données Collectées' },
  { id: 'utilisation', label: '3. Utilisation des Données' },
  { id: 'base-legale', label: '4. Base Légale' },
  { id: 'partage', label: '5. Partage des Données' },
  { id: 'securite', label: '6. Sécurité' },
  { id: 'droits', label: '7. Vos Droits' },
  { id: 'contact', label: '8. Contact DPO' },
]

export default function PrivacyPage() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <PageShell
      title="Politique de Confidentialité"
      subtitle="Dernière mise à jour : 1er janvier 2025"
      badge="Legal"
      badgeColor="bg-slate-600"
    >
      <div className="max-w-4xl mx-auto">
        {/* Table of Contents */}
        <div className="mb-10 p-6 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <Database className="w-5 h-5 text-blue-600 dark:text-blue-400" />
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
          {/* 1. Introduction */}
          <section id="introduction">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <Shield className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              1. Introduction
            </h2>
            <div className="space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              <p>
                Smartly Assistant SAS (&ldquo;Smartly Assistant&rdquo;, &ldquo;nous&rdquo;, &ldquo;notre&rdquo;) s&apos;engage à
                protéger la vie privée de ses utilisateurs. La présente Politique de Confidentialité décrit
                les types de données personnelles que nous collectons, les raisons pour lesquelles nous les
                collectons, et la manière dont nous les utilisons, les partageons et les protégeons.
              </p>
              <p>
                Cette politique s&apos;applique à tous les services proposés par Smartly Assistant, notamment notre
                plateforme d&apos;assistance voyageurs en aéroport, notre application mobile, nos services
                de chatbot IA et tout autre service associé (collectivement, les &ldquo;Services&rdquo;).
              </p>
              <p>
                En utilisant nos Services, vous acceptez la collecte et le traitement de vos données
                personnelles conformément à la présente politique. Si vous n&apos;acceptez pas les termes
                de cette politique, veuillez ne pas utiliser nos Services.
              </p>
              <p>
                Smartly Assistant SAS est immatriculée au Registre du Commerce et des Sociétés de Paris sous le
                numéro XXX XXX XXX. Notre siège social est situé au 15 Rue de la Paix, 75002 Paris, France.
              </p>
            </div>
          </section>

          {/* 2. Données Collectées */}
          <section id="donnees-collectees">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <Database className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              2. Données Collectées
            </h2>
            <div className="space-y-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              <p>Nous collectons les catégories de données suivantes :</p>

              <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
                <h3 className="text-base font-medium text-slate-800 dark:text-slate-200 mb-2">
                  Données d&apos;identification
                </h3>
                <ul className="space-y-1.5 ml-4 list-disc list-outside text-slate-600 dark:text-slate-400">
                  <li>Nom et prénom</li>
                  <li>Adresse e-mail professionnelle</li>
                  <li>Numéro de téléphone</li>
                  <li>Nom de l&apos;entreprise et fonction</li>
                  <li>Adresse postale de l&apos;entreprise</li>
                </ul>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
                <h3 className="text-base font-medium text-slate-800 dark:text-slate-200 mb-2">
                  Données d&apos;utilisation
                </h3>
                <ul className="space-y-1.5 ml-4 list-disc list-outside text-slate-600 dark:text-slate-400">
                  <li>Historique des requêtes au chatbot</li>
                  <li>Pages visitées et temps passé</li>
                  <li>Fonctionnalités utilisées</li>
                  <li>Préférences linguistiques</li>
                  <li>Données de localisation (uniquement si consenti)</li>
                </ul>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
                <h3 className="text-base font-medium text-slate-800 dark:text-slate-200 mb-2">
                  Informations sur l&apos;appareil
                </h3>
                <ul className="space-y-1.5 ml-4 list-disc list-outside text-slate-600 dark:text-slate-400">
                  <li>Type d&apos;appareil et système d&apos;exploitation</li>
                  <li>Type et version du navigateur</li>
                  <li>Adresse IP (anonymisée)</li>
                  <li>Identifiants de session</li>
                </ul>
              </div>
            </div>
          </section>

          {/* 3. Utilisation des Données */}
          <section id="utilisation">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              3. Utilisation des Données
            </h2>
            <div className="space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              <p>
                Nous utilisons les données personnelles collectées pour les finalités suivantes :
              </p>
              <ul className="space-y-2 ml-4 list-disc list-outside">
                <li>
                  <strong className="text-slate-800 dark:text-slate-200">Prestation de services :</strong> Fournir
                  et maintenir nos services d&apos;assistance voyageurs, traiter les demandes de support,
                  et personnaliser l&apos;expérience utilisateur.
                </li>
                <li>
                  <strong className="text-slate-800 dark:text-slate-200">Communication :</strong> Envoyer des
                  notifications de service, des mises à jour de sécurité, et répondre à vos demandes
                  d&apos;information. Nous n&apos;envoyons jamais de communications marketing sans votre
                  consentement explicite.
                </li>
                <li>
                  <strong className="text-slate-800 dark:text-slate-200">Analytique :</strong> Analyser
                  l&apos;utilisation de nos services pour améliorer nos produits, détecter les problèmes
                  techniques et optimiser les performances. Les données analytiques sont anonymisées dans
                  la mesure du possible.
                </li>
                <li>
                  <strong className="text-slate-800 dark:text-slate-200">Conformité légale :</strong> Respecter
                  nos obligations réglementaires, notamment en matière de sécurité aéroportuaire et de
                  protection des données.
                </li>
                <li>
                  <strong className="text-slate-800 dark:text-slate-200">Amélioration de l&apos;IA :</strong> Entraîner
                  et améliorer nos modèles d&apos;intelligence artificielle dans le but d&apos;offrir un
                  service plus performant. Les données utilisées à cette fin sont anonymisées ou
                  pseudonymisées.
                </li>
              </ul>
            </div>
          </section>

          {/* 4. Base Légale */}
          <section id="base-legale">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <Lock className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              4. Base Légale du Traitement
            </h2>
            <div className="space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              <p>
                Conformément au Règlement Général sur la Protection des Données (RGPD), chaque
                traitement de données personnelles repose sur une base légale. Nous traitons vos
                données sur les bases suivantes :
              </p>
              <ul className="space-y-2 ml-4 list-disc list-outside">
                <li>
                  <strong className="text-slate-800 dark:text-slate-200">Consentement (Art. 6(1)(a)) :</strong> Pour
                  les traitements liés aux cookies non essentiels, aux communications marketing et à la
                  collecte de données de localisation.
                </li>
                <li>
                  <strong className="text-slate-800 dark:text-slate-200">Exécution contractuelle (Art. 6(1)(b)) :</strong> Pour
                  les données nécessaires à la fourniture de nos services dans le cadre de notre contrat.
                </li>
                <li>
                  <strong className="text-slate-800 dark:text-slate-200">Intérêt légitime (Art. 6(1)(f)) :</strong> Pour
                  l&apos;analyse anonymisée, la sécurité des systèmes et la prévention de la fraude.
                </li>
                <li>
                  <strong className="text-slate-800 dark:text-slate-200">Obligation légale (Art. 6(1)(c)) :</strong> Pour
                  le respect de nos obligations comptables, fiscales et réglementaires.
                </li>
              </ul>
            </div>
          </section>

          {/* 5. Partage des Données */}
          <section id="partage">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <Shield className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              5. Partage des Données
            </h2>
            <div className="space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              <p>
                Smartly Assistant ne vend jamais vos données personnelles à des tiers. Nous pouvons partager
                vos données uniquement dans les cas suivants :
              </p>
              <ul className="space-y-2 ml-4 list-disc list-outside">
                <li>
                  <strong className="text-slate-800 dark:text-slate-200">Prestataires de services :</strong> Nous
                  faisons appel à des prestataires de confiance (hébergement, support, analytique) qui
                  traitent vos données en notre nom et selon nos instructions strictes. Tous nos
                  sous-traitants sont soumis à des accords de traitement conformes au RGPD.
                </li>
                <li>
                  <strong className="text-slate-800 dark:text-slate-200">Partenaires aéroportuaires :</strong> Avec
                  votre consentement, nous pouvons partager des données avec les opérateurs aéroportuaires
                  partenaires pour améliorer la qualité du service.
                </li>
                <li>
                  <strong className="text-slate-800 dark:text-slate-200">Obligations légales :</strong> Si la loi
                  l&apos;exige, nous pouvons divulguer vos données aux autorités compétentes, notamment
                  dans le cadre d&apos;enquêtes judiciaires ou de sécurité nationale.
                </li>
                <li>
                  <strong className="text-slate-800 dark:text-slate-200">Fusion ou acquisition :</strong> En cas de
                  fusion, acquisition ou vente d&apos;actifs, vos données pourront être transférées au
                  successeur avec les mêmes garanties de protection.
                </li>
              </ul>
              <p>
                Pour une liste complète de nos sous-traitants, veuillez consulter notre page dédiée à la
                conformité RGPD ou contacter notre DPO.
              </p>
            </div>
          </section>

          {/* 6. Sécurité */}
          <section id="securite">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <Lock className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              6. Sécurité des Données
            </h2>
            <div className="space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              <p>
                La sécurité de vos données est une priorité absolue pour Smartly Assistant. Nous mettons en
                œuvre des mesures techniques et organisationnelles de haut niveau pour protéger vos
                informations :
              </p>
              <ul className="space-y-2 ml-4 list-disc list-outside">
                <li>
                  <strong className="text-slate-800 dark:text-slate-200">Chiffrement :</strong> Toutes les
                  données en transit sont chiffrées via TLS 1.3. Les données au repos sont chiffrées
                  avec AES-256.
                </li>
                <li>
                  <strong className="text-slate-800 dark:text-slate-200">Contrôle d&apos;accès :</strong> Accès
                  strictement limité aux seules personnes qui en ont besoin, avec authentification
                  multi-facteurs et gestion fine des permissions.
                </li>
                <li>
                  <strong className="text-slate-800 dark:text-slate-200">Certification ISO 27001 :</strong> Nos
                  infrastructures sont certifiées ISO 27001, garantissant un niveau de sécurité
                  reconnu internationalement.
                </li>
                <li>
                  <strong className="text-slate-800 dark:text-slate-200">Audits réguliers :</strong> Nous
                  réalisons des audits de sécurité trimestriels et des tests de pénétration annuels
                  par des prestataires indépendants.
                </li>
                <li>
                  <strong className="text-slate-800 dark:text-slate-200">Plan de reprise :</strong> Sauvegardes
                  quotidiennes avec plan de reprise d&apos;activité et temps de restauration garanti
                  inférieur à 4 heures.
                </li>
              </ul>
            </div>
          </section>

          {/* 7. Vos Droits */}
          <section id="droits">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              7. Vos Droits
            </h2>
            <div className="space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              <p>
                Conformément au RGPD et à la loi Informatique et Libertés, vous disposez des droits
                suivants sur vos données personnelles :
              </p>
              <ul className="space-y-2 ml-4 list-disc list-outside">
                <li>
                  <strong className="text-slate-800 dark:text-slate-200">Droit d&apos;accès (Art. 15) :</strong> Obtenir
                  la confirmation que vos données sont traitées et en recevoir une copie.
                </li>
                <li>
                  <strong className="text-slate-800 dark:text-slate-200">Droit de rectification (Art. 16) :</strong> Demander
                  la correction de données inexactes ou incomplètes.
                </li>
                <li>
                  <strong className="text-slate-800 dark:text-slate-200">Droit à l&apos;effacement (Art. 17) :</strong> Demander
                  la suppression de vos données dans les cas prévus par la réglementation.
                </li>
                <li>
                  <strong className="text-slate-800 dark:text-slate-200">Droit à la limitation (Art. 18) :</strong> Demander
                  la limitation du traitement de vos données dans certaines circonstances.
                </li>
                <li>
                  <strong className="text-slate-800 dark:text-slate-200">Droit à la portabilité (Art. 20) :</strong> Recevoir
                  vos données dans un format structuré et courant, ou demander leur transfert à un
                  autre responsable de traitement.
                </li>
                <li>
                  <strong className="text-slate-800 dark:text-slate-200">Droit d&apos;opposition (Art. 21) :</strong> Vous
                  opposer au traitement de vos données pour des raisons légitimes.
                </li>
                <li>
                  <strong className="text-slate-800 dark:text-slate-200">Droit de retrait du consentement :</strong> Retirer
                  votre consentement à tout moment sans affecter la licéité du traitement effectué
                  avant le retrait.
                </li>
              </ul>
              <p>
                Pour exercer l&apos;un de ces droits, veuillez contacter notre DPO à l&apos;adresse
                indiquée ci-dessous. Nous nous engageons à répondre dans un délai d&apos;un mois à
                compter de la réception de votre demande.
              </p>
            </div>
          </section>

          {/* 8. Contact DPO */}
          <section id="contact">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <Mail className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              8. Contact DPO
            </h2>
            <div className="space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              <p>
                Pour toute question relative à la présente politique ou pour exercer vos droits,
                vous pouvez contacter notre Délégué à la Protection des Données :
              </p>
              <div className="p-5 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                <p className="text-sm">
                  <strong className="text-slate-800 dark:text-slate-200">Délégué à la Protection des Données</strong>
                </p>
                <p className="text-sm">
                  Smartly Assistant SAS
                </p>
                <p className="text-sm">
                  15 Rue de la Paix, 75002 Paris, France
                </p>
                <p className="text-sm">
                  <a href="mailto:dpo@smartlyassistant.pro" className="text-blue-600 dark:text-blue-400 hover:underline">
                    dpo@smartlyassistant.pro
                  </a>
                </p>
                <p className="text-sm">
                  Téléphone : +33 1 23 45 67 89
                </p>
              </div>
              <p>
                Si vous estimez que le traitement de vos données constitue une violation du RGPD,
                vous avez le droit d&apos;introduire une réclamation auprès de la Commission Nationale
                de l&apos;Informatique et des Libertés (CNIL) :{' '}
                <a
                  href="https://www.cnil.fr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 dark:text-blue-400 hover:underline"
                >
                  www.cnil.fr
                </a>
              </p>
            </div>
          </section>
        </div>
      </div>
    </PageShell>
  )
}
