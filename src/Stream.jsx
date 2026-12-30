import { useEffect, useRef } from 'react'

// Loose strands that settle into one calm current. They open and close the site.
const W = 1440, H = 420, COUNT = 13, STEP = 48
const ease = (x) => x * x * (3 - 2 * x)

function strand(i, t, flip) {
  const spread = i / (COUNT - 1) - 0.5
  const pts = []
  for (let x = -STEP; x <= W + STEP; x += STEP) {
    const p = flip ? 1 - x / W : x / W
    const loose = 1 - ease(Math.min(1, Math.max(0, (p - 0.08) / 0.8)))
    const wave = Math.sin(p * (5.2 + i * 0.33) + i * 1.9 + t * (0.1 + i * 0.006)) * 118 * loose
    const swell = Math.sin(p * 4.4 + t * 0.14) * 26
    const y = H / 2 + spread * (54 + 90 * loose) + wave + swell
    pts.push([x, y])
  }
  // Curve through the midpoints, so there is never a corner.
  let d = `M${pts[0][0]} ${pts[0][1].toFixed(1)}`
  for (let n = 1; n < pts.length - 1; n++) {
    const [x, y] = pts[n], [x2, y2] = pts[n + 1]
    d += `Q${x} ${y.toFixed(1)} ${(x + x2) / 2} ${((y + y2) / 2).toFixed(1)}`
  }
  return d
}

export default function Stream({ flip = false }) {
  const svg = useRef(null)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const paths = [...svg.current.querySelectorAll('path')]
    let raf = 0
    const tick = (ms) => {
      paths.forEach((p, i) => p.setAttribute('d', strand(i, ms / 1000, flip)))
      raf = requestAnimationFrame(tick)
    }
    const seen = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf)
      if (e.isIntersecting) raf = requestAnimationFrame(tick)
    })
    seen.observe(svg.current)
    return () => { seen.disconnect(); cancelAnimationFrame(raf) }
  }, [flip])
  return (
    <svg ref={svg} className="stream" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
      {Array.from({ length: COUNT }, (_, i) => (
        <path key={i} d={strand(i, 0, flip)} className={i === 7 ? 'warm' : ''} style={{ opacity: i === 7 ? 0.85 : 0.2 + (i % 4) * 0.1 }} />
      ))}
    </svg>
  )
}
