import type { ReactNode } from "react"
import type { OfferDetail } from "@/lib/content/types"
import { crete } from "./crete-donnees"
import { Appel, Chiffres, Colonnes, Faq, HerosOffre, LienCta, Manifeste, Medaillon, Miettes, Boutons, Peint, Puces, fluide } from "./ui"

/*
 * Les quatre offres partagent un en-tête sobre (titre en casse normale), puis chacune a son propre
 * temps fort : déroulé sur un trait, crête du tableau, grands prix, cycle peint.
 */

const NB = "\u202f"
const contact = (slug: string) => `/contact?offre=${slug}`
const a = <span className="a">à</span>

/* ---------------------------------------------------------------- Diagnostic */

/** Ce que le diagnostic apporte, tiré de ses livrables. */
const APPORTS = [
  { titre: "Où l'IA rapporte.", texte: "La carte de vos processus, avec ceux où elle n'apporte rien." },
  { titre: "Combien elle rapporte.", texte: "Gain, coût et délai de retour, calculés sur vos chiffres." },
  { titre: "Par où commencer.", texte: "Les premiers chantiers, classés, avec leurs risques." },
]

export function OffreDiagnostic({ o }: { o: OfferDetail }) {
  const cta = { href: contact(o.slug), label: o.ctaLabel ?? "Réserver un diagnostic" }
  return (
    <div className="offre">
      <HerosOffre
        crumb="Diagnostic"
        surtitre={o.kicker}
        titre="Diagnostic de rentabilité IA."
        lead={o.lead}
        cta={cta}
        lien={{ href: "#deroule", label: "Voir le déroulé" }}
        reperes={<>1 semaine · 1{NB}500{"\u00a0"}€ HT, au forfait</>}
        centre
      />

      {/* d'abord ce que le diagnostic apporte */}
      <section className="wrap respire">
        <h2 className="h2 centre">Ce que vous saurez.</h2>
        <div className="apports">
          {APPORTS.map((a, k) => (
            <div key={a.titre}>
              <span className="num">{String(k + 1).padStart(2, "0")}</span>
              <h3>{a.titre}</h3>
              <p>{a.texte}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap respire">
        <div className="g-split large centre">
          <h2 className="h2">Pour qui.</h2>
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
        <h2 className="h2 centre">Une semaine, quatre étapes.</h2>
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

      {/* le prix vient après ce que l'on apporte : visible, sans prendre la page */}
      <section className="wrap respire" style={{ position: "relative" }}>
        <div className="halo" style={{ left: "62%", top: "60%", width: 900, maxWidth: "100%", height: 460, transform: "translate(-50%,-50%)" }} />
        <div className="g-split large centre" style={{ position: "relative" }}>
          <h2 className="h2">Le prix.</h2>
          <div>
            <p className="grand-prix" style={{ margin: 0, fontSize: fluide(104, 72) }}>
              1{NB}500<sup>€</sup>
            </p>
            <p className="corps" style={{ marginTop: 24, fontSize: 18, maxWidth: "46ch" }}>
              HT, au forfait. Déduit d'une intégration de 5{NB}000{"\u00a0"}€{"\u00a0"}HT ou plus.
            </p>
            <Peint href={cta.href} className="mt-9">
              {cta.label}
            </Peint>
          </div>
        </div>
      </section>

      <div className="respire-faq">
        <Faq titre="Avant de vous lancer." items={o.faq} />
      </div>
      <Appel bouton={cta.label} href={cta.href} />
    </div>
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
  return (
    <div className="offre">
      <HerosOffre crumb="Intégration" surtitre={o.kicker} titre="Sprint d'intégration IA." lead={o.lead} centre
        cta={{ href: contact(o.slug), label: "Parler d'un processus" }} lien={{ href: "#deroule", label: "Voir le déroulé" }}
      />
      <Chiffres
        className="sous-heros"
        note="Au-delà d'un processus simple, le prix dépend des outils, des volumes et des contrôles."
        cols={[
          { label: "Prix", dessus: "dès", valeur: `2${NB}900`, unite: "€", detail: "HT, sur devis." },
          { label: "Durée", valeur: <>2{a}6</>, detail: "semaines." },
          { label: "Livrable", valeur: "1", detail: "workflow en production." },
        ]}
      />
      <Manifeste l1="Ce que nous" l2="automatisons." items={(o.examples ?? []).map((e) => e.title)}>
        <LienCta href="/cas-usage" style={{ marginTop: 30 }}>
          Voir les cas d'usage
        </LienCta>
      </Manifeste>
      <section className="sec" id="deroule">
        <div className="wrap">
          <h2 className="h2 centre">Du cadrage à la mesure.</h2>
        </div>
        <Crete steps={o.steps} />
        <div className="wrap">
          <ol className="g-4 etapes-crete" style={{ columnGap: 0, padding: 0, listStyle: "none" }}>
            {o.steps.map((s, k) => (
              <li key={s.title} style={{ textAlign: "center", padding: "0 20px" }}>
                <span className="num" aria-hidden="true">{String(k + 1).padStart(2, "0")}</span>
                <h3 className="h3" style={{ fontSize: 22 }}>{s.title}</h3>
                <p className="corps" style={{ marginTop: 10, fontSize: 15.5 }}>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <Manifeste l1="Ce que" l2="vous obtenez." items={o.deliverables} />
      <Faq titre="Avant de vous lancer." items={o.faq} />
      <Appel bouton="Parler d'un processus" href={contact(o.slug)} />
    </div>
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
    <div className="offre">
      <HerosOffre crumb="Formation" surtitre={o.kicker} titre="Programme IA et adoption." lead={o.lead} centre
        cta={{ href: contact(o.slug), label: "Former vos équipes" }} lien={{ href: "#programme", label: "Voir le programme" }}
      />
      <section className="wrap sec sous-heros">
        <h2 className="h2 centre">Deux formules, deux jours.</h2>
        <div className="g-2 formules" style={{ marginTop: 72 }}>
          <GrandPrix montant="950" legende={<>HT par participant, en session ouverte. Maintenue dès {p?.minPeople ?? 4}{"\u00a0"}inscrits.</>} />
          <GrandPrix montant={`3${NB}500`} bleu legende={<>HT pour votre équipe, dans vos locaux. De {p?.teamMin ?? 3} à {p?.teamMax ?? 10}{"\u00a0"}personnes.</>} />
        </div>
      </section>
      <Manifeste l1="Ce qui" l2="reste après." items={o.deliverables} />
      <Manifeste l1="Pour qui." items={o.forWho} />
      <Colonnes id="programme" titre="Le programme." steps={o.steps} centre />
      <Faq titre="Avant de vous lancer." items={o.faq} />
      <Appel bouton="Former vos équipes" href={contact(o.slug)} />
    </div>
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

/** Le maintien en condition d'innovation, en trois temps. */
const MCI = [
  { titre: "Tester.", texte: "Tous les six mois, les avancées de l'IA essayées sur un échantillon de vos documents." },
  { titre: "Mesurer.", texte: "Qualité, coût et délai de traitement, comparés à votre workflow actuel." },
  { titre: "Mettre en place.", texte: "Ce qui en vaut la peine, sans nouveau projet à budgéter." },
]

export function OffreMaintenance({ o }: { o: OfferDetail }) {
  const tiers = o.tiers ?? []
  const n = o.steps.length
  return (
    <div className="offre">
      <section className="wrap haut" style={{ position: "relative" }}>
        <div className="g-split heros-cycle">
          <div>
            <Miettes items={[{ label: "Offres" }, { label: "Maintenance" }]} />
            <p className="surtitre" style={{ marginTop: 72 }}>{o.kicker}</p>
            <h1 className="h1" style={{ marginTop: 22, fontSize: fluide(96, 42), maxWidth: "10ch" }}>Maintenance et suivi.</h1>
            <div style={{ marginTop: 36 }}>
              <p className="lead" style={{ color: "var(--texte)", maxWidth: 460, textWrap: "balance" }}>{o.lead}</p>
              <Boutons cta={{ href: contact(o.slug), label: o.ctaLabel ?? "Parler de la maintenance" }} lien={{ href: "#paliers", label: "Voir les paliers" }} style={{ marginTop: 34 }} />
            </div>
          </div>
          <div style={{ position: "relative", paddingTop: 70 }}>
            <div className="halo" style={{ left: "50%", top: "50%", width: 680, maxWidth: "120%", height: 560, transform: "translate(-50%,-50%)" }} />
            <Cycle n={n} />
          </div>
        </div>
      </section>

      <section className="wrap sec palier-sec" id="paliers" style={{ position: "relative" }}>
        <div className="halo" style={{ left: "50%", top: 120, width: 1200, maxWidth: "100%", height: 600, transform: "translateX(-50%)" }} />
        <h2 className="h2 centre" style={{ position: "relative" }}>Deux paliers.</h2>
        <div className="colonnes" style={{ position: "relative", marginTop: 72, ["--n" as string]: tiers.length }}>
          {tiers.map((tr) => (
            <div key={tr.name} className={tr.innovation ? "palier palier-mci" : "palier"}>
              <h3 className="etiquette" style={{ margin: 0, color: tr.innovation ? "var(--bleu-clair)" : undefined }}>
                {tr.name} <span className="palier-code">{tr.code}</span>
              </h3>
              <p className="grand-prix" style={{ margin: "30px 0 0", fontSize: fluide(104, 72) }}>
                {tr.amount}
                <sup>€</sup>
              </p>
              <p style={{ margin: "16px 0 0", fontSize: 16, color: "var(--texte-fort)" }}>HT par mois et par workflow</p>
              {tr.commitment ? <p className="corps gris" style={{ marginTop: 6, fontSize: 15 }}>{tr.commitment}</p> : null}
              {tr.innovation ? (
                <>
                  <p className="palier-mci-titre">Maintien en condition d'innovation.</p>
                  <Puces items={tr.innovation} style={{ marginTop: 16 }} />
                </>
              ) : null}
              <Puces items={tr.items} style={{ marginTop: tr.innovation ? 26 : 32 }} />
            </div>
          ))}
        </div>
        <p className="gris" style={{ position: "relative", marginTop: 48, fontSize: 15 }}>
          Hébergement et consommation des modèles d'IA chiffrés à part, selon vos volumes.
        </p>
      </section>

      {/* la MCI : l'axe qui distingue l'offre */}
      <section className="wrap sec" id="mci" style={{ position: "relative" }}>
        <div className="halo" style={{ left: "50%", top: 40, width: 1000, maxWidth: "100%", height: 520, transform: "translateX(-50%)" }} />
        <p className="surtitre" style={{ position: "relative", textAlign: "center" }}>Palier Premium</p>
        <h2 className="h2 centre" style={{ position: "relative", marginTop: 18 }}>Maintien en condition d'innovation.</h2>
        <p className="lead" style={{ position: "relative", margin: "28px auto 0", maxWidth: 620, textAlign: "center", color: "var(--texte)", textWrap: "balance" }}>
          L'IA progresse en quelques mois : nouveaux modèles, nouvelles fonctions, baisses de prix. Votre workflow en profite, sans nouveau projet.
        </p>
        <div className="apports" style={{ position: "relative" }}>
          {MCI.map((a, i) => (
            <div key={a.titre}>
              <span className="num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{a.titre}</h3>
              <p>{a.texte}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap sec">
        <h2 className="h2 centre">En continu.</h2>
        <ol className="g-2" style={{ marginTop: 64, columnGap: 64, rowGap: 0, padding: 0, listStyle: "none" }}>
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

      <Manifeste l1="Pour qui." items={o.forWho} />

      <Faq titre="Avant de vous lancer." items={o.faq} />
      <Appel bouton={o.ctaLabel ?? "Parler de la maintenance"} href={contact(o.slug)} />
    </div>
  )
}
