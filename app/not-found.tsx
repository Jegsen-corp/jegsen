import type { Metadata } from "next"
import { Boutons } from "@/components/huile/ui"

export const metadata: Metadata = {
  title: { absolute: "Page introuvable | Jegsen" },
  robots: { index: false },
}

export default function NotFound() {
  return (
    <section className="wrap haut" style={{ minHeight: "70vh", paddingBottom: 120 }}>
      <p className="surtitre" style={{ marginTop: 72 }}>Erreur 404</p>
      <h1 className="titre" style={{ marginTop: 26, fontSize: "clamp(44px,7.2vw,104px)" }}>
        <span className="l">Cette page</span>
        <span className="l" style={{ ["--decal" as string]: "180px" }}>
          {" "}
          s'est perdue.
        </span>
      </h1>
      <Boutons cta={{ href: "/", label: "Retour à l'accueil" }} lien={{ href: "/contact", label: "Nous contacter" }} style={{ marginTop: 48 }} />
    </section>
  )
}
