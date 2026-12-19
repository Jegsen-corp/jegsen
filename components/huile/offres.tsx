import type { ReactNode } from "react"
import type { OfferDetail } from "@/lib/content/types"
import { crete } from "./crete-donnees"
import { Appel, Chiffres, Colonnes, Faq, HerosOffre, LienCta, Manifeste, Medaillon, Miettes, Boutons, Puces, TitreDecale, fluide } from "./ui"

/*
 * Les quatre offres partagent l'en-tête de l'accueil (titre en capitales sur deux lignes décalées),
 * puis chacune a son propre temps fort : bande de chiffres, crête du tableau, grands prix, cycle peint.
 */

const NB = "\u202f"
const contact = (slug: string) => `/contact?offre=${slug}`
const a = <span className="a">à</span>

/* ---------------------------------------------------------------- Diagnostic */

export function OffreDiagnostic({ o }: { o: OfferDetail }) {
  const cta = { href: contact(o.slug), label: o.ctaLabel ?? "Réserver un diagnostic" }
  return (
    <>
      <HerosOffre crumb="Diagnostic" surtitre={o.kicker} l1="Diagnostic" l2="de rentabilité IA." lead={o.lead} cta={cta} lien={{ href: "#deroule", label: "Voir le déroulé" }} />

      {/* le prix, seul, comme les chiffres de l'accueil */}
      <section className="wrap respire" style={{ position: "relative", textAlign: "center" }}>
        <div className="halo" style={{ left: "50%", top: "55%", width: 1000, maxWidth: "100%", height: 480, transform: "translate(-50%,-50%)" }} />
        <p className="etiquette" style={{ position: "relative", display: "inline-block", margin: 0, color: "var(--bleu-clair)" }}>Le prix</p>
        <p className="chiffre grand-prix" style={{ position: "relative", margin: "40px 0 0" }}>
          1{NB}500<sup>€</sup>
        </p>
        <p className="lead" style={{ position: "relative", margin: "40px auto 0", maxWidth: "40ch", color: "var(--texte)", textWrap: "balance" }}>
          HT, au forfait, en une semaine. Déduit de l'intégration à partir de 5{NB}000{"\u00a0"}€{"\u00a0"}HT.
        </p>
      </section>

      <section className="wrap respire">
        <div className="g-split large">
          <h2 className="titre" style={{ fontSize: fluide(68, 40) }}>Pour qui.</h2>
          <div className="lignes">
            {o.forWho.map((x) => (
              <p key={x} style={{ fontSize: 21, lineHeight: 1.35, color: "var(--creme)" }}>
                {x}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap respire" id="deroule">
        <h2 className="h2">Une semaine, quatre étapes.</h2>
        <ol className="rail">
          {o.steps.map((s, k) => (
            <li key={s.title}>
              <span className="point" data-premier={k === 0 || undefined} aria-hidden="true" />
              <span className="num">{String(k + 1).padStart(2, "0")}</span>
              <h3 className="h3">{s.title}</h3>
              <p className="corps">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap respire">
        <h2 className="h2">Ce que vous recevez.</h2>
        <ol className="livrables">
          {o.deliverables.map((d, k) => (
            <li key={d}>
              <span className="num">{String(k + 1).padStart(2, "0")}</span>
              <p>{d}</p>
            </li>
          ))}
        </ol>
      </section>

      <div className="respire-faq">
        <Faq titre="Avant de vous lancer." items={o.faq} />
      </div>
      <Appel bouton={cta.label} href={cta.href} />
    </>
  )
}

/* ---------------------------------------------------------------- Intégration */

const XS = [252, 564, 876, 1188] // centres des quatre colonnes de la grille, en unités du dessin

function Crete({ steps }: { steps: OfferDetail["steps"] }) {
  return (
    <div className="crete">
      <svg viewBox="0 0 1440 400" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <defs>
          <linearGradient id="crete-cote" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset=".09" stopColor="#fff" />
            <stop offset=".91" stopColor="#fff" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="crete-haut" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset=".3" stopColor="#fff" />
          </linearGradient>
          <linearGradient id="crete-bas" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#0b0d12" stopOpacity="0" />
            <stop offset="1" stopColor="#0b0d12" />
          </linearGradient>
          <mask id="crete-masque-h">
            <rect width="1440" height="400" fill="url(#crete-haut)" />
          </mask>
          <mask id="crete-masque">
            <rect width="1440" height="400" fill="url(#crete-cote)" />
          </mask>
        </defs>
        <g mask="url(#crete-masque)">
          <image href="/huile/ciel.webp" x="0" y="-380" width="1440" height="900" mask="url(#crete-masque-h)" preserveAspectRatio="none" />
          <rect y="280" width="1440" height="120" fill="url(#crete-bas)" />
        </g>
        {XS.map((x, k) => {
          const y = crete(x)
          return (
            <g key={x}>
              <line x1={x} y1={y - 14} x2={x} y2={y - 80} stroke="rgba(239,238,248,.6)" strokeWidth="1" />
              <circle cx={x} cy={y} r="7" fill={k === 3 ? "#3355ff" : "#efeef8"} stroke="#0b0d12" strokeWidth="3" />
              <text x={x} y={y - 96} textAnchor="middle" fill="#dfe3ff" style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.08em" }}>
                {String(k + 1).padStart(2, "0")}
              </text>
            </g>
          )
        })}
      </svg>
      <span className="sr">{steps.map((s) => s.title).join(", ")}</span>
    </div>
  )
}

export function OffreIntegration({ o }: { o: OfferDetail }) {
  const prix = (
    <p style={{ margin: "28px 0 0", fontSize: 15, color: "var(--gris)" }}>
      Au-delà d'un processus simple, le prix dépend des outils, des volumes et des contrôles.
    </p>
  )
  return (
    <>
      <HerosOffre crumb="Intégration" surtitre={o.kicker} l1="Sprint" l2="d'intégration IA." lead={o.lead}
        cta={{ href: contact(o.slug), label: "Parler d'un processus" }} lien={{ href: "#deroule", label: "Voir le déroulé" }} />
      <Chiffres
        cols={[
          { label: "Prix", dessus: "dès", valeur: `2${NB}900`, unite: "€", detail: "HT, prix ferme." },
          { label: "Durée", valeur: <>2{a}6</>, detail: "semaines." },
          { label: "Livrable", valeur: "1", detail: "workflow en production." },
        ]}
      />
      <section className="sec" id="deroule">
        <div className="wrap">
          <h2 className="h2">Du cadrage à la mesure.</h2>
        </div>
        <Crete steps={o.steps} />
        <div className="wrap">
          <ol className="g-4" style={{ gap: 0, padding: 0, listStyle: "none" }}>
            {o.steps.map((s) => (
              <li key={s.title} style={{ textAlign: "center", padding: "0 20px" }}>
                <h3 className="h3" style={{ fontSize: 22 }}>{s.title}</h3>
                <p className="corps" style={{ marginTop: 10, fontSize: 15.5 }}>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <Manifeste l1="Ce que nous" l2="automatisons." items={(o.examples ?? []).map((e) => e.title)}>
        <LienCta href="/cas-usage" style={{ marginTop: 30 }}>
          Voir les cas d'usage
        </LienCta>
      </Manifeste>
      <Manifeste l1="Ce que" l2="vous obtenez." items={o.deliverables}>
        {prix}
      </Manifeste>
      <Faq titre="Avant de vous lancer." items={o.faq} />
      <Appel bouton="Parler d'un processus" href={contact(o.slug)} />
    </>
  )
}

/* ---------------------------------------------------------------- Formation */

function GrandPrix({ montant, legende, bleu }: { montant: string; legende: ReactNode; bleu?: boolean }) {
  return (
    <div>
      <p
        className="grand-prix"
        style={{
          margin: 0,
          fontSize: fluide(190, 96),
          ...(bleu ? { background: "linear-gradient(180deg,#c9d3ff 20%,#7f95ff 100%)", WebkitBackgroundClip: "text", backgroundClip: "text" } : {}),
        }}
      >
        {montant}
        <sup>€</sup>
      </p>
      <p style={{ margin: "26px 0 0", fontSize: 16, color: "var(--gris)" }}>{legende}</p>
    </div>
  )
}

export function OffreFormation({ o }: { o: OfferDetail }) {
  const p = o.pricing.kind === "training" ? o.pricing : null
  return (
    <>
      <HerosOffre crumb="Formation" surtitre={o.kicker} l1="Programme IA" l2="et adoption." lead={o.lead}
        cta={{ href: contact(o.slug), label: "Former vos équipes" }} lien={{ href: "#programme", label: "Voir le programme" }} />
      <section className="wrap sec">
        <h2 className="h2">Deux formules, deux jours.</h2>
        <div className="g-2" style={{ marginTop: 56 }}>
          <GrandPrix montant="950" legende={<>HT par participant, en session ouverte. Maintenue dès {p?.minPeople ?? 4}{"\u00a0"}inscrits.</>} />
          <GrandPrix montant={`3${NB}500`} bleu legende={<>HT pour votre équipe, dans vos locaux. De {p?.teamMin ?? 3} à {p?.teamMax ?? 10}{"\u00a0"}personnes.</>} />
        </div>
        <p className="gris" style={{ margin: "40px 0 0", fontSize: 14, textAlign: "right" }}>Prix publics, hors taxes.</p>
      </section>
      <Manifeste l1="Pour qui." items={o.forWho} />
      <Colonnes id="programme" titre="Le programme." steps={o.steps} />
      <Manifeste l1="Ce qui" l2="reste après." items={o.deliverables} />
      <Faq titre="Avant de vous lancer." items={o.faq} />
      <Appel bouton="Former vos équipes" href={contact(o.slug)} />
    </>
  )
}

/* ---------------------------------------------------------------- Maintenance */

function Cycle({ n }: { n: number }) {
  const R = 200
  const C = 270
  return (
    <div style={{ position: "relative", width: "100%", maxWidth: 540, aspectRatio: "1" }}>
      <svg viewBox="0 0 540 540" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" }} aria-hidden="true">
        <circle cx={C} cy={C} r={R} fill="none" stroke="rgba(239,238,248,.22)" />
        <circle cx={C} cy={C} r={R} fill="none" stroke="#8ea0ff" strokeWidth="1.5" strokeDasharray={`${(2 * Math.PI * R * 0.8).toFixed(0)} 2000`} transform={`rotate(-90 ${C} ${C})`} />
        {Array.from({ length: n }, (_, k) => {
          const ang = -Math.PI / 2 + (k * 2 * Math.PI) / n
          const prem = k === n - 1
          const x = C + R * Math.cos(ang)
          const y = C + R * Math.sin(ang)
          const lx = C + (R + 30) * Math.cos(ang)
          const ly = C + (R + 30) * Math.sin(ang)
          const ancre = Math.abs(Math.cos(ang)) < 0.3 ? "middle" : Math.cos(ang) > 0 ? "start" : "end"
          return (
            <g key={k}>
              <circle cx={x} cy={y} r="8" fill={prem ? "#0b0d12" : k === 0 ? "#3355ff" : "#efeef8"} stroke={prem ? "#9db0ff" : "#0b0d12"} strokeWidth={prem ? 2 : 3} />
              <text x={lx} y={ly + 5} textAnchor={ancre} fill={prem ? "#9db0ff" : "#efeef8"} style={{ fontFamily: "var(--ft)", fontSize: 15, fontWeight: 500 }}>
                {String(k + 1).padStart(2, "0")}
              </text>
            </g>
          )
        })}
      </svg>
      <div style={{ position: "absolute", left: "26.85%", top: "26.85%", width: "46.3%", aspectRatio: "1" }}>
        <Medaillon diametre={250} position="28% 34%" className="medaillon-fluide" />
      </div>
    </div>
  )
}

export function OffreMaintenance({ o }: { o: OfferDetail }) {
  const tiers = o.tiers ?? []
  const n = o.steps.length
  return (
    <>
      <section className="wrap haut" style={{ position: "relative" }}>
        <div className="g-split heros-cycle">
          <div>
            <Miettes items={[{ label: "Offres" }, { label: "Maintenance" }]} />
            <p className="surtitre" style={{ marginTop: 72 }}>{o.kicker}</p>
            <div style={{ marginTop: 26 }}>
              <TitreDecale l1="Maintenance" l2="et suivi." taille={96} decal={120} />
            </div>
            <div className="decale" style={{ marginTop: 36, ["--decal" as string]: "120px" }}>
              <p className="lead" style={{ fontSize: 19, color: "var(--texte)", maxWidth: 400 }}>{o.lead}</p>
              <Boutons cta={{ href: contact(o.slug), label: o.ctaLabel ?? "Parler de la maintenance" }} lien={{ href: "#paliers", label: "Voir les paliers" }} style={{ marginTop: 34 }} />
            </div>
          </div>
          <div style={{ position: "relative", paddingTop: 70 }}>
            <div className="halo" style={{ left: "50%", top: "50%", width: 680, maxWidth: "120%", height: 560, transform: "translate(-50%,-50%)" }} />
            <Cycle n={n} />
          </div>
        </div>
      </section>

      <section className="wrap sec">
        <h2 className="h2">En continu.</h2>
        <ol className="g-2" style={{ marginTop: 40, columnGap: 64, rowGap: 0, padding: 0, listStyle: "none" }}>
          {o.steps.map((s, k) => (
            <li key={s.title} className="filet" style={{ padding: "20px 0 22px", display: "grid", gridTemplateColumns: "44px 1fr" }}>
              <span className="num" style={k === n - 1 ? { color: "var(--bleu-clair)" } : undefined}>{String(k + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="h3" style={{ fontSize: 22 }}>
                  {s.title}
                  {k === n - 1 ? <span className="etiq" style={{ marginLeft: 14, verticalAlign: 3 }}>Premium</span> : null}
                </h3>
                <p className="corps" style={{ marginTop: 6, fontSize: 16 }}>{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap sec" id="paliers" style={{ position: "relative" }}>
        <div className="halo" style={{ left: "50%", top: 120, width: 1200, maxWidth: "100%", height: 600, transform: "translateX(-50%)" }} />
        <div className="tete" style={{ position: "relative" }}>
          <h2 className="h2">Deux paliers.</h2>
          <span className="gris" style={{ fontSize: 14 }}>Prix publics, hors taxes.</span>
        </div>
        <div className="colonnes" style={{ position: "relative", marginTop: 56, ["--n" as string]: tiers.length }}>
          {tiers.map((tr, k) => (
            <div key={tr.name} style={{ paddingRight: 56, paddingLeft: k ? 56 : 0 }}>
              <h3 className="etiquette" style={{ margin: 0, color: k ? "var(--bleu-clair)" : undefined }}>
                {tr.name}
                {tr.badge ? <span className="surtitre" style={{ display: "inline", marginLeft: 18 }}>{tr.badge}</span> : null}
              </h3>
              <p className="grand-prix" style={{ margin: "30px 0 0", fontSize: fluide(120, 80) }}>
                {tr.amount}
                <sup>€</sup>
              </p>
              <p style={{ margin: "16px 0 0", fontSize: 16, color: "var(--texte-fort)" }}>HT par mois et par workflow</p>
              {tr.commitment ? <p className="corps gris" style={{ marginTop: 6, fontSize: 15 }}>{tr.commitment}</p> : null}
              <Puces items={tr.items} style={{ marginTop: 32 }} />
              {tr.innovation ? (
                <>
                  <p className="surtitre" style={{ marginTop: 30 }}>Maintien en condition d'innovation</p>
                  <Puces items={tr.innovation} style={{ marginTop: 16 }} />
                </>
              ) : null}
            </div>
          ))}
        </div>
        <p className="gris" style={{ position: "relative", marginTop: 48, fontSize: 15 }}>
          Hébergement et consommation des modèles d'IA chiffrés à part, selon vos volumes.
        </p>
      </section>

      <Manifeste l1="Pour qui." items={o.forWho} />
      <Faq titre="Avant de vous lancer." items={o.faq} />
      <Appel bouton={o.ctaLabel ?? "Parler de la maintenance"} href={contact(o.slug)} />
    </>
  )
}
