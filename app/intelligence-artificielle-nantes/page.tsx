import Link from "next/link"
import type { Metadata } from "next"
import { Appel, Faq, LienCta, Miettes, Peint, fluide } from "@/components/huile/ui"
import { offerHref } from "@/lib/content/offers"
import { pageMeta } from "@/lib/metadata"

export const metadata: Metadata = pageMeta({
  title: "Intégration et formation IA à Nantes, PME et ETI | Jegsen",
  description:
    "Accompagnement IA à Nantes et en Loire-Atlantique : diagnostic de rentabilité, automatisation intégrée à votre SI et formation des équipes, sur site.",
  path: "/intelligence-artificielle-nantes",
})

const faq = [
  {
    q: "Vous déplacez-vous dans nos locaux ?",
    a: "Oui. À Nantes et dans la région, les entretiens du diagnostic, les ateliers de formation et la mise en production se font de préférence sur site, au plus près des équipes qui font le travail.",
  },
  {
    q: "Travaillez-vous avec des entreprises hors de Loire-Atlantique ?",
    a: "Oui, partout en France. Le travail se fait alors à distance, avec des déplacements aux étapes où la présence compte : lancement, ateliers, mise en production.",
  },
  {
    q: "Faut-il un service informatique en interne ?",
    a: "Non. Nous travaillons avec votre prestataire informatique s'il y en a un, ou directement avec vous. Nous avons besoin d'accès aux outils concernés, pas d'une équipe technique.",
  },
  {
    q: "Par quoi commencer ?",
    a: "Par un échange de 30 minutes sur un processus précis. S'il se prête à l'automatisation, nous proposons un diagnostic chiffré ou, si le besoin est déjà clair, un sprint d'intégration.",
  },
]

const moments = [
  { titre: "Au lancement", texte: "Nous observons le travail réel dans vos locaux, avec les personnes concernées." },
  { titre: "Pendant les ateliers", texte: "Des ateliers en présentiel, sur les tâches de chaque métier." },
  { titre: "À la mise en production", texte: "Sur place quand l'automatisation démarre et que vos équipes la prennent en main." },
]

const offres = [
  { slug: "diagnostic-rentabilite-ia", nom: "Diagnostic", dessus: "", prix: "1\u202f500", texte: "Où l'IA rapporte chez vous, et où elle ne rapporte pas.", detail: "1 semaine · forfait" },
  { slug: "sprint-integration-ia", nom: "Intégration", dessus: "dès", prix: "2\u202f900", texte: "Un processus en production, dans vos outils.", detail: "2 à 6 semaines · prix ferme" },
  { slug: "programme-formation-ia", nom: "Formation", dessus: "", prix: "950", texte: "Vos équipes formées sur leurs propres tâches.", detail: "par personne · 2 jours" },
]

export default function NantesPage() {
  return (
    <>
      <section className="wrap haut">
        <Miettes items={[{ label: "IA à Nantes" }]} />
        <p style={{ margin: "72px 0 0", display: "flex", gap: 14, alignItems: "center", fontSize: 13, color: "var(--gris)" }}>
          <span aria-hidden="true" style={{ width: 9, height: 9, borderRadius: "50%", background: "var(--bleu)", boxShadow: "0 0 0 5px rgba(51,85,255,.22)" }} />
          <span style={{ fontWeight: 700, letterSpacing: ".16em", color: "var(--creme)" }}>NANTES</span>
          <span aria-hidden="true" style={{ width: 1, height: 14, background: "rgba(239,238,248,.3)" }} />
          Loire-Atlantique · Pays de la Loire
        </p>
        <div className="tete" style={{ marginTop: 30 }}>
          <h1 className="h1 moyen" style={{ maxWidth: "15ch" }}>Intégration et formation à l'IA pour les entreprises nantaises.</h1>
          <Peint href="/contact">Prendre rendez-vous</Peint>
        </div>
        <p className="lead" style={{ marginTop: 40, maxWidth: "60ch" }}>
          Jegsen est basé à Nantes. Nous aidons les PME et ETI de Loire-Atlantique et des Pays de la Loire à identifier les processus rentables à automatiser, à les mettre en production dans leurs outils et à former leurs équipes, avec une présence sur site aux moments qui comptent.
        </p>
      </section>

      <section className="wrap sec">
        <h2 className="h2">Sur place, aux moments qui comptent.</h2>
        <ol className="g-3 moments" style={{ marginTop: 64, padding: 0, listStyle: "none", gap: 0, borderTop: "1px solid var(--filet-fort)" }}>
          {moments.map((m, k) => (
            <li key={m.titre} style={{ position: "relative", padding: "46px 40px 0 0" }}>
              <span aria-hidden="true" className="repere" data-premier={k === 0 || undefined} />
              <span className="num">{String(k + 1).padStart(2, "0")}</span>
              <h3 className="h3" style={{ marginTop: 10, fontSize: 30 }}>{m.titre}</h3>
              <p className="corps" style={{ marginTop: 12 }}>{m.texte}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap sec">
        <div className="g-split">
          <h2 className="h2">L'IA se déploie auprès des équipes, pas seulement dans les outils.</h2>
          <div>
            <p className="corps" style={{ margin: "0 0 22px", fontSize: 19 }}>
              Un projet d'automatisation réussit quand il part du travail réel : observer comment une facture est traitée, comment une demande est triée, où se perdent les minutes. Ce travail se fait mieux dans vos locaux, avec les personnes concernées.
            </p>
            <p className="corps" style={{ margin: 0, fontSize: 19 }}>
              Être à Nantes nous permet d'être présents au lancement, pendant les ateliers et lors de la mise en production, sans frais de déplacement disproportionnés pour un projet de PME.
            </p>
          </div>
        </div>
      </section>

      <section className="wrap sec offres-v">
        <div className="tete" style={{ alignItems: "baseline" }}>
          <h2 className="h2">Trois façons de commencer.</h2>
          <span className="gris" style={{ fontSize: 15 }}>Prix publics, hors taxes.</span>
        </div>
        <div className="g-3" style={{ marginTop: 56, gap: 0 }}>
          {offres.map((o, k) => (
            <Link key={o.slug} href={offerHref(o.slug)} className="maj">
              <h3 className="nom" style={{ margin: 0, color: k === 0 ? "var(--bleu-clair)" : undefined }}>{o.nom}</h3>
              <span className="des">{o.dessus}</span>
              <p className="gros grand-prix revele" style={{ margin: "4px 0 0", fontSize: fluide(96, 72) }}>
                {o.prix}
                <sup>€</sup>
              </p>
              <p>{o.texte}</p>
              <div style={{ marginTop: 14, fontSize: 14, color: "var(--gris)" }}>{o.detail}</div>
              <span className="va">
                Découvrir<span className="sr"> : {o.nom}</span> →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap sec">
        <div className="exemples-nantes filet">
          <p className="surtitre">Exemples</p>
          <p style={{ margin: 0, fontFamily: "var(--ft)", fontSize: "clamp(21px,1.8vw,26px)", fontWeight: 500, letterSpacing: "-0.015em", lineHeight: 1.3, maxWidth: "34ch" }}>
            Factures, bons de livraison, e-mails, comptes rendus, demandes, appels d'offres : ce que nous automatisons le plus souvent.
          </p>
          <LienCta href="/automatisation-ia-nantes">Voir l'automatisation à Nantes</LienCta>
        </div>
      </section>

      <Faq titre="Travailler avec nous depuis Nantes." items={faq} />
      <Appel titre="Un projet IA à Nantes ?" bouton="Prendre rendez-vous" />
    </>
  )
}
