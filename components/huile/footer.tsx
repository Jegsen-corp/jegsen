import Link from "next/link"
import { caseHref, useCases } from "@/lib/content/cases"
import { site } from "@/lib/site"
import { Logo } from "./header"
import { menu } from "./navigation"

const jegsen = [
  { href: "/a-propos", label: "À propos" },
  { href: "/automatisation-ia-nantes", label: "Automatisation IA à Nantes" },
  { href: "/intelligence-artificielle-nantes", label: "IA à Nantes" },
  { href: "/ressources", label: "Ressources" },
  { href: "/contact", label: "Contact" },
]

/** Pied de page : cinq colonnes, puis le mot « Jegsen » en filigrane. */
export function Footer() {
  return (
    <footer className="pied">
      <div className="wrap">
        <div className="pied-grille">
          <div>
            <Logo />
            <p style={{ margin: "18px 0 0", maxWidth: "30ch", fontSize: 15, lineHeight: 1.55, color: "#8b90a0" }}>
              L'IA au travail dans les PME et ETI françaises : diagnostic, intégration, formation et maintenance.
            </p>
          </div>
          <div>
            <p className="t">Offres</p>
            <ul>
              {menu.slice(0, 4).map((m) => (
                <li key={m.href}>
                  <Link href={m.href}>{m.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="t">Cas d'usage</p>
            <ul>
              {useCases.map((c) => (
                <li key={c.slug}>
                  <Link href={caseHref(c.slug)}>{c.shortTitle}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="t">Jegsen</p>
            <ul>
              {jegsen.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="t">Contact</p>
            <ul>
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li>
                <a href={site.linkedin} target="_blank" rel="noopener">
                  LinkedIn
                </a>
              </li>
              <li style={{ fontSize: 14, color: "#7c8190" }}>
                {site.city}, {site.region}
              </li>
            </ul>
          </div>
        </div>
        <div className="pied-bas">
          <span>© 2026 Jegsen. Tous droits réservés.</span>
          <span>Chiffres PME : Insee Première n° 2120, juillet 2026.</span>
          <span style={{ display: "flex", gap: 20 }}>
            <Link href="/mentions-legales">Mentions légales</Link>
            <Link href="/confidentialite">Confidentialité</Link>
          </span>
        </div>
        <div aria-hidden="true" className="mot">
          Jegsen
        </div>
      </div>
    </footer>
  )
}
