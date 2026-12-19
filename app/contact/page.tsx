import type { Metadata } from "next"
import { Suspense } from "react"
import { ContactFormFields } from "@/components/contact/contact-form"
import { Miettes } from "@/components/huile/ui"
import { pageMeta } from "@/lib/metadata"
import { site } from "@/lib/site"

export const metadata: Metadata = pageMeta({
  title: "Contact : parlons de vos processus | Jegsen",
  description:
    "Un premier échange sur l'automatisation de vos processus par l'IA, un diagnostic ou une formation. Jegsen est basé à Nantes et intervient dans toute la France.",
  path: "/contact",
})

const assurances = ["Réponse sous deux jours ouvrés", "Échange sans engagement", "Basés à Nantes, interventions partout en France"]

export default function ContactPage() {
  return (
    <section className="haut contact" style={{ position: "relative", paddingBottom: 150 }}>
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "url(/huile/ciel.webp) 60% 20% / cover no-repeat" }} />
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,rgba(11,13,18,.12) 0%,rgba(11,13,18,.5) 50%,#0b0d12 100%)" }} />
      <div className="wrap" style={{ position: "relative" }}>
        <Miettes items={[{ label: "Contact" }]} />
        <div className="g-split heros-contact" style={{ marginTop: 56 }}>
          <div>
            <h1 className="h1" style={{ fontSize: "clamp(44px,6.4vw,92px)", maxWidth: "9ch" }}>
              Parlons de vos processus.
            </h1>
            <p className="lead" style={{ marginTop: 32, maxWidth: "30ch" }}>
              Décrivez-nous en quelques lignes la tâche qui mobilise le plus vos équipes. Nous vous proposons un premier échange de 30 minutes pour évaluer si l'automatisation en vaut la peine.
            </p>
            <div className="lignes" style={{ marginTop: 44 }}>
              {assurances.map((a) => (
                <p key={a} style={{ padding: "15px 0", fontSize: 17 }}>
                  {a}
                </p>
              ))}
            </div>
            <p style={{ margin: "30px 0 0", display: "grid", gap: 10, fontSize: 17, fontWeight: 600 }}>
              <a href={`mailto:${site.email}`}>→ {site.email}</a>
              <a href={site.linkedin} target="_blank" rel="noopener">
                → Jegsen sur LinkedIn
              </a>
            </p>
          </div>
          <div className="formulaire">
            <Suspense fallback={<div style={{ minHeight: 640 }} />}>
              <ContactFormFields />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  )
}
