// Contenu extrait du site d'origine. Les chaînes acceptent **gras** et [liens](/chemin).
import type { OfferDetail, OfferPricing } from "./types"

const euros = new Intl.NumberFormat("fr-FR", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
  // « 1 900 € » et non « 1900 € » : séparateur de milliers aussi pour les nombres à 4 chiffres
  useGrouping: "always",
})

/**
 * Intl sépare les milliers par une espace fine insécable (U+202F). Avec l'interlettrage serré des titres,
 * elle devient presque invisible (« 1900 € » à l'écran) : on la remplace par une espace insécable (U+00A0).
 */
export function formatEuros(amount: number) {
  return euros.format(amount).replace(/\u202f/g, "\u00a0")
}

/** Libellés de prix dérivés du modèle de prix de chaque offre. */
export function priceLabels(pricing: OfferPricing) {
  const amount = `${formatEuros(pricing.amount)} HT`
  switch (pricing.kind) {
    case "forfait":
      return { fact: `${amount}, forfait`, cardLabel: "Forfait", card: amount, compact: amount }
    case "from":
      return { fact: `Sur devis, à partir de ${amount}`, cardLabel: "Sur devis, à partir de", card: amount, compact: `dès ${amount}` }
    case "perPerson":
      return {
        fact: `${amount} par participant`,
        cardLabel: `Dès ${pricing.minPeople} participants`,
        card: `${amount} / participant`,
        compact: `${amount} / participant`,
      }
    case "perMonth":
      return {
        fact: `À partir de ${amount} par mois et par ${pricing.unit}`,
        cardLabel: "À partir de",
        card: `${amount} / mois`,
        compact: `dès ${amount} / mois`,
      }
  }
}

type OfferSource = Omit<OfferDetail, "facts" | "deliverablesLead"> & {
  /** Puce « Livrable » de l'en-tête. */
  factDeliverable: string
}

function finalize(offer: OfferSource): OfferDetail {
  const price = priceLabels(offer.pricing)
  const { factDeliverable, ...rest } = offer
  return {
    ...rest,
    facts: [
      { label: "Durée", value: offer.duration },
      { label: "Prix", value: price.fact },
      { label: "Livrable", value: factDeliverable },
    ],
    deliverablesLead: offer.pricing.note,
  }
}

