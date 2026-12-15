import { useEffect } from 'react'

// Site-wide pointer and scroll effects, set up once:
//  - magnetic buttons: .btn leans slightly toward the pointer (mouse only)
//  - parallax: elements with data-parallax="0.15" drift with the scroll
// Both are off for visitors who ask their device to reduce motion.
export default function Motion() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    if (reduce.matches) return

    // magnetic buttons
    let active = null
    const move = (e) => {
      if (!fine.matches) return
      const btn = e.target.closest?.('.btn')
      if (active && active !== btn) { active.style.translate = ''; active = null }
      if (!btn) return
      const r = btn.getBoundingClientRect()
      const x = (e.clientX - r.left - r.width / 2) / (r.width / 2)
      const y = (e.clientY - r.top - r.height / 2) / (r.height / 2)
      btn.style.translate = `${(x * 6).toFixed(1)}px ${(y * 4).toFixed(1)}px`
      active = btn
    }
    const leave = () => { if (active) { active.style.translate = ''; active = null } }
    document.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)

    // parallax
    let ticking = false
    const update = () => {
      ticking = false
      const vh = window.innerHeight
      document.querySelectorAll('[data-parallax]').forEach(el => {
        const r = el.getBoundingClientRect()
        if (r.bottom < -200 || r.top > vh + 200) return
        const speed = parseFloat(el.dataset.parallax) || 0
        el.style.translate = `0 ${(-(r.top + r.height / 2 - vh / 2) * speed).toFixed(1)}px`
      })
    }
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update) } }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    update()

    return () => {
      document.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])
  return null
}
