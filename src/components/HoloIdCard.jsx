import { useState } from 'react'
import { Cpu, FileText, MapPin, Play, ShieldCheck } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'
import { audioEngine } from '../audio/audioEngine'

export default function HoloIdCard({ onOpenResume, onLaunchLab }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 })

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    setTilt({
      rx: (0.5 - py) * 14,
      ry: (px - 0.5) * 16,
      gx: px * 100,
      gy: py * 100,
    })
  }

  const resetTilt = () => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 })

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={resetTilt}
      className="relative w-full max-w-md mx-auto transition-transform duration-200 ease-out"
      style={{
        transform: `perspective(950px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      }}
    >
      <div className="relative overflow-hidden hud-panel-bright hud-brackets rounded-sm p-6 border border-[var(--hud-primary)]/50 hud-border-glow">
        {/* Holographic Foil Sheen */}
        <div
          className="pointer-events-none absolute inset-0 opacity-35 transition-opacity"
          style={{
            background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(var(--hud-rgb), 0.35), transparent 55%)`,
          }}
        />

        <div className="relative z-10 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.22em] text-[var(--hud-primary)]">
              <Cpu className="w-4 h-4" />
              HOLOGRAPHIC CREDENTIAL PASS
            </div>
            <span className="font-mono-tech text-[10px] px-2 py-0.5 rounded-sm bg-emerald-500/15 text-emerald-300 border border-emerald-400/35 flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" /> VERIFIED
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-sm border-2 border-[var(--hud-primary)]/60 bg-[var(--hud-primary)]/15 flex items-center justify-center font-display text-2xl font-black text-white hud-text-glow shrink-0">
              HH
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-white tracking-wider">
                {PROFILE.name}
              </h3>
              <p className="font-mono-tech text-xs text-[var(--hud-primary)]">
                {PROFILE.role}
              </p>
              <p className="font-mono-tech text-[10px] text-slate-400 flex items-center gap-1 mt-1">
                <MapPin className="w-3 h-3 text-[var(--hud-primary)]" />
                Bengaluru, IN • Origin: Gujarat
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 font-mono-tech text-[10px]">
            <div className="p-2.5 rounded-sm bg-black/50 border border-white/10">
              <div className="text-slate-400">CURRENT DEGREE</div>
              <div className="text-white font-semibold mt-0.5">MCA Y1 • Alliance Univ.</div>
            </div>
            <div className="p-2.5 rounded-sm bg-black/50 border border-white/10">
              <div className="text-slate-400">UNDERGRADUATE</div>
              <div className="text-white font-semibold mt-0.5">BCA • Silver Oak Univ.</div>
            </div>
          </div>

          <div className="flex gap-2 pt-1">
            <button
              type="button"
              onClick={() => {
                audioEngine.playLock()
                onLaunchLab()
              }}
              className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-sm font-mono-tech text-[11px] font-bold bg-[var(--hud-primary)] text-slate-950 hover:brightness-110 transition cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              LAUNCH LIVE LAB
            </button>
            <button
              type="button"
              onClick={() => {
                audioEngine.playClick()
                onOpenResume()
              }}
              className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-sm font-mono-tech text-[11px] border border-[var(--hud-primary)]/45 text-[var(--hud-primary)] hover:bg-[var(--hud-primary)]/15 transition cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              CV
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
