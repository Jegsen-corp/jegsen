"use client"

import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { useState, type FormEvent, type ReactNode } from "react"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { product } from "@/lib/content/product"
import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

const subjects = [
  { value: "diagnostic-rentabilite-ia", label: "Diagnostic de rentabilité IA" },
  { value: "sprint-integration-ia", label: "Sprint d'intégration IA" },
  { value: "programme-formation-ia", label: "Programme IA et adoption" },
  { value: "maintenance-suivi-ia", label: "Maintenance et suivi (MCO)" },
  { value: "pilote", label: `Programme pilote ${product.name}` },
  { value: "autre", label: "Autre demande" },
]

const tiers = ["Standard", "Premium"]

const sizes = [
  { value: "1-9", label: "1 à 9 salariés" },
  { value: "10-49", label: "10 à 49 salariés" },
  { value: "50-249", label: "50 à 249 salariés" },
  { value: "250-4999", label: "250 à 4 999 salariés" },
  { value: "5000+", label: "5 000 salariés et plus" },
]

const fieldClass =
  "h-auto min-w-0 w-full rounded-none border-line-strong bg-surface px-[0.9375rem] py-[0.8125rem] text-base! text-ink shadow-none transition-[border-color,box-shadow] focus-visible:border-brand focus-visible:ring-4 focus-visible:ring-brand-soft"

function Field({ id, label, children, className }: { id: string; label: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("grid min-w-0 gap-[0.4375rem]", className)}>
      <Label htmlFor={id} className="text-sm font-semibold">
        {label}
      </Label>
      {children}
    </div>
  )
}

function Row({ children, className }: { children: ReactNode; className?: string }) {
  // Requête de conteneur : deux colonnes seulement si le formulaire lui-même est assez large (pas l'écran).
  return <div className={cn("grid gap-4 @md:grid-cols-2", className)}>{children}</div>
}

