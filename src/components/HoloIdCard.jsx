import { useState } from 'react'
import { Camera, Cpu, FileText, MapPin, Play, ShieldCheck } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'
import { audioEngine } from '../audio/audioEngine'

export default function HoloIdCard({ onOpenResume, onLaunchLab }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 })
  const [photoMode, setPhotoMode] = useState('portrait') // portrait | full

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
  const activeSrc = photoMode === 'portrait' ? PROFILE.portraitUrl : PROFILE.fullPhotoUrl

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={resetTilt}
      className="relative w-full max-w-md mx-auto transition-transform duration-200 ease-out"
      style={{
        transform: `perspective(950px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      }}
    >
      <div className="relative overflow-hidden hud-panel-bright hud-chamfer hud-brackets p-5 border border-[var(--hud-primary)]/55 hud-border-glow">
        {/* Animated Holographic Laser Scan Beam */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[var(--hud-primary)] to-transparent shadow-[0_0_14px_var(--hud-primary)] animate-laser-scan z-20"
        />

        {/* Mouse-Tracked Holographic Foil Sheen */}
        <div
          className="pointer-events-none absolute inset-0 opacity-40 transition-opacity"
          style={{
            background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(var(--hud-rgb), 0.35), rgba(var(--hud-sec-rgb), 0.12) 35%, transparent 65%)`,
          }}
        />

        <div className="relative z-10 space-y-3.5">
          {/* Top Header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <div className="flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.2em] text-[var(--hud-primary)]">
              <Cpu className="w-3.5 h-3.5" />
              BIOMETRIC ID // AI-01
            </div>
            <span className="font-mono-tech text-[10px] px-2 py-0.5 rounded-sm bg-emerald-500/15 text-emerald-300 border border-emerald-400/35 flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" /> VERIFIED
            </span>
          </div>

          {/* Portrait Showcase Frame + Photo Mode Toggle */}
          <div className="relative overflow-hidden hud-chamfer-sm border border-[var(--hud-primary)]/45 bg-black/60">
            <img
              src={activeSrc}
              alt={`${PROFILE.name} — ${photoMode === 'portrait' ? 'Portrait' : 'Full View'}`}
              className={`w-full h-56 sm:h-60 object-cover transition-all duration-300 ${
                photoMode === 'portrait' ? 'object-[50%_14%]' : 'object-[50%_10%]'
              }`}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#02050d] via-transparent to-transparent opacity-85" />

            {/* Switcher Pill for Both Uploaded Photos */}
            <div className="absolute top-2.5 right-2.5 flex items-center gap-1 p-1 rounded-sm bg-black/75 backdrop-blur-md border border-white/15">
              <button
                type="button"
                onClick={() => {
                  audioEngine.playClick()
                  setPhotoMode('portrait')
                }}
                className={`px-2 py-0.5 rounded-sm font-mono-tech text-[9px] tracking-wider flex items-center gap-1 cursor-pointer transition ${
                  photoMode === 'portrait'
                    ? 'bg-[var(--hud-primary)] text-slate-950 font-bold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Camera className="w-2.5 h-2.5" />
                01
              </button>
              <button
                type="button"
                onClick={() => {
                  audioEngine.playClick()
                  setPhotoMode('full')
                }}
                className={`px-2 py-0.5 rounded-sm font-mono-tech text-[9px] tracking-wider cursor-pointer transition ${
                  photoMode === 'full'
                    ? 'bg-[var(--hud-primary)] text-slate-950 font-bold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                02 FULL
              </button>
            </div>

            {/* Overlaid Nameplate */}
            <div className="absolute bottom-2.5 left-3 right-3 flex items-end justify-between gap-2">
              <div>
                <h3 className="font-display text-lg font-bold text-white tracking-wider leading-tight">
                  {PROFILE.name}
                </h3>
                <p className="font-mono-tech text-[10px] text-[var(--hud-primary)] tracking-wider">
                  {PROFILE.role}
                </p>
              </div>
              <span className="font-mono-tech text-[9px] text-slate-300 flex items-center gap-1 bg-black/70 px-2 py-0.5 rounded-sm border border-white/10">
                <MapPin className="w-2.5 h-2.5 text-[var(--hud-primary)]" />
                BLR // GUJ
              </span>
            </div>
          </div>

          {/* Bio Matrix Grid */}
          <div className="grid grid-cols-2 gap-1.5 font-mono-tech text-[10px]">
            {PROFILE.bioMatrix.map((item) => (
              <div key={item.key} className="p-2 bg-black/55 border border-white/10 hud-chamfer-sm">
                <div className="text-[9px] text-slate-400 tracking-wider">{item.key}</div>
                <div className="text-white font-semibold mt-0.5 truncate" title={item.val}>
                  {item.val}
                </div>
              </div>
            ))}
          </div>

          {/* Card Action Buttons */}
          <div className="flex gap-2 pt-0.5">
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
