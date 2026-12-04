import { useEffect, useState } from 'react'
import {
  Activity,
  ChevronLeft,
  ChevronRight,
  Command,
  Cpu,
  Radio,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react'
import { HUD_THEMES, PROFILE } from '../data/portfolioData'
import { audioEngine } from '../audio/audioEngine'

export const STAGES = [
  { id: 'showcase', code: '01', label: 'SHOWCASE' },
  { id: 'lab', code: '02', label: 'LIVE LAB' },
  { id: 'universe', code: '03', label: '3D UNIVERSE' },
  { id: 'archive', code: '04', label: 'PROJECTS & LOG' },
  { id: 'connect', code: '05', label: 'CONNECT' },
]

export default function HudChrome({
  activeStage,
  onSelectStage,
  themeId,
  onChangeTheme,
  ambientOn,
  onToggleAmbient,
  onTriggerPulse,
  onOpenCommand,
  telemetry,
  reticle,
  floatingLabels = [],
  onSelectFloatingNode,
}) {
  const [clock, setClock] = useState('')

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
    return () => clearInterval(id)
  }, [])

  const stageIdx = STAGES.findIndex((s) => s.id === activeStage)
  const prevStage = STAGES[(stageIdx - 1 + STAGES.length) % STAGES.length]
  const nextStage = STAGES[(stageIdx + 1) % STAGES.length]

  return (
    <>
      <div className="fixed inset-0 z-10 pointer-events-none hud-scanlines opacity-65 print:hidden" />

      {/* Always-visible floating 3D project labels in 3D UNIVERSE stage */}
      {activeStage === 'universe' &&
        floatingLabels.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              audioEngine.playLock()
              onSelectFloatingNode?.(item.id)
            }}
            className={`fixed z-20 -translate-x-1/2 -translate-y-full px-2 py-1 rounded-sm font-mono-tech text-[10px] tracking-wider border transition cursor-pointer print:hidden ${
              item.isSelected
                ? 'bg-[var(--hud-primary)] text-slate-950 font-bold border-white hud-border-glow'
                : 'hud-panel text-white border-[var(--hud-primary)]/45 hover:border-white'
            }`}
            style={{
              left: `${item.x}px`,
              top: `${item.y - 18}px`,
            }}
          >
            {item.label}
          </button>
        ))}

      {/* 3D-to-2D Projected Targeting Reticle on hovered 3D Node */}
      {reticle && reticle.visible && (
        <div
          className="fixed z-25 pointer-events-none transition-transform duration-75 print:hidden"
          style={{
            left: `${reticle.x}px`,
            top: `${reticle.y}px`,
            transform: 'translate(-50%, -50%)',
          }}
        >
          <div className="relative flex items-center justify-center">
            <div
              className="w-14 h-14 rounded-full border border-dashed border-[var(--hud-primary)] animate-spin"
              style={{ animationDuration: '7s' }}
            />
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
          <button
            type="button"
            onClick={() => {
              audioEngine.playClick()
              onSelectStage('showcase')
            }}
            className="flex items-center gap-2.5 text-left group cursor-pointer shrink-0"
          >
            <div className="w-8 h-8 rounded-sm border border-[var(--hud-primary)]/50 bg-[var(--hud-primary)]/10 flex items-center justify-center group-hover:border-[var(--hud-primary)] transition shrink-0">
              <Cpu className="w-4 h-4 text-[var(--hud-primary)]" />
            </div>
            <div className="leading-tight">
              <div className="font-display text-xs sm:text-sm font-bold tracking-widest text-white flex items-center gap-1.5 whitespace-nowrap">
                {PROFILE.callsign}
                <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              </div>
              <div className="font-mono-tech text-[10px] tracking-widest text-slate-400 hidden xl:block whitespace-nowrap">
                SPATIAL AI SHOWCASE
              </div>
            </div>
          </button>

          {/* Desktop Stage Switcher */}
          <nav className="hidden lg:flex items-center gap-1 shrink-0">
            {STAGES.map((item) => {
              const active = activeStage === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => audioEngine.playHover()}
                  onClick={() => {
                    audioEngine.playClick()
                    onSelectStage(item.id)
                  }}
                  className={`px-2.5 py-1.5 rounded-sm font-mono-tech text-[11px] tracking-wider whitespace-nowrap transition cursor-pointer flex items-center gap-1.5 ${
                    active
                      ? 'bg-[var(--hud-primary)]/20 text-[var(--hud-primary)] border border-[var(--hud-primary)]/50 hud-border-glow'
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
                    themeId === t.id ? 'ring-2 ring-white scale-110' : 'opacity-55 hover:opacity-100'
                  }`}
                  style={{ backgroundColor: t.primary }}
                />
              ))}
            </div>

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

        {/* Tablet & Mobile Stage Rail */}
        <nav className="lg:hidden max-w-7xl mx-auto mt-1.5 hud-panel rounded-sm px-2 py-1 flex items-center justify-between gap-1 overflow-x-auto pointer-events-auto">
          {STAGES.map((item) => {
            const active = activeStage === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  audioEngine.playClick()
                  onSelectStage(item.id)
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

      {/* Bottom Spatial Dock + Live Telemetry */}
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
          </div>

          {/* Spatial Stage Prev / Next Stepper */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                audioEngine.playClick()
                onSelectStage(prevStage.id)
              }}
              className="flex items-center gap-1 px-2 py-0.5 rounded-sm bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 cursor-pointer"
            >
              <ChevronLeft className="w-3 h-3" />
              {prevStage.label}
            </button>
            <span className="text-[var(--hud-primary)]">
              STAGE {stageIdx + 1}/{STAGES.length}
            </span>
            <button
              type="button"
              onClick={() => {
                audioEngine.playClick()
                onSelectStage(nextStage.id)
              }}
              className="flex items-center gap-1 px-2 py-0.5 rounded-sm bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 cursor-pointer"
            >
              {nextStage.label}
              <ChevronRight className="w-3 h-3" />
            </button>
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
