"use client"

import { animate, useInView } from "framer-motion"
import { useReducedMotion } from "@/components/motion/use-reduced-motion"
import { useEffect, useRef } from "react"

/**
 * Compteur qui monte jusqu'à `to` quand il entre dans l'écran.
 * La page servie porte la vraie valeur (moteurs de recherche, aperçus de lien, lecteurs d'écran) :
 * le chiffre animé est décoratif, la valeur exacte reste lisible pour les technologies d'assistance.
 */
export function CountUp({ to, duration = 1.4 }: { to: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduce = useReducedMotion()

  // Hors de l'écran au chargement : repart de 0 pour que l'animation reste visible.
  useEffect(() => {
    const el = ref.current
    if (!el || reduce) return
    const r = el.getBoundingClientRect()
    if (r.top > window.innerHeight || r.bottom < 0) el.textContent = "0"
  }, [reduce])

  useEffect(() => {
    const el = ref.current
    if (!el || !inView || reduce) return
    const from = Number(el.textContent) || 0
    if (from === to) return
    const controls = animate(from, to, {
      duration,
      ease: [0.33, 1, 0.68, 1],
      onUpdate: (v) => {
        el.textContent = String(Math.round(v))
      },
    })
    return () => controls.stop()
  }, [inView, reduce, to, duration])

  return (
    <>
      <span ref={ref} aria-hidden="true">
        {to}
      </span>
      <span className="sr-only">{to}</span>
    </>
  )
}
