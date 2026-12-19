"use client"

import { useEffect, useRef } from "react"

/*
 * Ciel vivant de l'accueil : le tableau, rendu en WebGL, coule lentement dans le sens des coups de pinceau
 * (carte de flux /huile/flux.webp : rouge et vert pour la direction, bleu pour la part de ciel).
 * Le ciel glisse aussi un peu au défilement, la terre reste en place. Sans WebGL ou avec
 * « réduire les animations », l'image fixe placée dessous reste seule visible.
 */

const VS = "attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}"
const FS =
  "precision highp float;varying vec2 v;uniform sampler2D img,flx;uniform vec2 a,b;uniform float t,par;" +
  "void main(){vec2 uv=v*a+b;vec4 f=texture2D(flx,uv);float sky=smoothstep(.15,.95,f.b);" +
  "vec2 d=vec2(f.r*2.-1.,f.g*2.-1.)*vec2(1.,1.6);" +
  "float ph=.35*sin(uv.x*11.)*sin(uv.y*7.+1.3);" +
  "float p0=fract(t*.045+ph),p1=fract(t*.045+ph+.5);float amp=.005*sky;" +
  "vec2 s=uv-vec2(0.,par*sky);" +
  "vec3 c0=texture2D(img,s-d*amp*(p0-.5)).rgb,c1=texture2D(img,s-d*amp*(p1-.5)).rgb;" +
  "float w=abs(p0*2.-1.);gl_FragColor=vec4(mix(c0,c1,w),1.);}"

const IW = 2880
const IH = 1800

export function CielVivant() {
  const toile = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const cv = toile.current
    const heros = cv?.parentElement
    if (!cv || !heros) return
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const gl = cv.getContext("webgl", { premultipliedAlpha: false, antialias: false })
    if (!gl) return

    const shader = (type: number, src: string) => {
      const o = gl.createShader(type)!
      gl.shaderSource(o, src)
      gl.compileShader(o)
      return o
    }
    const pr = gl.createProgram()!
    gl.attachShader(pr, shader(gl.VERTEX_SHADER, VS))
    gl.attachShader(pr, shader(gl.FRAGMENT_SHADER, FS))
    gl.linkProgram(pr)
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return
    gl.useProgram(pr)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
    const lp = gl.getAttribLocation(pr, "p")
    gl.enableVertexAttribArray(lp)
    gl.vertexAttribPointer(lp, 2, gl.FLOAT, false, 0, 0)
    const U = Object.fromEntries(["img", "flx", "a", "b", "t", "par"].map((n) => [n, gl.getUniformLocation(pr, n)]))
    gl.uniform1i(U.img, 0)
    gl.uniform1i(U.flx, 1)

    let pret = 0
    let visible = true
    let raf = 0
    let fini = false
    const t0 = performance.now()

    const taille = () => {
      const r = heros.getBoundingClientRect()
      const dpr = Math.min(2, devicePixelRatio || 1)
      cv.width = Math.round(r.width * dpr)
      cv.height = Math.round(r.height * dpr)
      gl.viewport(0, 0, cv.width, cv.height)
      const s = Math.max(r.width / IW, r.height / IH)
      const dw = IW * s
      const dh = IH * s
      gl.uniform2f(U.a, r.width / dw, r.height / dh)
      gl.uniform2f(U.b, -((r.width - dw) * 0.5) / dw, -((r.height - dh) * 0.4) / dh)
    }
    const rendu = () => {
      const h = heros.offsetHeight
      const s = Math.max(heros.offsetWidth / IW, h / IH)
      gl.uniform1f(U.par, ((Math.min(Math.max(0, scrollY), h) * 0.28) / h) * (h / (IH * s)))
      gl.uniform1f(U.t, (performance.now() - t0) / 1000)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    }
    const boucle = () => {
      if (fini) return
      if (visible && !document.hidden) rendu()
      raf = requestAnimationFrame(boucle)
    }
    const texture = (url: string, unite: number, ok: () => void) => {
      const im = new Image()
      im.onload = () => {
        const tx = gl.createTexture()
        gl.activeTexture(gl.TEXTURE0 + unite)
        gl.bindTexture(gl.TEXTURE_2D, tx)
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im)
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
        ok()
      }
      im.src = url
    }
    const io = new IntersectionObserver((es) => {
      visible = es[0].isIntersecting
    })
    io.observe(heros)
    const surTaille = () => {
      taille()
      rendu()
    }
    addEventListener("resize", surTaille)
    const charge = () => {
      if (++pret < 2 || fini) return
      taille()
      rendu()
      cv.style.opacity = "1"
      boucle()
    }
    texture("/huile/ciel.webp", 0, charge)
    texture("/huile/flux.webp", 1, charge)

    return () => {
      fini = true
      cancelAnimationFrame(raf)
      io.disconnect()
      removeEventListener("resize", surTaille)
    }
  }, [])

  return <canvas ref={toile} aria-hidden="true" />
}

/** Repli des révélations au pinceau quand le navigateur ne lie pas les animations au défilement. */
export function RevelationsRepli() {
  useEffect(() => {
    if (typeof CSS !== "undefined" && CSS.supports("animation-timeline: view()")) return
    document.documentElement.classList.add("js-revele")
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("vu")
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.6 }
    )
    document.querySelectorAll(".revele").forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return null
}
