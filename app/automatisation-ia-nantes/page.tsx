import Link from "next/link"
import type { Metadata } from "next"
import { Scene, UNE_LIGNE } from "@/components/huile/cas"
import { Appel, Boutons, Colonnes, Faq, Miettes, TeteSection } from "@/components/huile/ui"
import { JsonLd } from "@/components/site/json-ld"
import { caseHref, processCases } from "@/lib/content/cases"
import { pageMeta } from "@/lib/metadata"
import { site } from "@/lib/site"

const path = "/automatisation-ia-nantes"
const title = "Automatisation IA à Nantes pour PME et ETI | Jegsen"
const description =
  "Automatisation des processus par l'IA à Nantes : factures, e-mails, bons de livraison, demandes. Branchée sur vos outils, exceptions validées par une personne."

export const metadata: Metadata = pageMeta({ title, description, path })

const steps = [
  {
    title: "Un échange sur un processus précis",
    text: "30 minutes, dans vos locaux à Nantes ou en visio. Nous regardons comment le travail se fait aujourd'hui : qui reçoit quoi, combien de fois, et où se perd le temps.",
  },
  {
    title: "Un chiffrage avant de construire",
    text: "Volumes, temps passé, taux d'erreur, gain attendu. Si l'automatisation n'est pas rentable sur ce processus, nous le disons et nous nous arrêtons là.",
  },
  {
    title: "Une mise en production dans vos outils",
    text: "Le workflow est branché sur votre messagerie, votre GED, votre ERP ou votre logiciel métier. Un sprint d'intégration dure de deux à six semaines.",
  },
  {
    title: "Des exceptions confiées à une personne",
    text: "Les cas incertains sont transmis à un collaborateur avec les éléments utiles. Chaque action est tracée, et les gains sont mesurés par rapport au point de départ.",
  },
]

const faq = [
  {
    q: "Quels processus peut-on automatiser avec l'IA ?",
    a: "Ceux qui reposent sur la lecture, le tri, la vérification et la ressaisie d'informations : factures fournisseurs, bons de livraison, e-mails entrants, demandes de devis, comptes rendus. Plus le volume est régulier et les règles claires, plus le gain est net.",
  },
  {
    q: "Quelle différence avec une automatisation classique ?",
    a: "Une automatisation classique suit des règles fixes et bute sur les documents ou les messages qui varient. L'IA sait lire un document non standard ou comprendre une demande formulée librement. Nous combinons les deux : des règles là où elles suffisent, l'IA là où le contenu varie.",
  },
  {
    q: "Combien coûte une automatisation par l'IA ?",
    a: "Un sprint d'intégration est établi sur devis, à partir de 2 900 € HT pour un processus simple, selon les outils à connecter. Le diagnostic de rentabilité, forfait de 1 500 € HT, permet de chiffrer le gain avant d'engager ce budget : il est déduit des projets de 5 000 € HT ou plus.",
  },
  {
    q: "Faut-il changer de logiciels ?",
    a: "Non. L'automatisation se branche sur les outils que vos équipes utilisent déjà. Si un logiciel ne permet aucun échange de données, nous le signalons au moment du chiffrage.",
  },
  {
    q: "Que se passe-t-il quand l'IA se trompe ?",
    a: "Chaque workflow comporte des contrôles de cohérence. Ce qui ne passe pas les contrôles, ou ce qui engage l'entreprise (paiement, envoi à un client), est soumis à une validation humaine avant toute action.",
  },
  {
    q: "Intervenez-vous autour de Nantes ?",
    a: "Oui, dans toute la Loire-Atlantique et les Pays de la Loire, de Saint-Nazaire à Ancenis, sur site aux étapes qui le demandent. Ailleurs en France, le travail se fait à distance avec des déplacements ponctuels.",
  },
]

const creux = { margin: 0, fontSize: "clamp(48px,5.3vw,76px)", WebkitTextStroke: "1px rgba(223,227,255,.7)" } as const

