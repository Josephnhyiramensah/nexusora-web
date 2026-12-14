import { useMemo, useState, useEffect } from 'react'

// Twinkling starfield — deterministic per mount, respects reduced motion.
function StarField({ count = 82 }) {
  const stars = useMemo(() => {
    const out = []
    for (let i = 0; i < count; i++) {
      const big = Math.random() < 0.12
      out.push({
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: big ? 2.6 + Math.random() * 1.4 : Math.random() * 1.6 + 0.8,
        delay: Math.random() * 6,
        dur: 2.6 + Math.random() * 4,
        gold: Math.random() < 0.26,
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
