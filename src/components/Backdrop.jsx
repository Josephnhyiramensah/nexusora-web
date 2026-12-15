import { useMemo, useState, useEffect } from 'react'

// Small seeded random generator: the same stars on the built page and in the
// browser, so the prerendered markup matches what React draws.
function seeded(seed) {
  return () => {
    seed = (seed + 0x6D2B79F5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// Twinkling starfield, the same on every load; respects reduced motion.
function StarField({ count = 82 }) {
  const stars = useMemo(() => {
    const random = seeded(2025)
    const out = []
    for (let i = 0; i < count; i++) {
      const big = random() < 0.12
      out.push({
        left: random() * 100,
        top: random() * 100,
        size: big ? 2.6 + random() * 1.4 : random() * 1.6 + 0.8,
        delay: random() * 6,
        dur: 2.6 + random() * 4,
        gold: random() < 0.26,
        big,
      })
    }
    return out
  }, [count])
  return (
    <div className="stars" aria-hidden="true">
      {stars.map((s, i) => (
        <span key={i} className={`star ${s.gold ? 'star--gold' : ''} ${s.big ? 'star--big' : ''}`} style={{
          left: `${s.left}%`, top: `${s.top}%`, width: s.size, height: s.size,
          animationDelay: `${s.delay}s`, animationDuration: `${s.dur}s`,
        }} />
      ))}
    </div>
  )
}

// Starfield over the brand gradient, with an optional cross-fading photo slideshow.
export default function Backdrop({ images = [], stars = true, veil = 'strong' }) {
  const [idx, setIdx] = useState(0)
  useEffect(() => {
    if (images.length < 2) return
    const t = setInterval(() => setIdx(i => (i + 1) % images.length), 7000)
    return () => clearInterval(t)
  }, [images.length])
  return (
    <div className="backdrop" aria-hidden="true">
      {images.map((src, i) => (
        <div key={i} className={`backdrop__img ${i === idx ? 'is-active' : ''}`}
          style={{ backgroundImage: `url(${src})` }} />
      ))}
      {images.length > 0 && <div className={`backdrop__veil backdrop__veil--${veil}`} />}
      {stars && <StarField />}
    </div>
  )
}
