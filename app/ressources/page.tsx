import type { Metadata } from "next"
import { RessourcesListe } from "@/components/site/article-layout"
import { pageMeta } from "@/lib/metadata"

export const metadata: Metadata = pageMeta({
  title: "Ressources : l'IA en entreprise, sourcée et datée | Jegsen",
  description:
    "Articles sourcés sur l'IA en PME et ETI : réglementation (règlement européen sur l'IA), automatisation des processus, formation et mesure des gains.",
  path: "/ressources",
})

export default function ResourcesPage() {
  return <RessourcesListe />
}
