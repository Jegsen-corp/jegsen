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
    case "training":
      return {
        fact: `${amount} par participant, ${formatEuros(pricing.teamPrice)} HT par équipe`,
        cardLabel: "Forfait par participant",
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
  /** Puce « Durée » de l'en-tête, quand elle diffère de la durée courte des cartes. */
  factDuration?: string
}

function finalize(offer: OfferSource): OfferDetail {
  const price = priceLabels(offer.pricing)
  const { factDeliverable, factDuration, ...rest } = offer
  return {
    ...rest,
    facts: [
      { label: "Durée", value: factDuration ?? offer.duration },
      { label: "Prix", value: price.fact },
      { label: "Livrable", value: factDeliverable },
    ],
    deliverablesLead: offer.pricing.note,
  }
}

const offerSources: OfferSource[] = [
  {
    slug: "diagnostic-rentabilite-ia",
    metaTitle: "Diagnostic IA pour PME et ETI, ROI chiffré | Jegsen",
    metaDescription: "Diagnostic IA en une semaine, forfait de 1 500 € HT : 2 cas d'usage chiffrés, hypothèses de ROI, risques et prochaines étapes. PME et ETI, partout en France.",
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
    metaTitle: "Intégration IA et automatisation des processus | Jegsen",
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
        a: "Le workflow vous appartient. Pour qu'il reste fiable quand vos logiciels, vos documents ou les modèles d'IA évoluent, nous proposons une [maintenance et un suivi des gains](/offres/maintenance-suivi-ia), à partir de 290 € HT par mois et par workflow.",
      },
    ],
  },
  {
    slug: "programme-formation-ia",
    metaTitle: "Formation IA en entreprise et adoption | Jegsen",
    metaDescription: "Formation IA en 2 jours : 950 € HT par participant, ou 3 500 € HT pour votre équipe. Charte d'utilisation, ateliers par métier, bilan des gains.",
    kicker: "Formez vos équipes",
    title: "Programme IA et adoption",
    crumb: "Formation IA",
    lead: "Un outil que personne n'utilise ne rapporte rien. Nous formons vos équipes et encadrons les usages pour que les gains se matérialisent.",
    duration: "2 jours",
    pricing: {
      kind: "training",
      amount: 950,
      days: 2,
      minPeople: 4,
      teamPrice: 3500,
      teamMin: 3,
      teamMax: 10,
      note: "Forfait de 2 jours : 950 € HT par participant en session ouverte, maintenue dès 4 inscrits, ou 3 500 € HT pour votre équipe dans vos locaux, de 3 à 10 personnes.",
    },
    cardDeliverable: "Équipes formées, usages encadrés, indicateurs d'adoption et bilan de gains",
    factDeliverable: "Équipes formées",
    forWho: [
      "Vos salariés utilisent déjà des outils d'IA, sans règles communes.",
      "Vous avez déployé une solution et voulez qu'elle soit réellement adoptée.",
      "Vous devez organiser la maîtrise de l'IA de vos équipes (article 4 du règlement européen sur l'IA).",
    ],
    stepsLead: "Deux jours par groupe, en session ouverte ou dans vos locaux, avec un bilan fondé sur vos chiffres.",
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
        q: "Session ouverte ou formation dans vos locaux ?",
        a: "En session ouverte, chaque participant paie 950 € HT pour les deux jours, aux côtés de personnes d'autres entreprises. La session est maintenue dès quatre inscrits. Dans vos locaux, la formation coûte 3 500 € HT pour toute votre équipe, de trois à dix personnes, et les ateliers portent sur vos propres tâches.",
      },
      {
        q: "Et si nous sommes plus de dix ?",
        a: "Nous constituons un deuxième groupe, pour que chacun travaille sur ses propres tâches.",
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
   * Prix décidés le 12/12/2026 : deux paliers, Standard 290 € (MCO) et Premium 590 € HT (MCO et MCI, maintien en
   * condition d'innovation) par mois et par workflow. Premium promet une prise en charge prioritaire, sans délai chiffré,
   * et une revue d'innovation tous les six mois, avec mise en place plafonnée à deux jours de travail par semestre
   * (plafond interne, décidé le 12/12/2026 de ne pas l'afficher sur le site).
   * Hébergement et consommation des modèles d'IA : sur devis, dans la proposition.
   * Engagement décidé le 12/12/2026 : Standard 6 mois puis mois par mois (préavis d'un mois), Premium 12 mois puis
   * reconduction annuelle.
   */
  {
    slug: "maintenance-suivi-ia",
    metaTitle: "Maintenance et suivi des automatisations IA (MCO) | Jegsen",
    metaDescription: "Maintenance de vos workflows IA : supervision, correctifs, mises à jour, suivi des gains et, en Premium, les progrès de l'IA tous les six mois. Dès 290 € HT par mois.",
    kicker: "Après la mise en production",
    title: "Maintenance et suivi",
    crumb: "Maintenance IA",
    lead: "Une automatisation doit rester fiable dans la durée. Nous surveillons vos workflows, corrigeons ce qui casse et suivons les gains, mois après mois.",
    duration: "Abonnement mensuel",
    factDuration: "Abonnement mensuel, engagement 6 ou 12 mois",
    pricing: {
      kind: "perMonth",
      amount: 290,
      unit: "workflow",
      note: "290 € HT par mois et par workflow en production en Standard, 590 € HT en Premium. L'hébergement et la consommation des modèles d'IA dépendent de vos volumes : ils sont chiffrés à part, dans la proposition.",
    },
    ctaLabel: "Parler de la maintenance",
    cardDeliverable: "Workflows supervisés, corrigés et mis à jour, avec suivi des gains",
    factDeliverable: "Workflows fiables",
    followUp: true,
    tiers: [
      {
        name: "Standard",
        code: "MCO",
        amount: 290,
        commitment: "Engagement 6 mois, puis résiliable chaque mois",
        tagline: "Pour garder un workflow fiable et suivre ses gains.",
        items: [
          "Supervision et alertes",
          "Correction des anomalies",
          "Mises à jour des connecteurs et des modèles d'IA",
          "Ajustement des règles et des consignes",
          "Bilan trimestriel des gains",
          "Prise en charge le jour ouvré suivant",
        ],
      },
      {
        name: "Premium",
        code: "MCO + MCI",
        badge: "Le plus complet",
        amount: 590,
        commitment: "Engagement 12 mois, puis reconduit chaque année",
        tagline: "Pour un workflow qui suit les progrès de l'IA.",
        items: ["Tout le palier Standard", "Prise en charge prioritaire des incidents"],
        innovation: [
          "Revue d'innovation tous les six mois : les avancées de l'IA testées sur votre workflow",
          "Mise en place des améliorations utiles, sans nouveau projet à budgéter",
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
        text: "Chaque trimestre, un point fait le bilan des gains, comparés aux indicateurs d'avant l'automatisation, et décide des ajustements.",
      },
      {
        title: "Maintien en condition d'innovation",
        text: "Avec le palier Premium, tous les six mois, nous testons les avancées de l'IA sur votre workflow : nouveaux modèles, nouvelles fonctions. Celles qui améliorent la qualité ou réduisent les coûts sont mises en place.",
      },
    ],
    deliverables: [
      "Supervision et alertes de chaque workflow",
      "Correctifs et mises à jour",
      "Journal des interventions",
      "Bilan trimestriel des gains",
      "Revue d'innovation semestrielle et améliorations mises en place (palier Premium)",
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
        q: "Y a-t-il un engagement ?",
        a: "Oui, pour couvrir la mise sous supervision et, en Premium, au moins deux revues d'innovation. Le palier Standard engage pour 6 mois, puis l'abonnement devient résiliable chaque mois avec un préavis d'un mois. Le palier Premium engage pour 12 mois, puis se reconduit d'année en année.",
      },
      {
        q: "Qu'est-ce que le maintien en condition d'innovation ?",
        a: "L'IA évolue en quelques mois : nouveaux modèles, nouvelles fonctions, baisses de prix. Avec le palier Premium, tous les six mois, nous testons ces avancées sur un échantillon de vos documents et vous présentons le résultat : qualité, coût, délai de traitement. Celles qui en valent la peine sont mises en place sans nouveau projet à budgéter.",
      },
      {
        q: "Les évolutions sont-elles incluses ?",
        a: "Les ajustements de règles et de consignes sont inclus dans les deux paliers. Avec le palier Premium, les améliorations issues de la revue d'innovation le sont aussi. Une nouvelle fonctionnalité ou un nouveau processus fait l'objet d'un devis, comme un [sprint d'intégration](/offres/sprint-integration-ia).",
      },
    ],
  },
]

export const offerDetails: OfferDetail[] = offerSources.map(finalize)
