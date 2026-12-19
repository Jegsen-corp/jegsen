"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Suspense, useEffect, useRef, useState } from "react"
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet"
import { menu, plus } from "./navigation"

const actif = (p: string | null, href: string) => (p === href || p?.startsWith(`${href}/`) ? "page" : undefined)

function Cadres({ pathname }: { pathname?: string | null }) {
  return (
    <>
      {menu.map((m) => (
        <Link key={m.href} href={m.href} className="cadre" aria-current={actif(pathname ?? null, m.href)}>
          {m.label}
        </Link>
      ))}
    </>
  )
}

function CadresActifs() {
  return <Cadres pathname={usePathname()} />
}

function ItemsMobiles({ pathname }: { pathname?: string | null }) {
  return (
    <>
      {[...menu, ...plus].map((m) => (
        <Link key={m.href} href={m.href} className="item" aria-current={actif(pathname ?? null, m.href)}>
          {m.label}
          <span aria-hidden="true" style={{ fontSize: 16, color: "var(--gris)" }}>→</span>
        </Link>
      ))}
    </>
  )
}

function ItemsMobilesActifs() {
  return <ItemsMobiles pathname={usePathname()} />
}

export function Logo() {
  return (
    <Link href="/" className="marque" aria-label="Jegsen, accueil">
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 12A9 9 0 1 0 12 3" fill="none" stroke="#f3f4f6" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="3" cy="12" r="2.3" fill="#3355ff" />
        <circle cx="12" cy="12" r="1.9" fill="#f3f4f6" />
      </svg>
      Jegsen
    </Link>
  )
}

/** Barre fixe : transparente sur le haut de page, puis voilée au défilement (animation liée au défilement, repli en JS). */
export function Header() {
  const [ouvert, setOuvert] = useState(false)
  const barre = useRef<HTMLElement>(null)

  useEffect(() => {
    if (typeof CSS !== "undefined" && CSS.supports("animation-timeline: scroll()")) return
    const maj = () => barre.current?.classList.toggle("defile", window.scrollY > 100)
    maj()
    addEventListener("scroll", maj, { passive: true })
    return () => removeEventListener("scroll", maj)
  }, [])

  return (
    <header ref={barre} className="barre">
      <Logo />
      <nav aria-label="Navigation principale" className="nav-cadres">
        <Suspense fallback={<Cadres />}>
          <CadresActifs />
        </Suspense>
      </nav>
      <Link href="/contact" className="peint petit">
        Parlons-en
      </Link>
      <button type="button" className="bouton-menu" aria-expanded={ouvert} aria-controls="menu-mobile" onClick={() => setOuvert((o) => !o)}>
        {ouvert ? "Fermer" : "Menu"}
      </button>
      <Sheet open={ouvert} onOpenChange={setOuvert}>
        <SheetContent id="menu-mobile" side="right" showCloseButton={false} aria-describedby={undefined} className="menu-mobile w-full! max-w-[420px]! gap-0 px-6 pt-20 pb-8">
          <SheetTitle className="sr">Menu</SheetTitle>
          <button type="button" className="bouton-menu" style={{ position: "absolute", top: 16, right: 20, display: "inline-flex" }} onClick={() => setOuvert(false)}>
            Fermer
          </button>
          <nav aria-label="Navigation mobile" onClick={(e) => (e.target as Element).closest("a") && setOuvert(false)}>
            <Suspense fallback={<ItemsMobiles />}>
              <ItemsMobilesActifs />
            </Suspense>
            <Link href="/contact" className="peint" style={{ marginTop: 28, width: "100%", justifyContent: "space-between" }}>
              Réserver 30 minutes <i aria-hidden="true" />
            </Link>
          </nav>
        </SheetContent>
      </Sheet>
    </header>
  )
}
