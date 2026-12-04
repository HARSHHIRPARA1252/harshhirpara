import { ArrowUpRight, Cpu, Layers, X } from 'lucide-react'
import { CONSTELLATION_NODES } from '../data/portfolioData'
import { audioEngine } from '../audio/audioEngine'

export default function NodeInspectorModal({ nodeId, onClose, onInspectProject }) {
  if (!nodeId) return null
  const node = CONSTELLATION_NODES.find((n) => n.id === nodeId)
  if (!node) return null

  return (
    <div className="fixed bottom-4 sm:bottom-14 left-4 right-4 sm:left-auto sm:right-6 z-40 sm:w-96 sm:max-w-sm hud-panel-bright hud-brackets rounded-sm p-5">
      <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-3 mb-3.5">
        <div>
          <div className="font-mono-tech text-[10px] tracking-[0.22em] text-[var(--hud-primary)] flex items-center gap-1.5">
            <Cpu className="w-3 h-3" />
            NODE LOCK // {node.cluster}
          </div>
          <h3 className="font-display text-lg font-bold text-white tracking-wider mt-0.5">
            {node.label}
          </h3>
        </div>
        <button
          type="button"
          onClick={() => {
            audioEngine.playClick()
            onClose()
          }}
          className="p-1 rounded-sm text-slate-400 hover:text-white hover:bg-white/10 transition cursor-pointer"
          aria-label="Close node inspector"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Mastery Telemetry Bar */}
      <div className="mb-3.5">
        <div className="flex items-center justify-between font-mono-tech text-[11px] mb-1.5">
          <span className="text-slate-400">SIGNAL CALIBRATION</span>
          <span className="text-[var(--hud-primary)] font-semibold">{node.level}% • {node.metric}</span>
        </div>
        <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-white/10">
          <div
            className="h-full bg-gradient-to-r from-[var(--hud-secondary)] to-[var(--hud-primary)] transition-all duration-500"
            style={{ width: `${node.level}%` }}
          />
        </div>
      </div>

      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
        {node.summary}
      </p>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {node.stack.map((tech) => (
          <span
            key={tech}
            className="font-mono-tech text-[10px] px-2 py-0.5 rounded-sm bg-[var(--hud-primary)]/10 text-[var(--hud-primary)] border border-[var(--hud-primary)]/25"
          >
            {tech}
          </span>
        ))}
      </div>

      {node.linkedProject && (
        <button
          type="button"
          onClick={() => {
            audioEngine.playLock()
            onInspectProject(node.linkedProject)
          }}
          className="w-full flex items-center justify-between px-3.5 py-2 rounded-sm font-mono-tech text-xs tracking-wider bg-[var(--hud-primary)]/18 hover:bg-[var(--hud-primary)]/28 text-white border border-[var(--hud-primary)]/45 transition cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <Layers className="w-3.5 h-3.5 text-[var(--hud-primary)]" />
            INSPECT PROJECT: {node.linkedProject}
          </span>
          <ArrowUpRight className="w-4 h-4 text-[var(--hud-primary)]" />
        </button>
      )}
    </div>
  )
}
