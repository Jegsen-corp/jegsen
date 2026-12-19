import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Suspense } from "react"
import { CasPage } from "@/components/huile/cas"
import { JsonLd } from "@/components/site/json-ld"
import { caseHref, getUseCase, useCases } from "@/lib/content/cases"
import { pageMeta } from "@/lib/metadata"
import { site } from "@/lib/site"

export function generateStaticParams() {
  return useCases.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: PageProps<"/cas-usage/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const useCase = getUseCase(slug)
  if (!useCase) return {}
  return pageMeta({ title: useCase.metaTitle, description: useCase.metaDescription, path: caseHref(slug) })
}

export default function UseCasePage({ params }: PageProps<"/cas-usage/[slug]">) {
  // Le contenu dépend du paramètre d'URL : il est rendu sous Suspense pour garder une navigation instantanée.
  return (
    <Suspense fallback={null}>
      <UseCaseContent params={params} />
    </Suspense>
  )
}

async function UseCaseContent({ params }: { params: PageProps<"/cas-usage/[slug]">["params"] }) {
  const { slug } = await params
  const c = getUseCase(slug)
  if (!c) notFound()

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": `${site.url}${caseHref(slug)}#service`,
          name: c.title,
          description: c.metaDescription,
          url: `${site.url}${caseHref(slug)}`,
          serviceType: "Automatisation de processus par intelligence artificielle",
          provider: { "@id": `${site.url}/#organisation` },
          areaServed: { "@type": "Country", name: "France" },
          audience: { "@type": "BusinessAudience", name: c.audiences.join(", ") },
        }}
      />
      <CasPage c={c} />
    </>
  )
}
