import Link from "next/link"
import type { ComponentType } from "react"
import { AgentsScene, BrainScene, CustomScene, DeliveryScene, InvoicesScene, MailScene, MinutesScene, RequestsScene, TenderScene } from "@/components/cas-usage/scenes"
import { RichText } from "@/components/site/rich-text"
import { caseHref, processCases, useCases } from "@/lib/content/cases"
import type { UseCase } from "@/lib/content/types"
import { SchemaCerveau } from "./schema-cerveau"
import { Appel, Boutons, CadreScene, CielHaut, Faq, LienCta, Miettes, Peint, Puces, TeteSection } from "./ui"

/*
 * Cas d'usage : les scènes du site, passées en sombre. Le tableau n'apparaît qu'en tête de l'index
 * et dans le médaillon du cerveau d'entreprise.
 */

export const SCENES: Record<string, ComponentType> = {
  "factures-fournisseurs": InvoicesScene,
  "bons-de-livraison": DeliveryScene,
  "tri-emails": MailScene,
  "comptes-rendus": MinutesScene,
  "qualification-demandes": RequestsScene,
  "reponse-appel-offres": TenderScene,
  "cerveau-entreprise": BrainScene,
  "workflows-agentiques": AgentsScene,
}

export const UNE_LIGNE: Record<string, string> = {
  "factures-fournisseurs": "Lues, rapprochées, imputées. Les écarts remontent à une personne.",
  "bons-de-livraison": "Photographiés, lus, enregistrés dans vos outils, réserves comprises.",
  "tri-emails": "Classés, routés, réponses courantes préparées. Vous gardez la main.",
  "comptes-rendus": "Notes et enregistrements, transformés en décisions et actions.",
  "qualification-demandes": "Analysées, priorisées, remises à la bonne personne.",
  "reponse-appel-offres": "Le dossier lu, les exigences relevées, le mémoire préparé. Vous déposez.",
  "cerveau-entreprise": "Vos documents rassemblés, interrogeables, qui citent leurs sources.",
  "workflows-agentiques": "Des agents qui agissent dans vos outils, sous contrôle humain.",
}

const ORDRE = ["reponse-appel-offres", "factures-fournisseurs", "bons-de-livraison", "tri-emails", "comptes-rendus", "qualification-demandes"]
const PROCESSUS = ORDRE.map((s) => processCases.find((c) => c.slug === s)).filter((c): c is UseCase => Boolean(c))
const SOCLE = useCases.filter((c) => c.technical)

export function Scene({ slug, padding, no }: { slug: string; padding?: string; no?: string }) {
  const S = SCENES[slug] ?? CustomScene
  return (
    <CadreScene padding={padding} no={no}>
      <S />
    </CadreScene>
  )
}

/* ---------------------------------------------------------------- index */

