'use client'

import {
  ShieldCheck,
  UserCircle,
  Scale,
  Users,
  ClipboardList,
  Search,
  Building2,
  Mail,
} from 'lucide-react'
import PageShell from '../page-shell'

const principles = [
  {
    title: 'Licéité, loyauté et transparence',
    description:
      'Les données personnelles sont traitées de manière licite, loyale et transparente au regard de la personne concernée. Nous informons clairement les utilisateurs sur la finalité du traitement.',
  },
  {
    title: 'Limitation des finalités',
    description:
      'Les données sont collectées pour des finalités déterminées, explicites et légitimes, et ne sont pas traitées ultérieurement d\'une manière incompatible avec ces finalités.',
  },
  {
    title: 'Minimisation des données',
    description:
      'Les données collectées sont adéquates, pertinentes et limitées à ce qui est nécessaire au regard des finalités pour lesquelles elles sont traitées.',
  },
  {
    title: 'Exactitude',
    description:
      'Les données sont exactes et, si nécessaire, mises à jour. Toutes les mesures raisonnables sont prises pour effacer ou rectifier rapidement les données inexactes.',
  },
  {
    title: 'Limitation de la conservation',
    description:
      'Les données sont conservées sous une forme permettant l\'identification des personnes concernées pendant une durée n\'excédant pas celle nécessaire aux finalités du traitement.',
  },
  {
    title: 'Intégrité et confidentialité',
    description:
      'Les données sont traitées de manière à garantir une sécurité appropriée, incluant la protection contre le traitement non autorisé ou illicite et contre la perte, la destruction ou les dégâts.',
  },
  {
    title: 'Responsabilité (Accountability)',
    description:
      'Smartly Assistant est responsable du respect de ces principes et doit pouvoir démontrer leur mise en œuvre. Nous documentons l\'ensemble de nos traitements de données.',
  },
]

