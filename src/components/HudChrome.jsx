import { useEffect, useState } from 'react'
import {
  Activity,
  Command,
  Cpu,
  Radio,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react'
import { HUD_THEMES, PROFILE } from '../data/portfolioData'
import { audioEngine } from '../audio/audioEngine'

const NAV_ITEMS = [
  { id: 'core', code: '01', label: 'CORE' },
  { id: 'constellation', code: '02', label: 'NEURAL GRAPH' },
  { id: 'deployments', code: '03', label: 'PROJECTS' },
  { id: 'architecture', code: '04', label: 'SYSTEMS' },
  { id: 'uplink', code: '05', label: 'UPLINK' },
]

export default function HudChrome({
  activeSection,
  onNavigate,
  themeId,
  onChangeTheme,
  ambientOn,
  onToggleAmbient,
  onTriggerPulse,
  onOpenCommand,
  telemetry,
  reticle,
}) {
  const [clock, setClock] = useState('')
  const [scrollPct, setScrollPct] = useState(0)

  useEffect(() => {
    const updateClock = () => {
      const now = new Date()
      setClock(
        now.toLocaleTimeString('en-GB', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        })
      )
    }
    updateClock()
    const id = setInterval(updateClock, 1000)

    const onScroll = () => {
      const doc = document.documentElement
      const max = doc.scrollHeight - window.innerHeight
      setScrollPct(max > 0 ? Math.min(100, Math.round((window.scrollY / max) * 100)) : 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    return () => {
      clearInterval(id)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <>
      {/* Top Edge Scroll Progress Hairline */}
      <div className="fixed top-0 left-0 right-0 h-[2px] z-40 bg-white/5 pointer-events-none print:hidden">
        <div
          className="h-full bg-gradient-to-r from-[var(--hud-secondary)] via-[var(--hud-primary)] to-white transition-all duration-150"
          style={{ width: `${scrollPct}%` }}
        />
      </div>

      {/* Subtle fixed scanline + corner reticle layer */}
      <div className="fixed inset-0 z-10 pointer-events-none hud-scanlines opacity-65 print:hidden" />

      {/* Right-Edge Vertical Sector Rail (Desktop) */}
      <aside
        aria-label="Section progress rail"
        className="fixed right-4 top-1/2 -translate-y-1/2 z-30 hidden xl:flex flex-col items-end gap-3 pointer-events-auto print:hidden"
      >
        {NAV_ITEMS.map((item) => {
          const active = activeSection === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                audioEngine.playClick()
                onNavigate(item.id)
              }}
              className="group flex items-center gap-2 cursor-pointer"
              title={`${item.code} ${item.label}`}
            >
              <span
                className={`font-mono-tech text-[9px] tracking-widest transition-all ${
                  active
                    ? 'text-[var(--hud-primary)] opacity-100'
                    : 'text-slate-400 opacity-0 group-hover:opacity-100'
                }`}
              >
                {item.code} {item.label}
              </span>
              <span
                className={`block rounded-full transition-all ${
                  active
                    ? 'w-2.5 h-6 bg-[var(--hud-primary)] shadow-[0_0_12px_var(--hud-primary)]'
                    : 'w-2 h-2 bg-white/25 group-hover:bg-[var(--hud-primary)]/70'
                }`}
              />
            </button>
          )
        })}
      </aside>

      {/* 3D-to-2D Projected Targeting Reticle on hovered/locked 3D Node */}
      {reticle && reticle.visible && (!reticle.isSelected || activeSection === 'constellation') && (
        <div
          className="fixed z-25 pointer-events-none transition-transform duration-75"
          style={{
            left: `${reticle.x}px`,
            top: `${reticle.y}px`,
            transform: 'translate(-50%, -50%)',
          }}
        >
          <div className="relative flex items-center justify-center">
            <div className="w-14 h-14 rounded-full border border-dashed border-[var(--hud-primary)] animate-spin" style={{ animationDuration: '7s' }} />
            <div className="absolute w-9 h-9 rounded-full border border-white/60 animate-pulse-ring" />
            <div className="absolute left-10 -top-6 whitespace-nowrap hud-panel px-2.5 py-1 rounded-sm border border-[var(--hud-primary)]/50">
              <div className="flex items-center gap-1.5 font-mono-tech text-[10px] tracking-wider text-white">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--hud-primary)] animate-ping" />
                <span>{reticle.label}</span>
              </div>
              <div className="font-mono-tech text-[9px] text-[var(--hud-primary)]">
                {reticle.metric} • CLICK TO INSPECT
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Top Command HUD Header */}
      <header className="fixed top-0 left-0 right-0 z-30 px-3 sm:px-6 pt-3 pointer-events-none print:hidden">
        <div className="max-w-7xl mx-auto hud-panel hud-brackets rounded-sm px-3 sm:px-5 py-2.5 flex items-center justify-between gap-3 pointer-events-auto">
          {/* Brand Callsign */}
          <button
            type="button"
            onClick={() => {
              audioEngine.playClick()
              onNavigate('core')
            }}
            className="flex items-center gap-2.5 text-left group cursor-pointer"
          >
            <div className="w-8 h-8 rounded-sm border border-[var(--hud-primary)]/50 bg-[var(--hud-primary)]/10 flex items-center justify-center group-hover:border-[var(--hud-primary)] transition">
              <Cpu className="w-4 h-4 text-[var(--hud-primary)]" />
            </div>
            <div className="leading-tight">
              <div className="font-display text-xs sm:text-sm font-bold tracking-widest text-white flex items-center gap-1.5">
                {PROFILE.callsign}
                <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              </div>
              <div className="font-mono-tech text-[10px] tracking-widest text-slate-400 hidden sm:block">
                NEURAL SYSTEMS HUD
              </div>
            </div>
          </button>

          {/* Navigation Rail */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const active = activeSection === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => audioEngine.playHover()}
                  onClick={() => {
                    audioEngine.playClick()
                    onNavigate(item.id)
                  }}
                  className={`px-3 py-1.5 rounded-sm font-mono-tech text-[11px] tracking-widest transition cursor-pointer flex items-center gap-1.5 ${
                    active
                      ? 'bg-[var(--hud-primary)]/18 text-[var(--hud-primary)] border border-[var(--hud-primary)]/45 hud-border-glow'
                      : 'text-slate-400 hover:text-white border border-transparent hover:border-white/10'
                  }`}
                >
                  <span className="opacity-60">{item.code}</span>
                  <span>{item.label}</span>
                </button>
              )
            })}
          </nav>

          {/* Action Controls */}
          <div className="flex items-center gap-2">
            {/* Theme Matrix Selector */}
            <div className="hidden md:flex items-center gap-1.5 px-2 py-1 rounded-sm bg-black/40 border border-white/10">
              {Object.values(HUD_THEMES).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  title={`Theme: ${t.label}`}
                  onClick={() => {
                    audioEngine.playClick()
                    onChangeTheme(t.id)
                  }}
                  className={`w-3.5 h-3.5 rounded-full transition cursor-pointer ${
                    themeId === t.id
                      ? 'ring-2 ring-white scale-110'
                      : 'opacity-55 hover:opacity-100'
                  }`}
                  style={{ backgroundColor: t.primary }}
                />
              ))}
            </div>

            {/* Quantum Pulse Trigger */}
            <button
              type="button"
              onClick={() => {
                audioEngine.playPulse()
                onTriggerPulse()
              }}
              title="Trigger Quantum Pulse Wave (Space)"
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-sm font-mono-tech text-[11px] tracking-wider border border-[var(--hud-primary)]/35 bg-[var(--hud-primary)]/10 text-[var(--hud-primary)] hover:bg-[var(--hud-primary)]/20 transition cursor-pointer"
            >
              <Zap className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">PULSE</span>
            </button>

            {/* Ambient Synth Toggle */}
            <button
              type="button"
              onClick={onToggleAmbient}
              title={ambientOn ? 'Mute Ambient Synth' : 'Enable Ambient Sci-Fi Synth'}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-sm font-mono-tech text-[11px] tracking-wider border transition cursor-pointer ${
                ambientOn
                  ? 'border-emerald-400/50 bg-emerald-400/15 text-emerald-300'
                  : 'border-white/15 bg-black/40 text-slate-300 hover:border-white/30'
              }`}
            >
              {ambientOn ? (
                <>
                  <Volume2 className="w-3.5 h-3.5 animate-pulse" />
                  <span className="hidden sm:inline">SYNTH ON</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">SYNTH</span>
                </>
              )}
            </button>

            {/* Command Palette Trigger */}
            <button
              type="button"
              onClick={() => {
                audioEngine.playClick()
                onOpenCommand()
              }}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-sm font-mono-tech text-[11px] tracking-wider border border-white/20 bg-white/5 hover:bg-white/10 text-white transition cursor-pointer"
            >
              <Command className="w-3.5 h-3.5 text-[var(--hud-primary)]" />
              <span className="hidden sm:inline">CMD</span>
              <kbd className="hidden md:inline text-[10px] px-1 rounded bg-black/50 text-slate-400 border border-white/10">
                ⌘K
              </kbd>
            </button>
          </div>
        </div>

        {/* Compact Tablet & Mobile Navigation Strip */}
        <nav className="lg:hidden max-w-7xl mx-auto mt-1.5 hud-panel rounded-sm px-2 py-1 flex items-center justify-between gap-1 overflow-x-auto pointer-events-auto">
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  audioEngine.playClick()
                  onNavigate(item.id)
                }}
                className={`px-2 py-1 rounded-sm font-mono-tech text-[10px] tracking-wider whitespace-nowrap transition cursor-pointer ${
                  active
                    ? 'bg-[var(--hud-primary)]/20 text-[var(--hud-primary)] border border-[var(--hud-primary)]/45'
                    : 'text-slate-400 hover:text-white border border-transparent'
                }`}
              >
                {item.code} {item.label}
              </button>
            )
          })}
        </nav>
      </header>

      {/* Bottom Live Telemetry Bar */}
      <footer className="fixed bottom-0 left-0 right-0 z-30 px-3 sm:px-6 pb-2.5 pointer-events-none hidden sm:block print:hidden">
        <div className="max-w-7xl mx-auto hud-panel rounded-sm px-4 py-1.5 flex items-center justify-between text-[10px] font-mono-tech tracking-widest text-slate-400 pointer-events-auto">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-[var(--hud-primary)]">
              <Activity className="w-3 h-3" />
              WEBGL2 {telemetry.fps} FPS
            </span>
            <span>
              VEC [{telemetry.wx}, {telemetry.wy}, {telemetry.wz}]
            </span>
            <span className="hidden md:inline text-slate-500">
              DRAG SPACE TO ORBIT • CLICK NODES TO INSPECT
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <Radio className="w-3 h-3 animate-pulse" />
              UPLINK NOMINAL
            </span>
            <span className="text-slate-300">LOCAL {clock}</span>
          </div>
        </div>
      </footer>
    </>
  )
}
