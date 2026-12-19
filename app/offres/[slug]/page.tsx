import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Suspense } from "react"
import { OffreDiagnostic, OffreFormation, OffreIntegration, OffreMaintenance } from "@/components/huile/offres"
import { JsonLd, priceSpecification } from "@/components/site/json-ld"
import { getOffer, offerDetails } from "@/lib/content/offers"
import { pageMeta } from "@/lib/metadata"
import { site } from "@/lib/site"

export function generateStaticParams() {
  return offerDetails.map((o) => ({ slug: o.slug }))
}

export async function generateMetadata({ params }: PageProps<"/offres/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const offer = getOffer(slug)
  if (!offer) return {}
  return pageMeta({ title: offer.metaTitle, description: offer.metaDescription, path: `/offres/${slug}` })
}

export default function OfferPage({ params }: PageProps<"/offres/[slug]">) {
  // Le contenu dépend du paramètre d'URL : il est rendu sous Suspense pour garder une navigation instantanée.
  return (
    <Suspense fallback={null}>
      <OfferContent params={params} />
    </Suspense>
  )
}

/* Page d'offre : chaque offre a sa composition (voir components/huile/offres.tsx). */
async function OfferContent({ params }: { params: PageProps<"/offres/[slug]">["params"] }) {
  const { slug } = await params
  const offer = getOffer(slug)
  if (!offer) notFound()
  const tierUnit = offer.pricing.kind === "perMonth" ? offer.pricing.unit : null
  const Page = { "diagnostic-rentabilite-ia": OffreDiagnostic, "sprint-integration-ia": OffreIntegration, "programme-formation-ia": OffreFormation, "maintenance-suivi-ia": OffreMaintenance }[slug]
  if (!Page) notFound()

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": `${site.url}/offres/${slug}#service`,
          name: offer.title,
          description: offer.metaDescription,
          url: `${site.url}/offres/${slug}`,
          provider: { "@id": `${site.url}/#organisation` },
          areaServed: { "@type": "Country", name: "France" },
          ...(offer.tiers && tierUnit
            ? {
                offers: offer.tiers.map((t) => ({
                  "@type": "Offer",
                  name: `${offer.title}, palier ${t.name}`,
                  description: t.tagline,
                  priceSpecification: priceSpecification({ ...offer.pricing, amount: t.amount }, true),
                })),
              }
            : {}),
        }}
      />
      <Page o={offer} />
    </>
  )
}