export function CasIndex() {
  return (
    <>
      <section className="haut" style={{ position: "relative", paddingBottom: 40 }}>
        <CielHaut position="62% 0%" taille="max(2300px,140%) auto" hauteur={640} fondu={30} />
        <div className="wrap" style={{ position: "relative" }}>
          <Miettes items={[{ label: "Cas d'usage" }]} />
          <h1 className="h1" style={{ marginTop: 72, maxWidth: "11ch" }}>
            <span className="surtitre" style={{ display: "block", marginBottom: 22, fontFamily: "var(--fi)" }}>
              Cas d'usage de l'IA en entreprise
            </span>
            Ce que l'IA fait à votre place.
          </h1>
          <p className="lead" style={{ marginTop: 30, maxWidth: "40ch" }}>Lire, vérifier, ressaisir, trier. Vous gardez les décisions.</p>
        </div>
      </section>

      <section className="wrap" style={{ paddingTop: 60 }}>
        <ol style={{ margin: 0, padding: 0, listStyle: "none", borderBottom: "1px solid var(--filet)" }}>
          {PROCESSUS.map((c, n) => (
            <li key={c.slug} id={c.slug} className="filet rang-cas" data-inverse={n % 2 === 1 || undefined}>
              <div className="rang-scene">
                <Scene slug={c.slug} padding="30px 56px" no={String(n + 1).padStart(2, "0")} />
              </div>
              <div className="rang-texte">
                <p className="surtitre">{c.audiences[0]}</p>
                <h2 className="h2" style={{ marginTop: 16, fontSize: "clamp(30px,3.2vw,46px)" }}>
                  <Link href={caseHref(c.slug)}>{c.shortTitle}</Link>
                </h2>
                <p className="corps" style={{ marginTop: 18, fontSize: 19, maxWidth: "34ch" }}>{UNE_LIGNE[c.slug]}</p>
                <LienCta href={caseHref(c.slug)} style={{ marginTop: 30 }}>
                  Voir le cas<span className="sr"> : {c.shortTitle}</span>
                </LienCta>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap sec">
        <div className="g-split sur-mesure">
          <div style={{ maxWidth: 440 }}>
            <CadreScene padding="18px 40px">
              <CustomScene />
            </CadreScene>
          </div>
          <div>
            <p className="surtitre">Sur mesure</p>
            <h2 className="h2" style={{ marginTop: 16, maxWidth: "16ch" }}>Votre processus n'est pas dans la liste ?</h2>
            <p className="lead" style={{ marginTop: 22, maxWidth: "44ch", color: "var(--texte)" }}>
              Décrivez-nous la tâche. En 30 minutes, nous vous disons si elle se prête à l'automatisation.
            </p>
            <Peint href="/contact" className="mt-[34px]">
              Nous écrire
            </Peint>
          </div>
        </div>
      </section>

      <section className="wrap sec">
        <TeteSection titre="Le socle." />
        <div className="g-2" style={{ marginTop: 48 }}>
          {SOCLE.map((c) => (
            <div key={c.slug}>
              <Scene slug={c.slug} padding="22px 40px" />
              <p className="surtitre" style={{ marginTop: 28 }}>Socle technique</p>
              <h3 className="h3" style={{ marginTop: 12, fontSize: "clamp(26px,2.4vw,34px)" }}>{c.shortTitle}</h3>
              <p className="corps" style={{ marginTop: 12, maxWidth: "40ch" }}>{UNE_LIGNE[c.slug]}</p>
              <LienCta href={caseHref(c.slug)} style={{ marginTop: 24 }}>
                Voir le socle<span className="sr"> : {c.shortTitle}</span>
              </LienCta>
            </div>
          ))}
        </div>
      </section>

      <Appel titre="Un processus vous coûte du temps ?" />
    </>
  )
}

/* ---------------------------------------------------------------- page d'un cas */

export function CasPage({ c }: { c: UseCase }) {
  const autres = [...(c.technical ? SOCLE : PROCESSUS), ...(c.technical ? PROCESSUS : SOCLE)].filter((x) => x.slug !== c.slug).slice(0, 4)
  const n = c.steps.length
  return (
    <>
      <section className="wrap haut">
        <div className="g-split heros-cas">
          <div>
            <Miettes items={[{ label: "Cas d'usage", href: "/cas-usage" }, { label: c.shortTitle }]} />
            <p className="surtitre" style={{ marginTop: 64 }}>{c.technical ? "Socle technique" : "Cas d'usage"}</p>
            <h1 className="h1 cas" style={{ marginTop: 18 }}>{c.title}.</h1>
            <p className="lead" style={{ marginTop: 28, maxWidth: "40ch" }}>{c.lead}</p>
            <Boutons cta={{ href: "/contact?offre=sprint-integration-ia", label: "Étudier mon cas" }} lien={{ href: "/offres/sprint-integration-ia", label: "Sprint d'intégration" }} style={{ marginTop: 40 }} />
          </div>
          <div className="heros-cas-scene">
            <Scene slug={c.slug} padding="34px 48px" />
          </div>
        </div>
        <div className="filet" style={{ marginTop: 64, paddingTop: 20, display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
          <span className="surtitre" style={{ color: "var(--gris-fonce)", marginRight: 12 }}>Pour</span>
          {c.audiences.map((a) => (
            <span key={a} className="etiq">
              {a}
            </span>
          ))}
        </div>
      </section>

      <section className="wrap sec">
        <div className="g-split">
          <h2 className="h2">Ce qui coûte du temps.</h2>
          <div>
            <p style={{ margin: 0, fontFamily: "var(--ft)", fontSize: "clamp(21px,1.9vw,27px)", fontWeight: 500, letterSpacing: "-0.015em", lineHeight: 1.35 }}>
              <RichText text={c.today[0]} />
            </p>
            {c.today.slice(1).map((p) => (
              <p key={p} className="corps" style={{ marginTop: 22, fontSize: 18 }}>
                <RichText text={p} />
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap sec">
        <h2 className="h2" style={{ maxWidth: "22ch" }}>{c.howTitle}</h2>
        {c.slug === "cerveau-entreprise" ? (
          <div style={{ marginTop: 72, display: "flex", justifyContent: "center" }}>
            <SchemaCerveau />
          </div>
        ) : null}
        <ol className="flux-cas" style={{ marginTop: 56 }}>
          {c.steps.map((s, k) => (
            <li key={s.title} style={{ paddingBottom: k === n - 1 ? 0 : 40 }}>
              <span className="point" data-premier={k === 0 || undefined} aria-hidden="true" />
              <div>
                <span className="num">{String(k + 1).padStart(2, "0")}</span>
                <h3 className="h3" style={{ marginTop: 6 }}>{s.title}</h3>
              </div>
              <p className="corps">
                <RichText text={s.text} />
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap sec">
        <div className="g-3">
          {c.cards.map((k) => (
            <div key={k.title} className="filet" style={{ paddingTop: 24 }}>
              <h2 className="h3" style={{ fontSize: 24 }}>{k.title}</h2>
              <Puces items={k.items} style={{ marginTop: 22 }} />
            </div>
          ))}
        </div>
      </section>

      <Faq items={c.faq} />

      <section className="wrap sec">
        <TeteSection titre="Ce que nous automatisons aussi." petit />
        <div className="g-4" style={{ marginTop: 36 }}>
          {autres.map((x) => (
            <Link key={x.slug} href={caseHref(x.slug)} style={{ display: "block" }}>
              <Scene slug={x.slug} padding="12px 22px" />
              <p style={{ margin: "18px 0 0", fontFamily: "var(--ft)", fontSize: 21, fontWeight: 500, letterSpacing: "-0.015em" }}>{x.shortTitle}</p>
            </Link>
          ))}
        </div>
      </section>

      {c.technical ? <Appel /> : <Appel titre="Ce processus vous coûte du temps ?" bouton="Étudier mon cas" href="/contact?offre=sprint-integration-ia" />}
    </>
  )
}
