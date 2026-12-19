import type { Metadata } from "next"
import { Appel, CielHaut, LienCta, Miettes, TeteSection } from "@/components/huile/ui"
import { RichText } from "@/components/site/rich-text"
import { pageMeta } from "@/lib/metadata"
import { product } from "@/lib/content/product"
import { founders } from "@/lib/site"

export const metadata: Metadata = pageMeta({
  title: "À propos : notre mission, rendre l'IA rentable | Jegsen",
  description:
    "Notre mission : transformer l'IA en levier de rentabilité pour les PME et ETI françaises, par la formation, le conseil et l'automatisation. Basé à Nantes.",
  path: "/a-propos",
})

const vision = [
  "Notre conviction : chaque entreprise possède déjà, dans ses documents et ses données, la matière d'un véritable cerveau d'entreprise. Notre travail consiste à l'organiser et à le brancher sur les processus qui comptent.",
  `En parallèle de nos missions, nous développons ${product.name}, l'aide à la décision des comités de direction, à partir de ce que nous voyons chez nos clients. Notre ambition : une entreprise qui allie expertise technique, accompagnement humain et produits évolutifs.`,
  "Nous sommes basés à Nantes et intervenons partout en France.",
]

const valeurs = [
  { titre: "Mesurer plutôt que promettre", texte: "Nous relevons vos indicateurs avant d'automatiser, puis après. Les gains annoncés sont ceux que vous constatez." },
  { titre: "Accompagner les personnes", texte: "Une solution n'a de valeur que si les équipes l'adoptent. La formation fait partie du travail, pas d'une option." },
  { titre: "Construire des produits", texte: `Ce que nous voyons sur le terrain devient du logiciel. Notre premier produit, ${product.name}, aide les comités de direction à préparer leurs décisions.` },
]

export default function AboutPage() {
  return (
    <>
      <section className="haut" style={{ position: "relative", paddingBottom: 40 }}>
        <CielHaut position="12% 30%" taille="max(2400px,160%) auto" hauteur={900} fondu={45} />
        <div className="wrap" style={{ position: "relative" }}>
          <Miettes items={[{ label: "À propos" }]} />
        </div>
        <div className="wrap" style={{ position: "relative", textAlign: "center", paddingTop: "clamp(80px,10.4vw,150px)" }}>
          <p className="surtitre" style={{ color: "#dfe3ff" }}>Notre mission</p>
          <h1 className="titre" style={{ margin: "26px auto 0", fontSize: "clamp(46px,7.8vw,112px)", maxWidth: "12ch" }}>
            Transformer l'IA en levier de rentabilité.
          </h1>
          <p className="lead" style={{ margin: "44px auto 0", maxWidth: "52ch" }}>
            Nous accompagnons les PME et ETI françaises dans leur adoption de l'IA, par la formation, le conseil et l'automatisation de leurs processus métiers, avec un objectif : réduire les coûts, améliorer la productivité et créer de la valeur mesurable.
          </p>
        </div>
      </section>

      <section className="wrap sec">
        <div className="g-split">
          <div>
            <p className="surtitre">Notre vision</p>
            <h2 className="h2" style={{ marginTop: 16 }}>Rendre l'IA concrètement utile, accessible et rentable.</h2>
          </div>
          <div>
            {vision.map((p) => (
              <p key={p} className="corps" style={{ margin: "0 0 22px", fontSize: 19 }}>
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap sec">
        <h2 className="h2">Notre façon de travailler.</h2>
        <div className="colonnes" style={{ marginTop: 56, ["--n" as string]: 3 }}>
          {valeurs.map((v, k) => (
            <div key={v.titre} style={{ paddingRight: 40 }}>
              <span className="creux" style={{ fontSize: 72 }}>{String(k + 1).padStart(2, "0")}</span>
              <h3 className="h3" style={{ marginTop: 22, fontSize: 27 }}>{v.titre}</h3>
              <p className="corps" style={{ marginTop: 14 }}>{v.texte}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap sec" style={{ position: "relative" }}>
        <div className="halo" style={{ left: "24%", top: 100, width: 900, maxWidth: "100%", height: 520, transform: "translateX(-50%)" }} />
        <div className="g-split" style={{ position: "relative", gap: 96 }}>
          <div>
            <p className="surtitre">Ce que nous construisons</p>
            <h2 style={{ margin: "18px 0 0", fontFamily: "var(--ft)", fontSize: "clamp(80px,8.3vw,120px)", fontWeight: 500, letterSpacing: "-0.05em", lineHeight: 0.9 }}>{product.name}.</h2>
            <p className="lead" style={{ marginTop: 24 }}>{product.tagline}</p>
            <LienCta href="/contact?offre=pilote" style={{ marginTop: 30 }}>
              {product.pilotLabel}
            </LienCta>
          </div>
          <div>
            <p className="corps" style={{ fontSize: 19, maxWidth: "60ch" }}>{product.lead}</p>
            <div className="g-2" style={{ marginTop: 40, gap: "28px 48px" }}>
              {product.benefits.map((b) => (
                <div key={b.title} className="filet" style={{ paddingTop: 22 }}>
                  <h3 className="h3" style={{ fontSize: 22 }}>{b.title}</h3>
                  <p className="corps" style={{ marginTop: 10, fontSize: 16 }}>
                    <RichText text={b.text} />
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="wrap sec">
        <TeteSection titre="Deux fondateurs." />
        <div className="g-2" style={{ marginTop: 44, gap: 48 }}>
          {founders.map((f) => (
            <div key={f.name} className="filet" style={{ paddingTop: 26 }}>
              <p style={{ margin: 0, fontFamily: "var(--ft)", fontSize: "clamp(32px,3vw,44px)", fontWeight: 500, letterSpacing: "-0.03em" }}>{f.name}</p>
              <p className="corps gris" style={{ marginTop: 8 }}>{f.jobTitle}</p>
            </div>
          ))}
        </div>
      </section>

      <Appel />
    </>
  )
}
