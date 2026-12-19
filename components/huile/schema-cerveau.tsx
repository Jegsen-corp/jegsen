import { Medaillon } from "./ui"

/*
 * Le cerveau d'entreprise : vos données convergent vers le médaillon peint, les usages en repartent.
 * Un seul SVG (760 × 520) pour garder les proportions à toutes les largeurs ; des particules suivent les traits.
 */

const ENTREES = [
  { id: "fb1", y: 116, label: "Documents", d: "M160 116 C 250 116, 250 224, 268 224" },
  { id: "fb2", y: 188, label: "E-mails", d: "M160 188 C 250 188, 250 242, 268 242" },
  { id: "fb3", y: 260, label: "CRM", d: "M160 260 C 250 260, 250 260, 268 260" },
  { id: "fb4", y: 332, label: "ERP", d: "M160 332 C 250 332, 250 278, 268 278" },
  { id: "fb5", y: 404, label: "Procédures", d: "M160 404 C 250 404, 250 296, 268 296" },
]
const SORTIES = [
  { id: "fv1", y: 164, label: "Réponses sourcées", d: "M492 236 C 520 236, 520 164, 590 164" },
  { id: "fv2", y: 260, label: "Workflows agentiques", d: "M492 260 C 520 260, 520 260, 590 260" },
  { id: "fv3", y: 356, label: "Décisions avec Pew", d: "M492 284 C 520 284, 520 356, 590 356" },
]

function Particule({ chemin, debut, couleur }: { chemin: string; debut: number; couleur: string }) {
  return (
    <circle className="part" r="2.4" fill={couleur} opacity="0">
      <animateMotion dur="3.2s" begin={`${debut}s`} repeatCount="indefinite" calcMode="spline" keyPoints="0;1" keyTimes="0;1" keySplines=".45 0 .55 1">
        <mpath href={`#${chemin}`} />
      </animateMotion>
      <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.12;.85;1" dur="3.2s" begin={`${debut}s`} repeatCount="indefinite" />
    </circle>
  )
}

const label = { fontFamily: "var(--ft)", fontSize: 19, fontWeight: 500 } as const
const petit = { fontSize: 12, fontWeight: 600, letterSpacing: "0.08em" } as const

export function SchemaCerveau({ className = "" }: { className?: string }) {
  return (
    <>
      <SchemaMobile />
      <div className={`schema ${className}`}>
      <svg
        viewBox="0 0 760 520"
        width="100%"
        height="100%"
        role="img"
        aria-label="Vos documents, e-mails, CRM, ERP et procédures alimentent le cerveau d'entreprise, qui sert les réponses sourcées, les workflows agentiques et les décisions avec Pew."
        style={{ overflow: "visible" }}
      >
        <defs>
          <clipPath id="cerveau-disque">
            <circle cx="380" cy="260" r="118" />
          </clipPath>
          <radialGradient id="cerveau-voile">
            <stop offset="0" stopColor="#0b0d12" stopOpacity=".25" />
            <stop offset=".7" stopColor="#0b0d12" stopOpacity="0" />
          </radialGradient>
        </defs>
        {ENTREES.map((e, k) => (
          <g key={e.id}>
            <path id={e.id} d={e.d} fill="none" stroke="#8ea0ff" strokeWidth="1.2" opacity=".85" />
            <Particule chemin={e.id} debut={k * 0.32} couleur="#b7c3ff" />
            <Particule chemin={e.id} debut={1.6 + k * 0.32} couleur="#b7c3ff" />
            <circle cx="152" cy={e.y} r="1.8" fill="#8ea0ff" />
            <text x="140" y={e.y} textAnchor="end" dominantBaseline="middle" fill="#c9cbe0" style={label}>
              {e.label}
            </text>
          </g>
        ))}
        {SORTIES.map((s, k) => (
          <g key={s.id}>
            <path id={s.id} d={s.d} fill="none" stroke="#5fd3b8" strokeWidth="1.2" opacity=".85" />
            <Particule chemin={s.id} debut={1.1 + k * 0.4} couleur="#9ff0d9" />
            <Particule chemin={s.id} debut={2.7 + k * 0.4} couleur="#9ff0d9" />
            <circle cx="590" cy={s.y} r="1.8" fill="#5fd3b8" />
            <text x="604" y={s.y} dominantBaseline="middle" fill="#efeef8" style={label}>
              {s.label}
            </text>
          </g>
        ))}
        <text x="150" y="10" textAnchor="end" fill="#8ea0ff" style={petit}>
          VOS DONNÉES
        </text>
        <text x="600" y="10" fill="#5fd3b8" style={petit}>
          LES USAGES
        </text>

        <g clipPath="url(#cerveau-disque)">
          <g className="derive" style={{ transformBox: "fill-box" }}>
            <image href="/huile/ciel-1440.webp" x="262" y="142" width="236" height="236" preserveAspectRatio="xMidYMid slice" />
          </g>
          <circle cx="380" cy="260" r="118" fill="url(#cerveau-voile)" />
        </g>
        <circle cx="380" cy="260" r="118" fill="none" stroke="rgba(239,238,248,.35)" />
        <circle className="part" cx="380" cy="260" r="118" fill="none" stroke="#b7c3ff" strokeOpacity="0" strokeWidth="1">
          <animate attributeName="r" values="118;118;112;104" keyTimes="0;.6;.75;1" dur="3.2s" repeatCount="indefinite" />
          <animate attributeName="stroke-opacity" values="0;0;.45;0" keyTimes="0;.6;.75;1" dur="3.2s" repeatCount="indefinite" />
          <animate attributeName="stroke-width" values="1;1;10;14" keyTimes="0;.6;.75;1" dur="3.2s" repeatCount="indefinite" />
        </circle>
        <g transform="translate(348 228) scale(2.667)">
          <path d="M3 12A9 9 0 1 0 12 3" fill="none" stroke="#f3f4f6" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="3" cy="12" r="2.4" fill="#3355ff" stroke="#f3f4f6" strokeWidth=".8" />
          <circle cx="12" cy="12" r="1.9" fill="#f3f4f6" />
        </g>
        <text x="380" y="418" textAnchor="middle" fill="#dfe3ff" style={petit}>
          LE CERVEAU
        </text>
        <text x="380" y="442" textAnchor="middle" fill="#9a9eb2" style={{ fontSize: 14 }}>
          Indexé, sourcé, sécurisé
        </text>
      </svg>
      </div>
    </>
  )
}

/** Sur petit écran, le schéma devient le médaillon suivi des deux listes. */
function SchemaMobile() {
  return (
    <div className="schema-mobile" aria-hidden="true">
      <Medaillon diametre={180} position="62% 30%" vivant />
      <div className="g-2" style={{ gap: 24, marginTop: 28, width: "100%" }}>
        <div>
          <p className="surtitre" style={{ color: "#8ea0ff" }}>Vos données</p>
          <ul className="puces" style={{ marginTop: 14 }}>
            {ENTREES.map((e) => (
              <li key={e.id}>{e.label}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="surtitre" style={{ color: "#5fd3b8" }}>Les usages</p>
          <ul className="puces" style={{ marginTop: 14 }}>
            {SORTIES.map((e) => (
              <li key={e.id}>{e.label}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