/** Formulaire relié au paramètre `?offre=` de l'URL (à placer sous un Suspense). */
export function ContactFormFields() {
  const params = useSearchParams()
  const initial = params.get("offre")
  // Palier choisi sur la page maintenance (« Choisir Standard », « Choisir Premium »), repris dans le sujet.
  const palier = initial === "maintenance-suivi-ia" ? tiers.find((t) => t === params.get("palier")) : undefined
  // Pas de valeur par défaut : un sujet ou un effectif pré-rempli serait souvent laissé tel quel, donc faux.
  const [subject, setSubject] = useState(subjects.some((s) => s.value === initial) ? (initial as string) : "")
  const [size, setSize] = useState("")
  const [consent, setConsent] = useState(false)
  const [status, setStatus] = useState("")
  const [sending, setSending] = useState(false)
  const [sentAt, setSentAt] = useState(0) // dernier envoi réussi

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    if (String(data.get("hp") || "").trim()) return // piège à robots
    if (!subject || !size) {
      setStatus(!subject ? "Choisissez le sujet de votre demande." : "Indiquez l'effectif de votre entreprise.")
      form.querySelector<HTMLElement>(!subject ? "#subject" : "#size")?.focus()
      return
    }
    data.set("subject", subject)
    data.set("size", size)
    const baseLabel = subjects.find((s) => s.value === subject)?.label ?? "Contact"
    const subjectLabel = palier && subject === "maintenance-suivi-ia" ? `${baseLabel}, palier ${palier}` : baseLabel
    const sizeLabel = sizes.find((s) => s.value === size)?.label ?? size

    if (!site.formEndpoint) {
      const body = [
        `Nom : ${data.get("name")}`,
        `Entreprise : ${data.get("company")}`,
        `Taille : ${sizeLabel}`,
        `E-mail : ${data.get("email")}`,
        `Téléphone : ${data.get("phone") || "non renseigné"}`,
        "",
        String(data.get("message") || ""),
      ].join("\n")
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`[Site] ${subjectLabel}`)}&body=${encodeURIComponent(body)}`
      setStatus("Votre messagerie s'ouvre avec le message pré-rempli. Il ne reste qu'à l'envoyer.")
      return
    }

    setSending(true)
    data.delete("hp")
    data.set("size", sizeLabel)
    data.set("subject", subjectLabel)
    data.set("_subject", `[Site Jegsen] ${subjectLabel}`)
    data.set("_replyto", String(data.get("email") || ""))
    data.set("_template", "table")
    data.set("_captcha", "false")
    try {
      // Constaté le 19/12/2026 : l'e-mail est parti alors que la page attendait encore la réponse du relais.
      // On attend l'en-tête de réponse 20 secondes au plus, puis le corps 3 secondes au plus :
      // un statut 2xx sans corps lisible vaut succès (l'e-mail est parti).
      let res: Response
      try {
        res = await fetch(site.formEndpoint, { method: "POST", body: data, headers: { Accept: "application/json" }, signal: AbortSignal.timeout(20000) })
      } catch (err) {
        if (err instanceof DOMException && err.name === "TimeoutError") {
          setStatus(`Le service d'envoi ne répond pas. Votre message est peut-être parti : pour en être sûr, écrivez-nous à ${site.email}.`)
          return
        }
        throw err
      }
      const json: { success?: boolean | string } = await Promise.race([
        res.json().catch(() => ({})),
        new Promise<Record<string, never>>((ok) => setTimeout(() => ok({}), 3000)),
      ])
      if (!res.ok || json.success === false || json.success === "false") throw new Error(String(res.status))
      form.reset()
      setConsent(false)
      setStatus("Merci, votre message est bien parti.")
      setSentAt(Date.now())
    } catch {
      setStatus(`L'envoi a échoué. Écrivez-nous directement à ${site.email}.`)
    } finally {
      setSending(false)
    }
  }

  return (
    <form className="@container grid gap-4" onSubmit={onSubmit}>
      <Row>
        <Field id="name" label="Nom et prénom">
          <Input id="name" name="name" required autoComplete="name" className={fieldClass} />
        </Field>
        <Field id="company" label="Entreprise">
          <Input id="company" name="company" required autoComplete="organization" className={fieldClass} />
        </Field>
      </Row>
      <Row>
        <Field id="email" label="E-mail professionnel">
          <Input id="email" name="email" type="email" required autoComplete="email" className={fieldClass} />
        </Field>
        <Field id="phone" label="Téléphone (facultatif)">
          <Input id="phone" name="phone" type="tel" autoComplete="tel" className={fieldClass} />
        </Field>
      </Row>
      {/* Les sujets sont longs (« Diagnostic de rentabilité IA ») : côte à côte seulement si le formulaire est large, sujet plus large que l'effectif */}
      <Row className="@md:grid-cols-1 @lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <Field id="subject" label="Sujet">
          <Select value={subject} onValueChange={setSubject}>
            <SelectTrigger id="subject" aria-required="true" className={cn(fieldClass, "data-[size=default]:h-auto [&_[data-slot=select-value]]:block! [&_[data-slot=select-value]]:truncate data-[placeholder]:text-ink-3")}>
              <SelectValue placeholder="Choisir…" />
            </SelectTrigger>
            <SelectContent position="popper" className="rounded-none">
              {subjects.map((s) => (
                <SelectItem key={s.value} value={s.value}>
                  {s.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <Field id="size" label="Effectif">
          <Select value={size} onValueChange={setSize}>
            <SelectTrigger id="size" aria-required="true" className={cn(fieldClass, "data-[size=default]:h-auto [&_[data-slot=select-value]]:block! [&_[data-slot=select-value]]:truncate data-[placeholder]:text-ink-3")}>
              <SelectValue placeholder="Choisir…" />
            </SelectTrigger>
            <SelectContent position="popper" className="rounded-none">
              {sizes.map((s) => (
                <SelectItem key={s.value} value={s.value}>
                  {s.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
      </Row>
      <Field id="message" label="Votre besoin">
        <Textarea
          id="message"
          name="message"
          required
          placeholder="Quel processus vous prend le plus de temps ? Quels outils utilisez-vous ? Quels volumes (documents, e‑mails, demandes) par mois ?"
          className={cn(fieldClass, "min-h-[9.375rem] resize-y")}
        />
      </Field>
      <input
        type="text"
        name="hp"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        defaultValue=""
        className="pointer-events-none absolute -left-[624.9375rem] size-0 opacity-0"
      />
      <div className="grid grid-cols-[1.25rem_1fr] gap-2.5 text-sm text-ink-2">
        <Checkbox
          id="consent"
          name="consent"
          required
          checked={consent}
          onCheckedChange={(v) => setConsent(v === true)}
          // 20 px visibles, zone tactile élargie à 40 px par un pseudo-élément.
          className="mt-0.5 size-5 border-line-strong after:absolute after:-inset-[0.625rem] after:content-[''] data-[state=checked]:border-brand data-[state=checked]:bg-brand"
        />
        <label htmlFor="consent">
          J'accepte que mes données soient utilisées pour répondre à ma demande, conformément à la{" "}
          <Link href="/confidentialite" className="underline underline-offset-3">
            politique de confidentialité
          </Link>
          .
        </label>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" disabled={sending} className="peint" data-envoye={sentAt > 0 || undefined}>
          {sending ? "Envoi…" : "Envoyer"} <i aria-hidden="true" />
        </button>
      </div>
      <p role="status" className="m-0 min-h-[1.4em] text-[0.9375rem] text-ink-2">
        {status}
      </p>
    </form>
  )
}