export default function GdprPage() {
  return (
    <PageShell
      title="Conformité RGPD"
      subtitle="Notre engagement pour la protection de vos données personnelles"
      badge="Legal"
      badgeColor="bg-slate-600"
    >
      <div className="max-w-4xl mx-auto space-y-10">
        {/* 1. Notre engagement RGPD */}
        <section>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            1. Notre Engagement RGPD
          </h2>
          <div className="space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            <p>
              Smartly Assistant SAS s&apos;engage à respecter le Règlement Général sur la Protection des
              Données (RGPD — Règlement UE 2016/679) entré en vigueur le 25 mai 2018. La protection
              des données personnelles de nos utilisateurs, clients et partenaires est au cœur de notre
              stratégie et de nos pratiques.
            </p>
            <p>
              En tant que responsable de traitement, Smartly Assistant met en œuvre toutes les mesures
              techniques et organisationnelles nécessaires pour garantir un niveau de protection
              conforme aux exigences du RGPD. Notre approche repose sur la &ldquo;privacy by design&rdquo;
              (protection de la vie privée dès la conception) et la &ldquo;privacy by default&rdquo;
              (protection maximale par défaut).
            </p>
            <p>
              Nous avons désigné un Délégué à la Protection des Données (DPO) pour superviser notre
              conformité et servir de point de contact avec les autorités de contrôle et les personnes
              concernées.
            </p>
            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200 dark:border-blue-800">
              <p className="text-sm text-blue-800 dark:text-blue-300">
                <strong>Notre certification :</strong> Nos infrastructures et processus sont certifiés
                ISO 27001, garantissant un cadre de sécurité de l&apos;information reconnu au niveau
                international et aligné avec les exigences du RGPD.
              </p>
            </div>
          </div>
        </section>

        {/* 2. DPO */}
        <section>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <UserCircle className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            2. Délégué à la Protection des Données (DPO)
          </h2>
          <div className="space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            <p>
              Conformément à l&apos;article 37 du RGPD, Smartly Assistant a nommé un Délégué à la Protection
              des Données. Le DPO est chargé de :
            </p>
            <ul className="space-y-2 ml-4 list-disc list-outside">
              <li>Informer et conseiller le responsable de traitement et les employés</li>
              <li>Contrôler le respect du RGPD et des politiques internes de protection des données</li>
              <li>Fournir des conseils lors de l&apos;analyse d&apos;impact relative à la protection des données (AIPD)</li>
              <li>Coopérer avec la CNIL et servir de point de contact pour les personnes concernées</li>
            </ul>
            <div className="p-5 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
              <p className="text-sm">
                <strong className="text-slate-800 dark:text-slate-200">Délégué à la Protection des Données</strong>
              </p>
              <p className="text-sm">Marie Dupont</p>
              <p className="text-sm">Smartly Assistant SAS</p>
              <p className="text-sm">15 Rue de la Paix, 75002 Paris, France</p>
              <p className="text-sm">
                <a href="mailto:dpo@smartlyassistant.pro" className="text-blue-600 dark:text-blue-400 hover:underline">
                  dpo@smartlyassistant.pro
                </a>
              </p>
              <p className="text-sm">Téléphone : +33 1 23 45 67 89</p>
            </div>
          </div>
        </section>

        {/* 3. Principes de traitement */}
        <section>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <Scale className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            3. Principes de Traitement
          </h2>
          <div className="space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            <p>
              Conformément à l&apos;article 5 du RGPD, Smartly Assistant applique les principes suivants
              à tout traitement de données personnelles :
            </p>
            <div className="space-y-3">
              {principles.map((principle, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700"
                >
                  <h3 className="text-base font-medium text-slate-800 dark:text-slate-200 mb-1">
                    {principle.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{principle.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Droits des personnes */}
        <section>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            4. Droits des Personnes Concernées
          </h2>
          <div className="space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            <p>
              Le RGPD (Chapitre III) confère aux personnes concernées des droits fondamentaux sur leurs
              données personnelles. Smartly Assistant garantit le plein exercice de ces droits :
            </p>
            <div className="space-y-3">
              <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
                <h3 className="text-base font-medium text-slate-800 dark:text-slate-200 mb-1">
                  Droit d&apos;information (Art. 13-14)
                </h3>
                <p>
                  Droit d&apos;être informé de manière claire et transparente sur les traitements
                  de vos données : finalités, catégories de données, destinataires, durée de
                  conservation, et vos droits.
                </p>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
                <h3 className="text-base font-medium text-slate-800 dark:text-slate-200 mb-1">
                  Droit d&apos;accès (Art. 15)
                </h3>
                <p>
                  Droit d&apos;obtenir la confirmation que vos données sont traitées et d&apos;en
                  recevoir une copie dans un format accessible.
                </p>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
                <h3 className="text-base font-medium text-slate-800 dark:text-slate-200 mb-1">
                  Droit de rectification (Art. 16)
                </h3>
                <p>
                  Droit de demander la correction de données inexactes ou incomplètes vous concernant.
                </p>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
                <h3 className="text-base font-medium text-slate-800 dark:text-slate-200 mb-1">
                  Droit à l&apos;effacement &ldquo;Droit à l&apos;oubli&rdquo; (Art. 17)
                </h3>
                <p>
                  Droit de demander la suppression de vos données lorsque le traitement n&apos;est
                  plus nécessaire, lorsque vous retirez votre consentement, ou en cas de traitement
                  illicite.
                </p>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
                <h3 className="text-base font-medium text-slate-800 dark:text-slate-200 mb-1">
                  Droit à la limitation du traitement (Art. 18)
                </h3>
                <p>
                  Droit de demander la suspension du traitement de vos données dans certaines
                  circonstances (contestation de l&apos;exactitude, opposition, etc.).
                </p>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
                <h3 className="text-base font-medium text-slate-800 dark:text-slate-200 mb-1">
                  Droit à la portabilité (Art. 20)
                </h3>
                <p>
                  Droit de recevoir vos données dans un format structuré, couramment utilisé et
                  lisible par machine (JSON, CSV), et de demander leur transfert à un autre responsable
                  de traitement.
                </p>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
                <h3 className="text-base font-medium text-slate-800 dark:text-slate-200 mb-1">
                  Droit d&apos;opposition (Art. 21)
                </h3>
                <p>
                  Droit de vous opposer au traitement de vos données pour des raisons tenant à votre
                  situation particulière, y compris la prospection commerciale.
                </p>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
                <h3 className="text-base font-medium text-slate-800 dark:text-slate-200 mb-1">
                  Droit relatif aux décisions automatisées (Art. 22)
                </h3>
                <p>
                  Droit de ne pas faire l&apos;objet d&apos;une décision fondée exclusivement sur un
                  traitement automatisé produisant des effets juridiques ou vous affectant de manière
                  significative.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Registre des traitements */}
        <section>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <ClipboardList className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            5. Registre des Traitements
          </h2>
          <div className="space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            <p>
              Conformément à l&apos;article 30 du RGPD, Smartly Assistant tient un registre détaillé de
              l&apos;ensemble de ses activités de traitement de données personnelles. Ce registre
              comprend pour chaque traitement :
            </p>
            <ul className="space-y-2 ml-4 list-disc list-outside">
              <li>Le nom et les coordonnées du responsable de traitement</li>
              <li>Les finalités du traitement</li>
              <li>Les catégories de personnes concernées et de données personnelles</li>
              <li>Les catégories de destinataires auxquels les données sont communiquées</li>
              <li>Les transferts internationaux éventuels et les garanties associées</li>
              <li>Les délais de suppression des différentes catégories de données</li>
              <li>Les mesures de sécurité techniques et organisationnelles mises en œuvre</li>
            </ul>
            <p>
              Notre registre des traitements est régulièrement audité et mis à jour. Il est tenu à
              la disposition de la CNIL sur demande et peut être consulté par les personnes concernées
              en adressant une demande à notre DPO.
            </p>
          </div>
        </section>

        {/* 6. Analyse d'impact (DPIA) */}
        <section>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <Search className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            6. Analyse d&apos;Impact (AIPD / DPIA)
          </h2>
          <div className="space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            <p>
              Conformément à l&apos;article 35 du RGPD, Smartly Assistant réalise des Analyses d&apos;Impact
              relatives à la Protection des Données (AIPD) pour les traitements susceptibles d&apos;engendrer
              un risque élevé pour les droits et libertés des personnes concernées.
            </p>
            <p>
              Nos AIPD sont réalisées pour les traitements suivants :
            </p>
            <ul className="space-y-2 ml-4 list-disc list-outside">
              <li>Traitement des données de localisation des voyageurs</li>
              <li>Analyse comportementale via nos modèles d&apos;intelligence artificielle</li>
              <li>Surveillance et monitoring en temps réel des terminaux aéroportuaires</li>
              <li>Profiling des utilisateurs à des fins de personnalisation avancée</li>
            </ul>
            <p>
              Chaque AIPD comprend une évaluation systématique des risques, les mesures prévues
              pour y remédier, et une consultation du DPO. Le résultat de l&apos;analyse est documenté
              et révisé périodiquement ou lors de toute modification substantielle du traitement.
            </p>
            <p>
              Lorsque l&apos;AIPD indique un risque résiduel élevé, Smartly Assistant consulte la CNIL avant
              de procéder au traitement, conformément à l&apos;article 36 du RGPD.
            </p>
          </div>
        </section>

        {/* 7. Sous-traitants */}
        <section>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <Building2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            7. Sous-traitants
          </h2>
          <div className="space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            <p>
              Smartly Assistant fait appel à des sous-traitants pour certaines opérations de traitement de
              données. Conformément à l&apos;article 28 du RGPD, nous veillons à ce que chaque
              sous-traitant offre des garanties suffisantes pour mettre en œuvre les mesures
              techniques et organisationnelles appropriées.
            </p>
            <p>
              Chaque sous-traitant est lié par un contrat écrit comprenant :
            </p>
            <ul className="space-y-2 ml-4 list-disc list-outside">
              <li>L&apos;objet et la durée du traitement</li>
              <li>La nature et la finalité du traitement</li>
              <li>Le type de données personnelles et les catégories de personnes concernées</li>
              <li>Les obligations et droits du responsable de traitement</li>
              <li>L&apos;obligation de confidentialité du personnel du sous-traitant</li>
              <li>L&apos;assistance à l&apos;exercice des droits des personnes concernées</li>
              <li>L&apos;obligation de supprimer ou restituer les données en fin de contrat</li>
              <li>L&apos;autorisation d&apos;audit par Smartly Assistant ou un auditeur mandaté</li>
            </ul>
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Sous-traitant</th>
                    <th className="px-4 py-3 font-semibold">Pays</th>
                    <th className="px-4 py-3 font-semibold">Traitement</th>
                    <th className="px-4 py-3 font-semibold">Certification</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
                  {[
                    ['AWS (Amazon)', 'France (UE)', 'Hébergement & Infra', 'ISO 27001'],
                    ['Google Cloud', 'France (UE)', 'Services IA & Analytique', 'ISO 27001'],
                    ['SendGrid', 'États-Unis (SCC)', 'E-mails transactionnels', 'SOC 2 Type II'],
                    ['Stripe', 'Irlande (UE)', 'Paiements', 'PCI DSS Level 1'],
                    ['Microsoft', 'France (UE)', 'Collaboration & Support', 'ISO 27001'],
                  ].map(([name, country, processing, cert], idx) => (
                    <tr key={idx} className="bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                      <td className="px-4 py-3 font-medium text-slate-800 dark:text-slate-200">{name}</td>
                      <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{country}</td>
                      <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{processing}</td>
                      <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{cert}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              Pour les transferts hors UE, nous utilisons les clauses contractuelles types approuvées
              par la Commission européenne (décision 2021/914) ou le cadre de adéquation EU-US Data
              Privacy Framework le cas échéant.
            </p>
          </div>
        </section>

        {/* 8. Contact DPO */}
        <section>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <Mail className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            8. Contact DPO
          </h2>
          <div className="space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            <p>
              Pour toute question relative à la conformité RGPD d&apos;Smartly Assistant, pour exercer vos
              droits ou déposer une réclamation, veuillez contacter notre DPO :
            </p>
            <div className="p-5 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
              <p className="text-sm">
                <strong className="text-slate-800 dark:text-slate-200">Marie Dupont — Déléguée à la Protection des Données</strong>
              </p>
              <p className="text-sm">Smartly Assistant SAS</p>
              <p className="text-sm">15 Rue de la Paix, 75002 Paris, France</p>
              <p className="text-sm">
                <a href="mailto:dpo@smartlyassistant.pro" className="text-blue-600 dark:text-blue-400 hover:underline">
                  dpo@smartlyassistant.pro
                </a>
              </p>
              <p className="text-sm">Téléphone : +33 1 23 45 67 89</p>
            </div>
            <p>
              Délai de réponse : Nous nous engageons à traiter votre demande dans un délai maximum
              d&apos;un mois à compter de sa réception. Ce délai peut être prolongé de deux mois
              supplémentaires pour les demandes complexes, auquel cas vous serez informé dans le
              premier mois.
            </p>
            <p>
              Vous avez également le droit d&apos;introduire une réclamation auprès de la{' '}
              <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">
                CNIL
              </a>{' '}
              si vous estimez que le traitement de vos données ne respecte pas le RGPD.
            </p>
          </div>
        </section>
      </div>
    </PageShell>
  )
}
