'use client'

import {
  FileCheck,
  Monitor,
  UserCircle,
  AlertTriangle,
  Scale,
  ShieldAlert,
  Handshake,
  XCircle,
  RefreshCw,
  Gavel,
} from 'lucide-react'
import PageShell from '../page-shell'

export default function TermsPage() {
  return (
    <PageShell
      title="Conditions d'Utilisation"
      subtitle="Dernière mise à jour : 1er janvier 2025"
      badge="Legal"
      badgeColor="bg-slate-600"
    >
      <div className="max-w-4xl mx-auto space-y-10">
        {/* 1. Acceptation des conditions */}
        <section>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <FileCheck className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            1. Acceptation des Conditions
          </h2>
          <div className="space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            <p>
              En accédant ou en utilisant les services proposés par Smartly Assistant SAS (&ldquo;Smartly Assistant&rdquo;,
              &ldquo;nous&rdquo;, &ldquo;notre&rdquo;), vous acceptez d&apos;être lié par les présentes
              Conditions d&apos;Utilisation (&ldquo;CGU&rdquo;). Si vous n&apos;acceptez pas ces conditions,
              veuillez cesser immédiatement toute utilisation de nos services.
            </p>
            <p>
              Ces CGU constituent un accord juridique entre vous (&ldquo;l&apos;Utilisateur&rdquo;, &ldquo;vous&rdquo;)
              et Smartly Assistant SAS, société immatriculée au RCS de Paris sous le numéro XXX XXX XXX, dont
              le siège social est situé au 15 Rue de la Paix, 75002 Paris, France.
            </p>
            <p>
              Smartly Assistant se réserve le droit de modifier ces CGU à tout moment. Les modifications
              prennent effet dès leur publication sur notre plateforme. Votre utilisation continue des
              services après la publication des modifications constitue votre acceptation des CGU révisées.
            </p>
            <div className="p-4 bg-amber-50 dark:bg-amber-900/20 rounded-xl border border-amber-200 dark:border-amber-800">
              <p className="text-sm text-amber-800 dark:text-amber-300">
                <strong>Important :</strong> Si vous utilisez nos services au nom d&apos;une entité
                (entreprise, administration, organisation), vous déclarez avoir l&apos;autorité de lier
                cette entité aux présentes CGU.
              </p>
            </div>
          </div>
        </section>

        {/* 2. Description du service */}
        <section>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <Monitor className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            2. Description du Service
          </h2>
          <div className="space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            <p>
              Smartly Assistant propose une plateforme d&apos;assistance voyageurs basée sur l&apos;intelligence
              artificielle, destinée aux opérateurs aéroportuaires et aux compagnies aériennes.
              Nos services comprennent notamment :
            </p>
            <ul className="space-y-2 ml-4 list-disc list-outside">
              <li>Un chatbot multilingue pour l&apos;assistance en temps réel des voyageurs</li>
              <li>La gestion automatisée des demandes d&apos;information (vols, portes, bagages, etc.)</li>
              <li>Un tableau de bord analytique pour le suivi des performances et des KPIs</li>
              <li>Des intégrations avec les systèmes existants (SITA, ARINC, BHS)</li>
              <li>Des rapports personnalisés et des alertes en temps réel</li>
              <li>Un module de gestion des réclamations voyageurs</li>
            </ul>
            <p>
              Les fonctionnalités spécifiques, les niveaux de service et les tarifs applicables sont
              définis dans le contrat de service individuel conclu entre Smartly Assistant et le client.
              Les présentes CGU s&apos;appliquent en complément de ce contrat.
            </p>
          </div>
        </section>

        {/* 3. Comptes utilisateurs */}
        <section>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <UserCircle className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            3. Comptes Utilisateurs
          </h2>
          <div className="space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            <p>
              Pour accéder à certaines fonctionnalités de nos services, vous devez créer un compte.
              Lors de l&apos;inscription, vous vous engagez à :
            </p>
            <ul className="space-y-2 ml-4 list-disc list-outside">
              <li>Fournir des informations exactes, complètes et à jour</li>
              <li>Ne pas utiliser une identité usurpée ou des informations appartenant à un tiers</li>
              <li>Maintenir la confidentialité de vos identifiants de connexion</li>
              <li>Notifier immédiatement Smartly Assistant de toute utilisation non autorisée de votre compte</li>
              <li>Ne pas créer de comptes multiples sans autorisation préalable</li>
            </ul>
            <p>
              Vous êtes seul responsable de toutes les activités réalisées à partir de votre compte.
              Smartly Assistant ne saurait être tenu responsable des dommages résultant d&apos;une utilisation
              non autorisée de votre compte due à votre négligence.
            </p>
            <p>
              Smartly Assistant se réserve le droit de suspendre ou de résilier tout compte en cas de
              violation des présentes CGU, d&apos;activité suspecte ou d&apos;inactivité prolongée
              (supérieure à 12 mois) après notification préalable.
            </p>
          </div>
        </section>

        {/* 4. Utilisation acceptable */}
        <section>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            4. Utilisation Acceptable
          </h2>
          <div className="space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            <p>
              Vous vous engagez à utiliser nos services de manière responsable et conformément à
              toutes les lois et réglementations applicables. Il vous est interdit de :
            </p>
            <ul className="space-y-2 ml-4 list-disc list-outside">
              <li>Utiliser les services à des fins illégales, frauduleuses ou nuisibles</li>
              <li>Tenter de contourner les mesures de sécurité ou d&apos;authentification</li>
              <li>Introduire des virus, malware ou tout code malveillant dans les systèmes</li>
              <li>Surcharger ou perturber les serveurs et réseaux sous-jacents</li>
              <li>Extraire, scraper ou collecter massivement des données via nos services</li>
              <li>Contourner les restrictions d&apos;accès ou les limites d&apos;utilisation</li>
              <li>Utiliser les services pour de l&apos;ingénierie inverse de nos algorithmes d&apos;IA</li>
              <li>Se faire passer pour Smartly Assistant ou un de ses partenaires</li>
            </ul>
            <p>
              Toute violation de ces règles pourra entraîner la suspension immédiate de votre accès,
              sans préjudice de toute autre action légale qu&apos;Smartly Assistant jugerait nécessaire.
            </p>
          </div>
        </section>

        {/* 5. Propriété intellectuelle */}
        <section>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <Scale className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            5. Propriété Intellectuelle
          </h2>
          <div className="space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            <p>
              L&apos;ensemble des contenus, fonctionnalités, designs, logos, marques, textes, graphismes,
              logiciels, modèles d&apos;IA et toute autre création originale mis à disposition via les
              services sont la propriété exclusive d&apos;Smartly Assistant ou de ses concédants de licence.
            </p>
            <p>
              Les présentes CGU ne vous accordent qu&apos;un droit limité, non exclusif, non transférable
              et révocable d&apos;utiliser les services conformément à leur finalité. Aucune licence,
              cession ou transfert de droits de propriété intellectuelle n&apos;est effectué par les
              présentes.
            </p>
            <p>
              Vous vous interdisez de reproduire, distribuer, modifier, adapter, créer des œuvres
              dérivées, vendre ou exploiter commercialement tout ou partie des services sans
              l&apos;autorisation écrite préalable d&apos;Smartly Assistant.
            </p>
          </div>
        </section>

        {/* 6. Limitation de responsabilité */}
        <section>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            6. Limitation de Responsabilité
          </h2>
          <div className="space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            <p>
              Smartly Assistant fournit ses services &ldquo;en l&apos;état&rdquo; (&ldquo;as is&rdquo;) et
              &ldquo;selon disponibilité&rdquo;. Sous réserve des dispositions légales impératives,
              Smartly Assistant ne garantit pas que :
            </p>
            <ul className="space-y-2 ml-4 list-disc list-outside">
              <li>Les services seront disponibles de manière ininterrompue, sécurisée ou sans erreur</li>
              <li>Les résultats obtenus via nos services seront exacts ou fiables à 100 %</li>
              <li>Les défauts ou erreurs seront corrigés dans un délai déterminé</li>
              <li>Les services répondront parfaitement à vos besoins spécifiques</li>
            </ul>
            <p>
              Smartly Assistant ne saurait être tenu responsable des dommages indirects, accessoires,
              spéciaux, consécutifs ou punitifs, y compris mais sans s&apos;y limiter, la perte de
              données, de revenus ou d&apos;opportunités commerciales, résultant de l&apos;utilisation
              ou de l&apos;impossibilité d&apos;utiliser nos services.
            </p>
            <p>
              La responsabilité totale d&apos;Smartly Assistant est limitée au montant effectivement payé par
              le client au titre des services concernés au cours des 12 derniers mois précédant
              l&apos;événement générateur de responsabilité.
            </p>
          </div>
        </section>

        {/* 7. Indemnisation */}
        <section>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <Handshake className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            7. Indemnisation
          </h2>
          <div className="space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            <p>
              Vous acceptez d&apos;indemniser, défendre et dégager de toute responsabilité Smartly Assistant,
              ses dirigeants, employés, affiliés et partenaires pour toute réclamation, action en
              justice, dommage, perte, coût ou dépense (y compris les honoraires d&apos;avocats)
              découlant de :
            </p>
            <ul className="space-y-2 ml-4 list-disc list-outside">
              <li>Votre violation des présentes CGU</li>
              <li>Votre utilisation non autorisée ou abusive des services</li>
              <li>Votre violation de tout droit de tiers, y compris les droits de propriété intellectuelle</li>
              <li>Votre non-respect des lois et réglementations applicables</li>
            </ul>
            <p>
              Smartly Assistant vous informera promptement de toute réclamation et vous accordera le contrôle
              de la défense, sous réserve de votre droit de participer à celle-ci à vos propres frais.
            </p>
          </div>
        </section>

        {/* 8. Résiliation */}
        <section>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <XCircle className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            8. Résiliation
          </h2>
          <div className="space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            <p>
              Vous pouvez résilier votre accès aux services à tout moment en nous adressant un
              préavis écrit de 30 jours. Smartly Assistant peut résilier les présentes CGU dans les cas suivants :
            </p>
            <ul className="space-y-2 ml-4 list-disc list-outside">
              <li>
                <strong>Résiliation pour motif légitime :</strong> Avec un préavis de 30 jours, par
                notification écrite.
              </li>
              <li>
                <strong>Résiliation immédiate :</strong> En cas de violation grave ou répétée des
                CGU, d&apos;utilisation frauduleuse, ou d&apos;activité illicite, sans préavis.
              </li>
              <li>
                <strong>Force majeure :</strong> En cas d&apos;événement indépendant de notre volonté
                rendant impossible la fourniture des services.
              </li>
            </ul>
            <p>
              À la résiliation, vous cesserez immédiatement d&apos;utiliser les services. Les
              dispositions relatives à la propriété intellectuelle, la limitation de responsabilité,
              l&apos;indemnisation et le choix de la loi applicable survivront à la résiliation.
            </p>
          </div>
        </section>

        {/* 9. Modifications */}
        <section>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <RefreshCw className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            9. Modifications
          </h2>
          <div className="space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            <p>
              Smartly Assistant se réserve le droit de modifier les présentes CGU à tout moment. Les
              modifications seront notifiées aux utilisateurs par :
            </p>
            <ul className="space-y-2 ml-4 list-disc list-outside">
              <li>Publication de la version mise à jour sur notre plateforme</li>
              <li>Notification par e-mail pour les modifications substantielles</li>
              <li>Affichage d&apos;une bannette d&apos;information lors de votre prochaine connexion</li>
            </ul>
            <p>
              Les modifications prennent effet à la date de leur publication. Si vous n&apos;acceptez
              pas les CGU modifiées, vous devez cesser d&apos;utiliser les services et demander la
              résiliation de votre compte dans les 30 jours suivant la notification.
            </p>
            <p>
              Smartly Assistant s&apos;efforcera de maintenir un historique des versions précédentes des CGU
              et de les rendre accessibles sur demande.
            </p>
          </div>
        </section>

        {/* 10. Droit applicable */}
        <section>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <Gavel className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            10. Droit Applicable et Juridiction Compétente
          </h2>
          <div className="space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            <p>
              Les présentes CGU sont régies par le droit français, sans égard à ses règles de
              conflits de lois. En cas de litige relatif à l&apos;interprétation ou à l&apos;exécution
              des présentes CGU, les parties s&apos;engagent à rechercher une solution amiable dans un
              délai de 30 jours.
            </p>
            <p>
              À défaut de résolution amiable, tout litige sera soumis à la compétence exclusive des
              tribunaux de Paris, sous réserve des dispositions applicables en matière de juridiction
              obligatoire.
            </p>
            <p>
              Pour les utilisateurs situés dans l&apos;Union européenne, vous bénéficiez des
              protections offertes par le droit de l&apos;UE en matière de protection des consommateurs,
              qui prévalent en cas de conflit avec le droit français.
            </p>
            <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                <strong className="text-slate-800 dark:text-slate-200">Contact :</strong> Pour toute
                question relative aux présentes CGU, veuillez nous contacter à{' '}
                <a href="mailto:legal@smartlyassistant.pro" className="text-blue-600 dark:text-blue-400 hover:underline">
                  legal@smartlyassistant.pro
                </a>
              </p>
            </div>
          </div>
        </section>
      </div>
    </PageShell>
  )
}
