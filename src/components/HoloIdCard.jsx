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
      rx: (0.5 - py) * 16,
      ry: (px - 0.5) * 18,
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
      <div className="relative overflow-hidden hud-panel-bright hud-chamfer hud-brackets p-6 border border-[var(--hud-primary)]/55 hud-border-glow">
        {/* Animated Holographic Laser Scan Beam */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[var(--hud-primary)] to-transparent shadow-[0_0_14px_var(--hud-primary)] animate-laser-scan z-20"
        />

        {/* Mouse-Tracked Holographic Foil Sheen */}
        <div
          className="pointer-events-none absolute inset-0 opacity-45 transition-opacity"
          style={{
            background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(var(--hud-rgb), 0.38), rgba(var(--hud-sec-rgb), 0.14) 35%, transparent 65%)`,
          }}
        />

        <div className="relative z-10 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.22em] text-[var(--hud-primary)]">
              <Cpu className="w-4 h-4" />
              HOLOGRAPHIC CREDENTIAL PASS
            </div>
            <span className="font-mono-tech text-[10px] px-2 py-0.5 rounded-sm bg-emerald-500/15 text-emerald-300 border border-emerald-400/35 flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" /> CLEARANCE LVL-5
            </span>
          </div>

          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              {/* Geometric Hex Biometric Emblem */}
              <div className="relative w-14 h-14 flex items-center justify-center shrink-0">
                <svg viewBox="0 0 64 64" className="w-full h-full">
                  <polygon
                    points="32,3 58,18 58,46 32,61 6,46 6,18"
                    fill="rgba(34,211,238,0.12)"
                    stroke="var(--hud-primary)"
                    strokeWidth="2.2"
                  />
                  <polygon
                    points="32,10 51,21 51,43 32,54 13,43 13,21"
                    fill="none"
                    stroke="var(--hud-secondary)"
                    strokeWidth="1"
                    strokeDasharray="4 3"
                  />
                </svg>
                <span className="absolute font-display text-lg font-black text-white hud-text-glow">
                  HH
                </span>
              </div>

              <div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-white tracking-wider">
                  {PROFILE.name}
                </h3>
                <p className="font-mono-tech text-[11px] text-[var(--hud-primary)]">
                  {PROFILE.role}
                </p>
                <p className="font-mono-tech text-[10px] text-slate-400 flex items-center gap-1 mt-1">
                  <MapPin className="w-3 h-3 text-[var(--hud-primary)]" />
                  Bengaluru • Origin: Gujarat
                </p>
              </div>
            </div>

            {/* Mini Matrix Verification Grid */}
            <div className="hidden sm:grid grid-cols-4 gap-0.5 p-1.5 border border-white/10 bg-black/50 shrink-0" aria-hidden="true">
              {[1, 0, 1, 1, 1, 1, 0, 1, 0, 1, 1, 0, 1, 0, 1, 1].map((bit, i) => (
                <span
                  key={i}
                  className={`w-1.5 h-1.5 ${
                    bit ? 'bg-[var(--hud-primary)]' : 'bg-white/10'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 font-mono-tech text-[10px]">
            <div className="p-2.5 bg-black/55 border border-white/10 hud-chamfer-sm">
              <div className="text-slate-400">POSTGRADUATE</div>
              <div className="text-white font-semibold mt-0.5">MCA Y1 • Alliance Univ.</div>
            </div>
            <div className="p-2.5 bg-black/55 border border-white/10 hud-chamfer-sm">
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
              className="flex-1 flex items-center justify-center gap-1.5 py-2.5 hud-btn-cut font-mono-tech text-[11px] font-bold bg-[var(--hud-primary)] text-slate-950 hover:brightness-110 transition cursor-pointer"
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
              className="flex items-center justify-center gap-1.5 px-4 py-2.5 hud-btn-cut font-mono-tech text-[11px] border border-[var(--hud-primary)]/45 bg-black/50 text-[var(--hud-primary)] hover:bg-[var(--hud-primary)]/15 transition cursor-pointer"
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
