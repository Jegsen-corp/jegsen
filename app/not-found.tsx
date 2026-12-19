import type { Metadata } from "next"
import { Boutons } from "@/components/huile/ui"

export const metadata: Metadata = {
  title: { absolute: "Page introuvable | Jegsen" },
  robots: { index: false, follow: true },
  alternates: { canonical: null },
}

export default function NotFound() {
  return (
    <section className="wrap haut" style={{ minHeight: "70vh", paddingBottom: 120 }}>
      <p className="surtitre" style={{ marginTop: 72 }}>Erreur 404</p>
      <h1 className="h1" style={{ marginTop: 22, maxWidth: "12ch" }}>
        Cette page s'est perdue.
      </h1>
      <Boutons cta={{ href: "/", label: "Retour à l'accueil" }} lien={{ href: "/contact", label: "Nous contacter" }} style={{ marginTop: 48 }} />
    </section>
  )
}
