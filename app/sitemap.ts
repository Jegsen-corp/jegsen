import type { MetadataRoute } from "next"
import { articleHref, articles } from "@/lib/content/articles"
import { caseHref, useCases } from "@/lib/content/cases"
import { offerHref, offers } from "@/lib/content/offers"
import { site } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    ...offers.map((o) => offerHref(o.slug)),
    "/cas-usage",
    ...useCases.map((c) => caseHref(c.slug)),
    "/ressources",
    ...articles.map((a) => articleHref(a.slug)),
    "/automatisation-ia-nantes",
    "/intelligence-artificielle-nantes",
    "/a-propos",
    "/contact",
    "/mentions-legales",
    "/confidentialite",
  ]
  // Date de dernière modification réelle du contenu (et non la date du build) : refonte du 19 décembre 2026
  // pour les pages du site, date de vérification des sources pour les articles.
  const refonte = "2026-12-19"
  const modifie = (path: string) => articles.find((a) => articleHref(a.slug) === path)?.verified ?? refonte
  return paths.map((path) => ({
    url: `${site.url}${path === "/" ? "/" : path}`,
    lastModified: modifie(path),
  }))
}