const offerSources: OfferSource[] = [
  {
    slug: "diagnostic-rentabilite-ia",
    metaTitle: "Diagnostic IA pour PME et ETI, ROI chiffré | Jegsen IA",
    metaDescription: "Diagnostic IA en une semaine, forfait de 1 500 € HT : 2 cas d'usage chiffrés, hypothèses de ROI, risques et prochaines étapes. PME et ETI, Nantes et toute la France.",
    kicker: "Pour commencer",
    title: "Diagnostic de rentabilité IA",
    crumb: "Diagnostic IA",
    lead: "En une semaine, nous identifions où l'IA rapporte vraiment dans votre entreprise, et où elle ne rapporte pas.",
    duration: "1 semaine",
    pricing: {
      kind: "forfait",
      amount: 1500,
      note: "Forfait de 1 500 € HT. Si vous enchaînez avec un projet d'intégration de 5 000 € HT ou plus, ce montant en est déduit.",
    },
    ctaLabel: "Réserver un diagnostic",
    cardDeliverable: "Plan d'action chiffré, avec hypothèses de ROI et risques",
    factDeliverable: "Plan d'action chiffré",
    forWho: [
      "Vous savez que l'IA peut vous faire gagner du temps, sans savoir par où commencer.",
      "Vous avez des équipes qui ressaisissent, trient, contrôlent ou reformulent toute la journée.",
      "Vous voulez un chiffrage avant d'engager un budget de développement.",
    ],
    stepsLead: "Deux jours de travail répartis sur une semaine : une journée avec vos équipes, puis l'analyse et la restitution.",
    steps: [
      {
        title: "Cartographie",
        text: "Une journée avec les équipes concernées : entretiens, observation de deux processus, outils et flux de documents.",
      },
      {
        title: "Mesure",
        text: "Volumes, temps passés, coûts, taux d'erreur et délais : nous partons de vos chiffres, pas de moyennes de marché.",
      },
      {
        title: "Sélection",
        text: "Deux cas d'usage retenus, chacun avec un gain estimé, un coût de mise en œuvre et un niveau de risque.",
      },
      {
        title: "Feuille de route",
        text: "Priorisation par rentabilité et faisabilité, hypothèses explicites, prochaines étapes concrètes, présentées en une heure à la direction.",
      },
    ],
    deliverables: [
      "Cartographie des processus étudiés",
      "2 cas d'usage détaillés et chiffrés",
      "Hypothèses de ROI explicites et vérifiables",
      "Analyse des risques : données, sécurité, conformité, adoption",
      "Feuille de route priorisée",
      "Restitution orale à la direction",
    ],
    showCases: true,
    faq: [
      {
        q: "Que se passe-t-il si aucun cas d'usage n'est rentable ?",
        a: "Nous vous le disons. Un diagnostic qui conclut qu'il ne faut pas investir maintenant vous évite une dépense inutile. C'est un résultat aussi utile qu'une feuille de route.",
      },
      {
        q: "De quelles données avez-vous besoin ?",
        a: "D'un accès aux personnes qui font le travail, d'exemples de documents et, si possible, de quelques indicateurs : volumes mensuels, temps de traitement, coûts. Nous travaillons avec ce qui existe.",
      },
      {
        q: "Le diagnostic engage-t-il la suite ?",
        a: "Non. Le plan d'action vous appartient : vous pouvez le réaliser en interne, avec nous ou avec un autre prestataire.",
      },
    ],
  },
  {
    slug: "sprint-integration-ia",
    metaTitle: "Intégration IA et automatisation des processus | Jegsen IA",
    metaDescription: "Un processus automatisé par l'IA mis en production en 2 à 6 semaines : documents, e-mails, comptes rendus, demandes. Intégré à votre SI, gains mesurés.",
    kicker: "Automatisez un processus",
    title: "Sprint d'intégration IA",
    crumb: "Intégration IA",
    lead: "Nous prenons un processus précis et nous le mettons en production, branché sur vos outils, avec des gains mesurés.",
    duration: "2 à 6 semaines",
    pricing: {
      kind: "from",
      amount: 2900,
      note: "Sur devis, à partir de 2 900 € HT pour un processus simple, avec un ou deux outils connectés. Au-delà, le prix dépend du nombre d'outils, des volumes et des contrôles à mettre en place. Le prix ferme vous est annoncé avant de commencer.",
    },
    cardDeliverable: "Workflow opérationnel, tests, documentation, sécurisation et mesure des gains",
    factDeliverable: "Workflow opérationnel",
    featured: true,
    forWho: [
      "Un processus répétitif mobilise vos équipes et ralentit vos délais.",
      "Vous avez identifié un cas d'usage (avec ou sans diagnostic préalable).",
      "Vous voulez une solution en production, pas une démonstration.",
    ],
    examples: [
      {
        title: "Extraction de données",
        text: "Factures, bons de livraison, commandes, contrats : les données utiles extraites et contrôlées.",
        icon: [
          {
            d: "M13 3L5 13.5h6L10 21l8-10.5h-6L13 3z",
          },
        ],
      },
      {
        title: "Traitement des e-mails",
        text: "Tri, classement, routage et brouillons de réponse pour les boîtes partagées.",
        icon: [
          {
            d: "M13 3L5 13.5h6L10 21l8-10.5h-6L13 3z",
          },
        ],
      },
      {
        title: "Comptes rendus",
        text: "Réunions, visites, interventions : un compte rendu structuré à partir de notes ou d'enregistrements.",
        icon: [
          {
            d: "M13 3L5 13.5h6L10 21l8-10.5h-6L13 3z",
          },
        ],
      },
      {
        title: "Qualification de demandes",
        text: "Demandes entrantes analysées, priorisées et transmises à la bonne personne.",
        icon: [
          {
            d: "M13 3L5 13.5h6L10 21l8-10.5h-6L13 3z",
          },
        ],
      },
      {
        title: "Tâches administratives",
        text: "Saisies, rapprochements et contrôles répétitifs automatisés, avec validation humaine.",
        icon: [
          {
            d: "M13 3L5 13.5h6L10 21l8-10.5h-6L13 3z",
          },
        ],
      },
      {
        title: "Workflows agentiques",
        text: "Des agents IA qui enchaînent les étapes d'un processus dans vos outils, avec validation humaine des actions sensibles.",
        icon: [
          {
            d: "M13 3L5 13.5h6L10 21l8-10.5h-6L13 3z",
          },
        ],
      },
      {
        title: "Cerveau d'entreprise",
        text: "Vos documents et procédures rassemblés dans une base de connaissances interrogeable, qui cite ses sources.",
        icon: [
          {
            d: "M13 3L5 13.5h6L10 21l8-10.5h-6L13 3z",
          },
        ],
      },
    ],
    stepsLead: "2 à 6 semaines, avec des points d'étape réguliers et des décisions prises sur la base de vos chiffres.",
    steps: [
      {
        title: "Cadrage",
        text: "Périmètre, données, indicateurs de référence (temps, erreurs, délais) mesurés avant toute automatisation.",
      },
      {
        title: "Construction",
        text: "Workflow branché sur vos outils existants : messagerie, GED, ERP, CRM, logiciels métiers.",
      },
      {
        title: "Tests & sécurisation",
        text: "Jeux de tests sur vos vrais documents, gestion des exceptions, droits d'accès et journalisation.",
      },
      {
        title: "Mise en production & mesure",
        text: "Déploiement, documentation, transfert aux équipes, puis comparaison des indicateurs avant / après.",
      },
    ],
    deliverables: [
      "Workflow opérationnel en production",
      "Jeux de tests et rapport de recette",
      "Documentation technique et guide d'utilisation",
      "Sécurisation : accès, journalisation, gestion des données",
      "Tableau de mesure des gains avant / après",
    ],
    showCases: true,
    faq: [
      {
        q: "Faut-il changer nos logiciels ?",
        a: "Non. Nous nous branchons sur vos outils existants. Si un logiciel n'offre aucun moyen d'intégration, nous le signalons au cadrage, avant d'engager le développement.",
      },
      {
        q: "Que se passe-t-il quand l'IA se trompe ?",
        a: "Le workflow est conçu pour cela : contrôles de cohérence automatiques et, en cas de doute, transmission à un humain. Les exceptions sont tracées et mesurées.",
      },
      {
        q: "Où sont traitées nos données ?",
        a: "Le choix des modèles et de l'hébergement fait partie du cadrage, en fonction de la sensibilité de vos données et de vos obligations (RGPD, secret professionnel, contrats clients).",
      },
      {
        q: "Et après la mise en production ?",
        a: "Le workflow vous appartient. Pour qu'il reste fiable quand vos logiciels, vos documents ou les modèles d'IA évoluent, nous proposons une [maintenance et un suivi des gains](/offres/maintenance-suivi-ia), à partir de 150 € HT par mois et par workflow.",
      },
    ],
  },
  {
    slug: "programme-formation-ia",
    metaTitle: "Formation IA en entreprise et adoption | Jegsen IA, Nantes",
    metaDescription: "Formation IA des équipes, 250 € HT par participant et par journée : charte d'utilisation, ateliers par métier et accompagnement à l'adoption, avec indicateurs et bilan des gains.",
    kicker: "Formez vos équipes",
    title: "Programme IA et adoption",
    crumb: "Formation IA",
    lead: "Un outil que personne n'utilise ne rapporte rien. Nous formons vos équipes et encadrons les usages pour que les gains se matérialisent.",
    duration: "1 à 3 journées",
    pricing: {
      kind: "perPerson",
      amount: 250,
      minPeople: 4,
      groupMax: 10,
      dayCap: 1500,
      note: "250 € HT par participant et par journée, de 4 à 10 participants par groupe : 1 000 € HT la journée au minimum, 1 500 € HT au plus. Devis selon le nombre de journées et de groupes.",
    },
    cardDeliverable: "Équipes formées, usages encadrés, indicateurs d'adoption et bilan de gains",
    factDeliverable: "Équipes formées",
    forWho: [
      "Vos salariés utilisent déjà des outils d'IA, sans règles communes.",
      "Vous avez déployé une solution et voulez qu'elle soit réellement adoptée.",
      "Vous devez organiser la maîtrise de l'IA de vos équipes (article 4 du règlement européen sur l'IA).",
    ],
    stepsLead: "1 à 3 journées par groupe, selon le nombre d'ateliers par métier, avec un bilan fondé sur vos chiffres.",
    steps: [
      {
        title: "État des lieux",
        text: "Usages actuels, niveaux de maîtrise, outils autorisés ou non, risques identifiés.",
      },
      {
        title: "Règles d'utilisation",
        text: "Charte d'usage claire : données autorisées, outils validés, vérification des résultats, responsabilités.",
      },
      {
        title: "Ateliers par métier",
        text: "Comptabilité, commerce, RH, exploitation… chaque équipe travaille sur ses propres tâches.",
      },
      {
        title: "Accompagnement & bilan",
        text: "Suivi de l'adoption, réponses aux questions, indicateurs d'usage et bilan des gains.",
      },
    ],
    deliverables: [
      "Équipes formées par métier",
      "Charte d'utilisation de l'IA",
      "Supports et cas pratiques réutilisables",
      "Indicateurs d'adoption",
      "Bilan des gains et recommandations",
    ],
    showCases: false,
    faq: [
      {
        q: "La formation peut-elle être financée par notre OPCO ?",
        a: "Une prise en charge par un OPCO suppose que l'organisme de formation soit certifié Qualiopi pour la catégorie d'actions concernée. Nous indiquons au devis si l'action est éligible.",
      },
      {
        q: "Et si nous ne sommes que deux ou trois ?",
        a: "La journée est alors facturée 1 000 € HT, le prix de quatre participants. Au-delà de dix personnes, nous constituons un deuxième groupe pour que chacun travaille sur ses propres tâches.",
      },
      {
        q: "Et pour un groupe complet ?",
        a: "La journée est plafonnée à 1 500 € HT. À partir de six participants, le prix ne bouge plus, jusqu'à dix personnes.",
      },
      {
        q: "Faut-il des connaissances techniques ?",
        a: "Non. Les ateliers partent des tâches quotidiennes de chaque équipe, pas de la technologie.",
      },
      {
        q: "Est-ce que cela répond à l'obligation de maîtrise de l'IA ?",
        a: "Le programme constitue une mesure concrète de développement de la maîtrise de l'IA et produit des traces écrites (charte, supports, participation). L'appréciation de votre conformité reste de votre ressort ou de celui de votre conseil juridique.",
      },
    ],
  },
  /**
   * Maintenance et suivi (MCO). Offre de suite, vendue par workflow en production.
   * Prix décidés le 25/10/2026 (étude tarifaire) : Essentiel 150 €, Standard 350 € et Premium 750 € HT par mois et par workflow.
   * Premium promet une prise en charge prioritaire, sans délai chiffré tant que les fondateurs sont en alternance,
   * le rapport mensuel des gains (Standard : bilan trimestriel) et une revue technique trimestrielle.
   * Hébergement et consommation des modèles d'IA : sur devis, dans la proposition.
   */
  {
    slug: "maintenance-suivi-ia",
    metaTitle: "Maintenance et suivi des automatisations IA (MCO) | Jegsen IA",
    metaDescription: "Maintenance de vos workflows IA en production : supervision, correctifs, mises à jour des connecteurs et des modèles, suivi des gains. Dès 150 € HT par mois.",
    kicker: "Après la mise en production",
    title: "Maintenance et suivi",
    crumb: "Maintenance IA",
    lead: "Une automatisation doit rester fiable dans la durée. Nous surveillons vos workflows, corrigeons ce qui casse et suivons les gains, mois après mois.",
    duration: "Abonnement mensuel",
    pricing: {
      kind: "perMonth",
      amount: 150,
      unit: "workflow",
      note: "À partir de 150 € HT par mois et par workflow en production, selon le palier. L'hébergement et la consommation des modèles d'IA dépendent de vos volumes : ils sont chiffrés à part, dans la proposition.",
    },
    ctaLabel: "Parler de la maintenance",
    cardDeliverable: "Workflows supervisés, corrigés et mis à jour, avec suivi des gains",
    factDeliverable: "Workflows fiables",
    followUp: true,
    tiers: [
      {
        name: "Essentiel",
        amount: 150,
        tagline: "Pour garder un workflow fiable.",
        items: [
          "Supervision et alertes",
          "Correction des anomalies",
          "Mises à jour des connecteurs et des modèles d'IA",
          "Prise en charge le jour ouvré suivant",
        ],
      },
      {
        name: "Standard",
        amount: 350,
        tagline: "Pour l'ajuster et suivre les gains.",
        items: [
          "Tout le palier Essentiel",
          "Ajustement des règles et des consignes",
          "Point trimestriel avec bilan des gains",
        ],
      },
      {
        name: "Premium",
        amount: 750,
        tagline: "Pour un processus clé, qui suit les progrès de l'IA.",
        items: [
          "Tout le palier Standard",
          "Prise en charge prioritaire des incidents",
          "Rapport mensuel des gains",
          "Revue technique trimestrielle : nouveaux modèles testés sur vos données",
        ],
      },
    ],
    forWho: [
      "Un workflow d'IA tourne en production et vos équipes en dépendent au quotidien.",
      "Vos logiciels, vos documents et les modèles d'IA évoluent, et le workflow doit suivre.",
      "Vous voulez continuer à mesurer les gains après la mise en production.",
    ],
    stepsLead: "Un abonnement par workflow, qui démarre à la mise en production.",
    steps: [
      {
        title: "Mise sous supervision",
        text: "Dès la mise en production : indicateurs, alertes et journal des exceptions pour chaque workflow.",
      },
      {
        title: "Surveillance",
        text: "Erreurs, lenteurs et qualité des résultats suivies en continu. Une anomalie déclenche une alerte.",
      },
      {
        title: "Correction et mises à jour",
        text: "Anomalies corrigées, connecteurs adaptés quand vos logiciels changent, modèles d'IA mis à jour quand une version évolue. Avec le palier Premium, vos demandes passent en priorité.",
      },
      {
        title: "Suivi des gains",
        text: "Avec le palier Standard, un point trimestriel fait le bilan des gains et décide des ajustements. Avec le palier Premium, un rapport mensuel compare les indicateurs à ceux d'avant l'automatisation.",
      },
      {
        title: "Revue technique",
        text: "Avec le palier Premium, chaque trimestre, nous testons les nouveaux modèles d'IA sur vos données et vous recommandons, chiffres à l'appui, ce qui améliorerait la qualité ou réduirait les coûts.",
      },
    ],
    deliverables: [
      "Supervision et alertes de chaque workflow",
      "Correctifs et mises à jour",
      "Journal des interventions",
      "Bilan trimestriel des gains (palier Standard)",
      "Rapport mensuel des gains et revue technique trimestrielle (palier Premium)",
    ],
    showCases: false,
    faq: [
      {
        q: "Pourquoi maintenir un workflow d'IA ?",
        a: "Parce que tout ce qui l'entoure évolue : vos logiciels changent, les modèles d'IA sont mis à jour ou retirés, vos documents changent de format. Sans suivi, un workflow fiable au départ se dégrade sans bruit.",
      },
      {
        q: "Comment le prix est-il calculé ?",
        a: "Par workflow en production et par mois, selon le palier choisi. L'hébergement et la consommation des modèles d'IA dépendent de vos volumes : ils sont chiffrés à part, dans la proposition.",
      },
      {
        q: "Que contient la revue technique trimestrielle ?",
        a: "Les modèles d'IA progressent vite. Chaque trimestre, nous testons les nouvelles versions pertinentes sur un échantillon de vos documents et vous présentons le résultat : qualité, coût, délai de traitement. Si un changement en vaut la peine, nous le planifions avec vous.",
      },
      {
        q: "Les évolutions sont-elles incluses ?",
        a: "Les ajustements de règles et de consignes sont inclus à partir du palier Standard. Une nouvelle fonctionnalité ou un nouveau processus fait l'objet d'un devis, comme un [sprint d'intégration](/offres/sprint-integration-ia).",
      },
    ],
  },
]

export const offerDetails: OfferDetail[] = offerSources.map(finalize)
