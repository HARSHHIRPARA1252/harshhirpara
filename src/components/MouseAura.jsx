import { useEffect, useRef } from 'react'

export default function MouseAura() {
  const auraRef = useRef(null)

  useEffect(() => {
    const el = auraRef.current
    if (!el) return

    let rafId = 0
    let targetX = window.innerWidth / 2
    let targetY = window.innerHeight / 2
    let curX = targetX
    let curY = targetY

    const onMove = (e) => {
      targetX = e.clientX
      targetY = e.clientY
    }

    const tick = () => {
      curX += (targetX - curX) * 0.14
      curY += (targetY - curY) * 0.14
      el.style.transform = `translate3d(${curX - 180}px, ${curY - 180}px, 0)`
      rafId = requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return (
    <div
      ref={auraRef}
      aria-hidden="true"
      className="fixed top-0 left-0 w-[360px] h-[360px] rounded-full pointer-events-none z-10 hidden lg:block print:hidden opacity-40"
      style={{
        background:
          'radial-gradient(circle, rgba(var(--hud-rgb), 0.16) 0%, rgba(var(--hud-sec-rgb), 0.06) 40%, transparent 72%)',
      }}
    />
  )
}
