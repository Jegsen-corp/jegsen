import type { Metadata } from "next"
import { CasIndex } from "@/components/huile/cas"
import { pageMeta } from "@/lib/metadata"

export const metadata: Metadata = pageMeta({
  title: "Cas d'usage de l'IA en entreprise | Jegsen",
  description:
    "Factures, bons de livraison, e-mails, comptes rendus, appels d'offres, cerveau d'entreprise, workflows agentiques : les usages de l'IA que nous mettons en production.",
  path: "/cas-usage",
})

export default function UseCasesPage() {
  return <CasIndex />
}