export default function AutomatisationNantesPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": `${site.url}${path}#service`,
          name: "Automatisation des processus par l'IA à Nantes",
          serviceType: "Automatisation des processus métier par l'intelligence artificielle",
          description,
          url: `${site.url}${path}`,
          provider: { "@id": `${site.url}/#organisation` },
          areaServed: [
            { "@type": "City", name: "Nantes" },
            { "@type": "AdministrativeArea", name: "Loire-Atlantique" },
            { "@type": "AdministrativeArea", name: "Pays de la Loire" },
          ],
          audience: { "@type": "BusinessAudience", name: "PME et ETI" },
        }}
      />

      <section className="wrap haut">
        <Miettes items={[{ label: "Automatisation IA à Nantes" }]} />
        <div className="g-split heros-nantes" style={{ marginTop: 64, alignItems: "end" }}>
          <div>
            <h1 className="h1" style={{ fontSize: "clamp(40px,5.6vw,80px)", maxWidth: "14ch", lineHeight: 1.02 }}>
              Automatisation IA à Nantes, branchée sur vos outils.
            </h1>
            <p className="lead" style={{ marginTop: 32, maxWidth: "44ch" }}>
              Jegsen automatise les tâches de lecture, de tri et de ressaisie des PME et ETI nantaises : factures, bons de livraison, e-mails, demandes clients. L'IA traite le volume, vos équipes gardent les décisions.
            </p>
            <Boutons cta={{ href: "/contact?offre=sprint-integration-ia", label: "Parler d'un processus" }} lien={{ href: "/offres/diagnostic-rentabilite-ia", label: "Chiffrer le gain d'abord" }} style={{ marginTop: 44 }} />
          </div>
          <div className="coordonnees">
            <p className="creux" style={creux}>47°13′ N</p>
            <p className="creux" style={{ ...creux, marginTop: 6 }}>1°33′ O</p>
            <p className="surtitre" style={{ marginTop: 22, color: "var(--gris-fonce)" }}>Nantes, Loire-Atlantique</p>
          </div>
        </div>
      </section>

      <section className="wrap sec">
        <TeteSection titre="Les processus qui coûtent le plus de temps." />
        <div className="g-3" style={{ marginTop: 48, gap: "56px 40px" }}>
          {processCases.map((c) => (
            <Link key={c.slug} href={caseHref(c.slug)} style={{ display: "block" }}>
              <Scene slug={c.slug} padding="14px 28px" />
              <h3 className="h3" style={{ marginTop: 20, fontSize: 24 }}>{c.shortTitle}</h3>
              <p className="corps" style={{ marginTop: 8, fontSize: 16 }}>{UNE_LIGNE[c.slug]}</p>
            </Link>
          ))}
        </div>
      </section>

      <Colonnes titre="Du premier échange à la mise en production." steps={steps} />

      <section className="wrap sec">
        <div className="g-split">
          <h2 className="h2">L'IA là où le contenu varie, des règles là où elles suffisent.</h2>
          <div>
            <p className="corps" style={{ margin: "0 0 22px", fontSize: 19 }}>
              L'IA lit un document non standard, comprend une demande écrite librement, et en extrait les informations utiles. Nous la réservons aux étapes qui en ont besoin, et gardons des règles simples partout ailleurs, plus prévisibles et moins coûteuses.
            </p>
            <p className="corps" style={{ margin: 0, fontSize: 19 }}>
              Quand les demandes sont trop variées pour un enchaînement fixe, nous concevons des{" "}
              <Link href={caseHref("workflows-agentiques")} className="souligne">
                workflows agentiques
              </Link>
              , toujours avec une validation humaine aux étapes qui engagent l'entreprise.
            </p>
          </div>
        </div>
      </section>

      <section className="wrap sec">
        <div className="g-split">
          <h2 className="h2">Automatiser un processus commence par l'observer.</h2>
          <p className="corps" style={{ margin: 0, fontSize: 19 }}>
            Basés à Nantes, nous venons dans vos locaux au lancement, pendant les tests et à la mise en production. Pour former vos équipes aux usages quotidiens de l'IA, voir aussi{" "}
            <Link href="/intelligence-artificielle-nantes" className="souligne">
              notre accompagnement IA à Nantes
            </Link>
            .
          </p>
        </div>
      </section>

      <Faq titre="Automatisation IA : les questions fréquentes." items={faq} />
      <Appel titre="Un processus à automatiser ?" bouton="Parler d'un processus" href="/contact?offre=sprint-integration-ia" />
    </>
  )
}
