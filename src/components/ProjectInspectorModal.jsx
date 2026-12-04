import { useEffect, useState } from 'react'
import {
  Activity,
  ArrowRight,
  ExternalLink,
  Play,
  Terminal,
  X,
} from 'lucide-react'
import { PROJECTS } from '../data/portfolioData'
import { audioEngine } from '../audio/audioEngine'

export default function ProjectInspectorModal({ projectId, onClose }) {
  const project = PROJECTS.find((p) => p.id === projectId)
  const [activeStage, setActiveStage] = useState(0)
  const [visibleLines, setVisibleLines] = useState(0)

  useEffect(() => {
    if (!project) return
    setActiveStage(0)
    setVisibleLines(1)

    const stageTimer = setInterval(() => {
      setActiveStage((prev) => (prev + 1) % project.pipeline.length)
    }, 1800)

    const logTimer = setInterval(() => {
      setVisibleLines((prev) =>
        prev < project.liveConsole.length ? prev + 1 : prev
      )
    }, 340)

    return () => {
      clearInterval(stageTimer)
      clearInterval(logTimer)
    }
  }, [project])

  if (!project) return null

  const rerunTrace = () => {
    audioEngine.playLock()
    setVisibleLines(1)
    setActiveStage(0)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-3 sm:p-6 overflow-y-auto">
      <div className="relative w-full max-w-4xl hud-panel-bright hud-brackets rounded-sm p-5 sm:p-8 my-auto max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4 mb-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono-tech text-[11px] tracking-[0.22em] text-[var(--hud-primary)] mb-1">
              <span>{project.code}</span>
              <span className="text-slate-600">•</span>
              <span className="px-2 py-0.5 rounded-sm bg-emerald-500/15 text-emerald-300 border border-emerald-400/30 text-[10px]">
                {project.status}
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-wider">
              {project.title}
            </h2>
            <p className="text-sm text-slate-300 mt-1">{project.subtitle}</p>
          </div>
          <button
            type="button"
            aria-label="Close deployment schematic modal"
            onClick={() => {
              audioEngine.playClick()
              onClose()
            }}
            className="p-2 rounded-sm border border-white/10 text-slate-400 hover:text-white hover:border-white/30 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Impact Metrics Row */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {project.metrics.map((m) => (
            <div
              key={m.label}
              className="hud-panel rounded-sm p-3 sm:p-4 border border-[var(--hud-primary)]/25"
            >
              <div className="font-mono-tech text-[10px] tracking-widest text-slate-400">
                {m.label}
              </div>
              <div className="font-display text-lg sm:text-2xl font-bold text-[var(--hud-primary)] mt-1">
                {m.value}
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6">
          {project.summary}
        </p>

        {/* Interactive 4-Stage Architecture Pipeline */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <span className="font-mono-tech text-xs tracking-[0.2em] text-slate-300 flex items-center gap-2">
              <Activity className="w-4 h-4 text-[var(--hud-primary)]" />
              INTERACTIVE EXECUTION PIPELINE
            </span>
            <span className="font-mono-tech text-[10px] text-slate-500">
              STAGE {activeStage + 1} / {project.pipeline.length}
            </span>
          </div>

          {/* Animated Signal Bus */}
          <div className="w-full h-1 bg-slate-900 rounded-full overflow-hidden mb-3 border border-white/10">
            <div
              className="h-full bg-gradient-to-r from-[var(--hud-secondary)] via-[var(--hud-primary)] to-white transition-all duration-500"
              style={{ width: `${((activeStage + 1) / project.pipeline.length) * 100}%` }}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {project.pipeline.map((step, idx) => {
              const isActive = idx === activeStage
              return (
                <button
                  key={step.stage}
                  type="button"
                  onClick={() => {
                    audioEngine.playHover()
                    setActiveStage(idx)
                  }}
                  className={`text-left p-3.5 rounded-sm border transition cursor-pointer relative ${
                    isActive
                      ? 'bg-[var(--hud-primary)]/18 border-[var(--hud-primary)] hud-border-glow'
                      : 'bg-black/40 border-white/10 hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono-tech text-[11px] font-semibold mb-1.5">
                    <span className={isActive ? 'text-[var(--hud-primary)]' : 'text-slate-300'}>
                      {step.stage}
                    </span>
                    {idx < project.pipeline.length - 1 && (
                      <ArrowRight className="w-3.5 h-3.5 text-slate-500 hidden lg:block" />
                    )}
                  </div>
                  <p className="text-xs text-slate-300 leading-snug">{step.detail}</p>
                </button>
              )
            })}
          </div>
        </div>

        {/* Simulated Live Telemetry Console */}
        <div className="hud-panel rounded-sm p-4 border border-white/15 mb-6 bg-black/60">
          <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-3">
            <div className="flex items-center gap-2 font-mono-tech text-xs text-[var(--hud-primary)]">
              <Terminal className="w-4 h-4" />
              LIVE TELEMETRY TRACE
            </div>
            <button
              type="button"
              onClick={rerunTrace}
              className="flex items-center gap-1.5 font-mono-tech text-[10px] px-2.5 py-1 rounded-sm bg-[var(--hud-primary)]/15 text-[var(--hud-primary)] border border-[var(--hud-primary)]/35 hover:bg-[var(--hud-primary)]/25 transition cursor-pointer"
            >
              <Play className="w-3 h-3" />
              RE-RUN TRACE
            </button>
          </div>
          <div className="space-y-1.5 font-mono-tech text-xs min-h-[88px]">
            {project.liveConsole.slice(0, visibleLines).map((line, i) => (
              <div key={i} className="text-emerald-300/90 flex items-start gap-2">
                <span className="text-slate-500 select-none">&gt;</span>
                <span>{line}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack & Action Footer */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-white/10">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((s) => (
              <span
                key={s}
                className="font-mono-tech text-[11px] px-2.5 py-1 rounded-sm bg-white/5 text-slate-200 border border-white/10"
              >
                {s}
              </span>
            ))}
          </div>

          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => audioEngine.playClick()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-sm font-mono-tech text-xs tracking-wider bg-[var(--hud-primary)] text-slate-950 font-bold hover:brightness-110 transition"
            >
              SOURCE ARCHITECTURE
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-sm font-mono-tech text-xs tracking-wider bg-emerald-500/15 text-emerald-300 border border-emerald-400/35">
              LIVE PRODUCTION DEPLOYMENT
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
