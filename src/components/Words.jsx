import { useEffect, useRef, useState } from 'react'

const toText = (c) => (Array.isArray(c) ? c.map(toText).join('') : c == null || c === false ? '' : String(c))

// Heading text that rises into place word by word when it scrolls into view.
// Used as the heading itself (<Words as="h2">…</Words>), or as a span inside a
// heading that carries its own aria-label (the hero title).
export default function Words({ as: Tag = 'span', children, start = 0, step = 45, className = '', ...rest }) {
  const text = toText(children).replace(/\s+/g, ' ').trim()
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    setShown(false)
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) { setShown(true); return }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setShown(true); io.disconnect() }
    }, { threshold: 0.2, rootMargin: '0px 0px -30px 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [text])

  const words = text.split(' ')
  const nested = Tag === 'span'
  return (
    <Tag ref={ref} className={`words ${shown ? 'is-in' : ''} ${className}`.trim()} {...(nested ? { 'aria-hidden': true } : { 'aria-label': text })} {...rest}>
      {words.map((w, i) => (
        <span key={`${text}-${i}`}>
          <span className="words__w" aria-hidden="true"><span style={{ '--d': `${(start + i) * step}ms` }}>{w}</span></span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  )
}
