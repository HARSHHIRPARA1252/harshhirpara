import { useEffect, useState } from 'react'
import { Cpu, ShieldCheck, Sparkles, Volume2 } from 'lucide-react'
import { audioEngine } from '../audio/audioEngine'

const BOOT_LOGS = [
  'INITIALIZING AETHER-09 HOLOGRAPHIC KERNEL v4.2...',
  'MOUNTING WEBGL2 SHADER PIPELINE + RAYCAST MATRIX [OK]',
  'SYNCING 14 NEURAL CONSTELLATION NODES & SYNAPTIC EDGES [OK]',
  'CALIBRATING TELEMETRY BUS & PROCEDURAL AUDIO SYNTH [READY]',
]

export default function BootSequence({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [logIndex, setLogIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = Math.min(100, prev + 8)
        setLogIndex(Math.min(BOOT_LOGS.length - 1, Math.floor((next / 100) * BOOT_LOGS.length)))
        if (next >= 100) {
          clearInterval(timer)
          setTimeout(() => onComplete(false), 260)
        }
        return next
      })
    }, 55)

    return () => clearInterval(timer)
  }, [onComplete])

  const handleEnterWithAudio = () => {
    audioEngine.startAmbient()
    audioEngine.playBootChime()
    onComplete(true)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#030712]/95 backdrop-blur-xl px-4">
      <div className="hud-grid-bg absolute inset-0 opacity-45" />
      <div className="hud-scanlines absolute inset-0 pointer-events-none" />

      <div className="relative w-full max-w-xl hud-panel-bright hud-brackets p-7 md:p-9 rounded-sm">
        <div className="flex items-center justify-between border-b border-cyan-400/20 pb-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-sm border border-cyan-400/40 bg-cyan-400/10 flex items-center justify-center">
              <Cpu className="w-5 h-5 text-[var(--hud-primary)] animate-pulse" />
            </div>
            <div>
              <p className="font-mono-tech text-[11px] tracking-[0.26em] text-[var(--hud-primary)]">
                NEURAL UPLINK // BIOS
              </p>
              <h2 className="font-display text-lg font-bold tracking-wider text-white">
                HIRPARA HARSH // AI-01
              </h2>
            </div>
          </div>
          <span className="font-mono-tech text-xs text-slate-400">
            {progress}%
          </span>
        </div>

        {/* Animated Progress Bar */}
        <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden mb-5 border border-white/10">
          <div
            className="h-full bg-gradient-to-r from-[var(--hud-secondary)] via-[var(--hud-primary)] to-white transition-all duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Boot Logs */}
        <div className="space-y-2 font-mono-tech text-xs mb-7 min-h-[96px]">
          {BOOT_LOGS.slice(0, logIndex + 1).map((line, i) => (
            <div key={line} className="flex items-center gap-2 text-slate-300">
              <ShieldCheck className="w-3.5 h-3.5 text-[var(--hud-primary)] shrink-0" />
              <span className={i === logIndex ? 'text-white' : 'text-slate-400'}>
                {line}
              </span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
          <button
            type="button"
            onClick={handleEnterWithAudio}
            className="flex items-center gap-2 px-4 py-2.5 text-xs font-mono-tech tracking-widest uppercase bg-[var(--hud-primary)]/15 hover:bg-[var(--hud-primary)]/25 text-[var(--hud-primary)] border border-[var(--hud-primary)]/50 rounded-sm transition cursor-pointer"
          >
            <Volume2 className="w-4 h-4" />
            ENTER WITH SYNTH AUDIO
          </button>

          <button
            type="button"
            onClick={() => onComplete(false)}
            className="flex items-center gap-2 px-4 py-2.5 text-xs font-mono-tech tracking-widest uppercase text-slate-300 hover:text-white border border-white/15 hover:border-white/35 rounded-sm transition cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            SKIP INTRO
          </button>
        </div>
      </div>
    </div>
  )
}
