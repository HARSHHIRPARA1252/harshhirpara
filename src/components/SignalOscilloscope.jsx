import { useEffect, useRef } from 'react'

export default function SignalOscilloscope({ active = false, height = 54, label = 'NEURAL SIGNAL BUS' }) {
  const canvasRef = useRef(null)
  const activeRef = useRef(active)

  useEffect(() => {
    activeRef.current = active
  }, [active])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let rafId = 0
    let phase = 0

    const draw = () => {
      rafId = requestAnimationFrame(draw)
      const w = canvas.clientWidth || 360
      const h = height
      if (canvas.width !== w) canvas.width = w
      if (canvas.height !== h) canvas.height = h

      ctx.clearRect(0, 0, w, h)

      const styles = getComputedStyle(document.documentElement)
      const primary = styles.getPropertyValue('--hud-primary').trim() || '#22d3ee'
      const secondary = styles.getPropertyValue('--hud-secondary').trim() || '#818cf8'

      const isHot = activeRef.current
      phase += isHot ? 0.14 : 0.045
      const ampBase = isHot ? h * 0.34 : h * 0.17

      // Center baseline
      ctx.strokeStyle = 'rgba(255,255,255,0.08)'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(0, h / 2)
      ctx.lineTo(w, h / 2)
      ctx.stroke()

      // Secondary harmonic wave
      ctx.strokeStyle = secondary
      ctx.globalAlpha = 0.55
      ctx.lineWidth = 1.4
      ctx.beginPath()
      for (let x = 0; x <= w; x += 3) {
        const env = Math.sin((x / w) * Math.PI)
        const y =
          h / 2 +
          Math.sin(x * 0.035 - phase * 1.3) * ampBase * 0.75 * env +
          Math.cos(x * 0.07 + phase) * ampBase * 0.25 * env
        if (x === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.stroke()

      // Primary glowing signal wave
      ctx.globalAlpha = 0.95
      ctx.strokeStyle = primary
      ctx.shadowColor = primary
      ctx.shadowBlur = isHot ? 12 : 6
      ctx.lineWidth = 2
      ctx.beginPath()
      for (let x = 0; x <= w; x += 2) {
        const env = Math.sin((x / w) * Math.PI)
        const y =
          h / 2 +
          Math.sin(x * 0.028 + phase) * ampBase * env +
          Math.sin(x * 0.085 - phase * 1.9) * (ampBase * (isHot ? 0.45 : 0.2)) * env
        if (x === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.stroke()
      ctx.shadowBlur = 0
      ctx.globalAlpha = 1
    }

    rafId = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(rafId)
  }, [height])

  return (
    <div className="relative rounded-sm bg-black/55 border border-white/10 px-3 py-2 overflow-hidden">
      <div className="flex items-center justify-between font-mono-tech text-[9px] tracking-widest text-slate-400 mb-1">
        <span className="flex items-center gap-1.5">
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              active ? 'bg-emerald-400 animate-ping' : 'bg-[var(--hud-primary)]'
            }`}
          />
          {label}
        </span>
        <span className="text-[var(--hud-primary)]">
          {active ? 'ACTIVE TX // 48kHz' : 'IDLE CARRIER'}
        </span>
      </div>
      <canvas ref={canvasRef} className="w-full block" style={{ height: `${height}px` }} />
    </div>
  )
}
