import { useState } from 'react'
import {
  Activity,
  AlertCircle,
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  Copy,
  Cpu,
  ExternalLink,
  FileText,
  Github,
  Layers,
  Linkedin,
  Mail,
  Network,
  Orbit,
  Play,
  Send,
  Shield,
  Terminal,
} from 'lucide-react'
import {
  BENCHMARKS,
  CERTIFICATIONS,
  CLUSTER_FILTERS,
  CONSTELLATION_NODES,
  EXPERIENCE,
  HUD_THEMES,
  PROFILE,
  PROJECTS,
} from '../data/portfolioData'
import { audioEngine } from '../audio/audioEngine'
import ScrambleText from './ScrambleText'
import HoloIdCard from './HoloIdCard'
import SignalOscilloscope from './SignalOscilloscope'

export function CoreHeroSection({ onNavigate, onOpenCommand, onTriggerPulse, onOpenResume }) {
  return (
    <section
      id="showcase"
      className="min-h-screen flex items-center pt-24 lg:pt-20 pb-16 px-4 sm:px-6 relative z-20 animate-stage-enter"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Flagship Dossier Column */}
        <div className="lg:col-span-7 space-y-4">
          <div className="inline-flex items-center gap-2.5 px-3 py-1 hud-chamfer-sm hud-panel border border-[var(--hud-primary)]/45 font-mono-tech text-[11px] tracking-[0.2em] text-[var(--hud-primary)]">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>{PROFILE.availability}</span>
          </div>

          <div>
            <div className="font-mono-tech text-[11px] tracking-[0.26em] text-slate-400 mb-1">
              {PROFILE.clearance} // {PROFILE.location}
            </div>
            <h1 className="font-display text-4xl sm:text-5xl xl:text-6xl font-black tracking-tight leading-[1.02]">
              <span className="text-stroke-hud block sm:inline sm:mr-3">HIRPARA</span>
              <span className="text-white hud-text-glow">
                <ScrambleText text="HARSH" />
              </span>
            </h1>
            <p className="font-display text-xs sm:text-sm xl:text-base tracking-[0.22em] text-[var(--hud-primary)] mt-2">
              {PROFILE.role}
            </p>
          </div>

          {/* Restyled Executive Bio Data Card */}
          <div className="hud-panel hud-chamfer-sm border border-[var(--hud-primary)]/25 p-3.5 max-w-xl space-y-2.5">
            <div className="flex items-center justify-between font-mono-tech text-[10px] tracking-[0.2em] text-[var(--hud-primary)] border-b border-white/10 pb-1.5">
              <span>BIO DOSSIER // EXECUTIVE BRIEF</span>
              <span className="text-emerald-400">VERIFIED PROFILE</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              {PROFILE.tagline}
            </p>
            <div className="grid grid-cols-2 gap-2 pt-1 font-mono-tech text-[10px]">
              {PROFILE.bioMatrix.map((row) => (
                <div key={row.key} className="bg-black/45 px-2.5 py-1.5 border border-white/10 rounded-sm">
                  <div className="text-[9px] text-slate-400">{row.key}</div>
                  <div className="text-white truncate">{row.val}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Live 60fps Neural Signal Oscilloscope */}
          <div className="max-w-xl">
            <SignalOscilloscope height={42} label="AI TELEMETRY // SIGNAL OSCILLOSCOPE" />
          </div>

          {/* Primary Interactive Actions */}
          <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
            <button
              type="button"
              onMouseEnter={() => audioEngine.playHover()}
              onClick={() => {
                audioEngine.playLock()
                onNavigate('lab')
              }}
              className="flex items-center gap-2 px-5 py-2.5 hud-btn-cut font-mono-tech text-[11px] tracking-[0.15em] uppercase bg-[var(--hud-primary)] text-slate-950 font-bold hover:brightness-110 transition cursor-pointer hud-border-glow"
            >
              <Play className="w-3.5 h-3.5" />
              LAUNCH LIVE DEMO LAB
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onMouseEnter={() => audioEngine.playHover()}
              onClick={() => {
                audioEngine.playClick()
                onNavigate('universe')
              }}
              className="flex items-center gap-2 px-4 py-2.5 hud-btn-cut font-mono-tech text-[11px] tracking-[0.15em] uppercase hud-panel border border-[var(--hud-primary)]/45 text-white hover:bg-[var(--hud-primary)]/15 transition cursor-pointer"
            >
              <Orbit className="w-3.5 h-3.5 text-[var(--hud-primary)]" />
              3D UNIVERSE
            </button>

            <button
              type="button"
              onMouseEnter={() => audioEngine.playHover()}
              onClick={() => {
                audioEngine.playClick()
                onNavigate('archive')
              }}
              className="flex items-center gap-2 px-3.5 py-2.5 hud-btn-cut font-mono-tech text-[11px] tracking-[0.15em] uppercase border border-white/15 bg-black/45 text-slate-200 hover:border-white/35 transition cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5 text-[var(--hud-primary)]" />
              PROJECTS
            </button>

            <button
              type="button"
              onClick={() => {
                audioEngine.playPulse()
                onTriggerPulse()
                onOpenCommand()
              }}
              className="flex items-center gap-2 px-3.5 py-2.5 hud-btn-cut font-mono-tech text-[11px] tracking-[0.15em] uppercase border border-white/15 bg-black/45 text-slate-300 hover:text-white hover:border-white/35 transition cursor-pointer"
            >
              <Terminal className="w-3.5 h-3.5 text-[var(--hud-primary)]" />
              AI CMD
            </button>

            <button
              type="button"
              onClick={() => {
                audioEngine.playClick()
                onOpenResume()
              }}
              className="flex items-center gap-2 px-3.5 py-2.5 hud-btn-cut font-mono-tech text-[11px] tracking-[0.15em] uppercase border border-[var(--hud-primary)]/35 bg-black/45 text-[var(--hud-primary)] hover:bg-[var(--hud-primary)]/15 transition cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              CV
            </button>
          </div>

          {/* Telemetry Stat Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
            {PROFILE.heroStats.map((stat) => (
              <div
                key={stat.label}
                className="hud-panel hud-chamfer-sm hud-brackets p-3"
              >
                <div className="font-mono-tech text-[10px] tracking-widest text-slate-400">
                  {stat.label}
                </div>
                <div className="font-display text-lg sm:text-xl font-bold text-white mt-0.5">
                  {stat.value}
                </div>
                <div className="font-mono-tech text-[9px] text-[var(--hud-primary)] mt-0.5">
                  {stat.sub}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: 3D-Tilting Holographic Credential Pass */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center">
          <HoloIdCard
            onOpenResume={onOpenResume}
            onLaunchLab={() => onNavigate('lab')}
          />
        </div>
      </div>
    </section>
  )
}

export function ConstellationHudSection({
  activeCluster,
  onSelectCluster,
  selectedNodeId,
  onSelectNode,
}) {
  const filteredNodes = CONSTELLATION_NODES.filter(
    (n) => activeCluster === 'ALL' || n.cluster === activeCluster
  )

  return (
    <section
      id="constellation"
      className="min-h-screen flex flex-col justify-between pt-24 pb-16 px-4 sm:px-6 relative z-20 pointer-events-none animate-stage-enter"
    >
      <div className="max-w-7xl mx-auto w-full flex flex-col lg:flex-row lg:items-start justify-between gap-4">
        <div className="hud-panel hud-brackets rounded-sm p-5 max-w-xl pointer-events-auto">
          <div className="font-mono-tech text-[11px] tracking-[0.24em] text-[var(--hud-primary)] flex items-center gap-2 mb-1">
            <Network className="w-4 h-4" />
            03 // INTERACTIVE 3D UNIVERSE
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-wider">
            SKILL &amp; SYSTEM CONSTELLATION
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1.5">
            Filter synaptic clusters below or drag the 3D field directly. Click any orbiting node in space—or select a chip—to lock telemetry.
          </p>

          {/* Cluster Filter Bar */}
          <div className="flex flex-wrap gap-1.5 mt-4">
            {CLUSTER_FILTERS.map((f) => {
              const active = activeCluster === f.id
              return (
                <button
                  key={f.id}
                  type="button"
                  onMouseEnter={() => audioEngine.playHover()}
                  onClick={() => {
                    audioEngine.playClick()
                    onSelectCluster(f.id)
                  }}
                  className={`px-3 py-1.5 rounded-sm font-mono-tech text-[10px] tracking-widest transition cursor-pointer border ${
                    active
                      ? 'bg-[var(--hud-primary)] text-slate-950 font-bold border-[var(--hud-primary)]'
                      : 'bg-black/45 text-slate-300 border-white/15 hover:border-[var(--hud-primary)]/45'
                  }`}
                >
                  {f.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Quick Node Matrix Selector */}
        <div className="hud-panel rounded-sm p-4 max-w-md pointer-events-auto">
          <div className="font-mono-tech text-[10px] tracking-[0.22em] text-slate-400 mb-2.5 flex items-center justify-between">
            <span>ACTIVE NODES ({filteredNodes.length})</span>
            <span className="text-[var(--hud-primary)]">3D RAYCAST SYNCED</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {filteredNodes.map((node) => {
              const isSelected = selectedNodeId === node.id
              return (
                <button
                  key={node.id}
                  type="button"
                  onMouseEnter={() => audioEngine.playHover()}
                  onClick={() => {
                    audioEngine.playLock()
                    onSelectNode(node.id)
                  }}
                  className={`px-2.5 py-1 rounded-sm font-mono-tech text-[10px] tracking-wider border transition cursor-pointer ${
                    isSelected
                      ? 'bg-[var(--hud-primary)]/25 border-[var(--hud-primary)] text-white hud-border-glow'
                      : 'bg-black/50 border-white/10 text-slate-300 hover:border-[var(--hud-primary)]/50 hover:text-white'
                  }`}
                >
                  {node.label}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Bottom Spatial Guide */}
      <div className="max-w-7xl mx-auto w-full flex justify-center lg:justify-start mt-auto pt-64 lg:pt-0">
        <div className="hud-panel px-4 py-2 rounded-sm font-mono-tech text-[11px] tracking-widest text-slate-300 pointer-events-auto border border-[var(--hud-primary)]/30">
          <span className="text-[var(--hud-primary)]">TIP:</span> DRAG TO ORBIT 360° • CLICK ANY 3D OCTAHEDRON NODE IN SPACE
        </div>
      </div>
    </section>
  )
}

export function DeploymentsSection({ onInspectProject }) {
  return (
    <section
      id="deployments"
      className="min-h-screen py-24 px-4 sm:px-6 relative z-20 animate-stage-enter"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-10">
          <div className="font-mono-tech text-xs tracking-[0.24em] text-[var(--hud-primary)] mb-2">
            04 // GITHUB REPOSITORIES &amp; LIVE SYSTEMS
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-wider">
            FEATURED PROJECTS
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mt-2">
            Click any project card to open its interactive execution schematic, inspect pipeline stages, and stream live telemetry traces.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.map((proj, idx) => {
            const isSpotlight = idx === 0
            return (
              <article
                key={proj.id}
                onMouseEnter={() => audioEngine.playHover()}
                onClick={() => {
                  audioEngine.playLock()
                  onInspectProject(proj.id)
                }}
                className={`group relative overflow-hidden hud-panel hud-chamfer hud-brackets p-6 border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                  isSpotlight
                    ? 'md:col-span-2 border-[var(--hud-primary)]/50 hover:border-[var(--hud-primary)] hud-border-glow'
                    : 'border-[var(--hud-primary)]/25 hover:border-[var(--hud-primary)]/75'
                }`}
              >
                {/* Animated Hologram Scan Sweep on Hover */}
                <div className="pointer-events-none absolute inset-x-0 h-16 bg-gradient-to-b from-transparent via-[var(--hud-primary)]/12 to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-scan-sweep" />

                <div className={isSpotlight ? 'grid grid-cols-1 lg:grid-cols-12 gap-6 items-center' : ''}>
                  <div className={isSpotlight ? 'lg:col-span-7' : ''}>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[var(--hud-primary)]">
                        {proj.code}
                      </span>
                      <span className="font-mono-tech text-[10px] px-2 py-0.5 rounded-sm bg-emerald-500/15 text-emerald-300 border border-emerald-400/35 flex items-center gap-1.5">
                        {isSpotlight && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />}
                        {proj.status}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-wider group-hover:text-[var(--hud-primary)] transition">
                      {proj.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-mono-tech text-slate-400 mt-1">
                      {proj.subtitle}
                    </p>

                    <p className="text-sm text-slate-300 leading-relaxed mt-4">
                      {proj.summary}
                    </p>
                  </div>

                  <div className={isSpotlight ? 'lg:col-span-5 space-y-3' : ''}>
                    {/* Metrics Strip */}
                    <div className={`grid grid-cols-3 gap-2 ${isSpotlight ? '' : 'my-5'}`}>
                      {proj.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="bg-black/45 border border-white/10 rounded-sm p-2.5"
                        >
                          <div className="font-mono-tech text-[9px] tracking-widest text-slate-400">
                            {m.label}
                          </div>
                          <div className="font-display text-sm sm:text-base font-bold text-white mt-0.5">
                            {m.value}
                          </div>
                        </div>
                      ))}
                    </div>

                    {isSpotlight && (
                      <div className="bg-black/50 border border-white/10 rounded-sm p-3 font-mono-tech text-[11px] space-y-1">
                        <div className="text-[10px] tracking-widest text-[var(--hud-primary)] mb-1">
                          CALL PIPELINE PREVIEW
                        </div>
                        {proj.pipeline.map((st) => (
                          <div key={st.stage} className="text-slate-300 truncate">
                            <span className="text-emerald-400">{st.stage}</span> — {st.detail}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {proj.stack.slice(0, isSpotlight ? 5 : 4).map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-tech text-[10px] px-2 py-0.5 rounded-sm bg-white/5 text-slate-300 border border-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] tracking-wider text-[var(--hud-primary)] group-hover:translate-x-1 transition">
                    OPEN SCHEMATIC
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function ArchitectureSection({ onOpenCertificate }) {
  return (
    <section
      id="architecture"
      className="py-24 px-4 sm:px-6 relative z-20"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Experience Mission Log */}
        <div className="lg:col-span-7 space-y-5">
          <div>
            <div className="font-mono-tech text-xs tracking-[0.24em] text-[var(--hud-primary)] mb-2">
              04 // MISSION CHRONOLOGY &amp; BENCHMARKS
            </div>
            <h2 className="font-display text-3xl font-bold text-white tracking-wider">
              SYSTEMS ARCHITECTURE LOG
            </h2>
          </div>

          <div className="space-y-4">
            {EXPERIENCE.map((item) => (
              <div
                key={item.period}
                className="hud-panel hud-chamfer-sm hud-brackets p-5 border-l-2 border-l-[var(--hud-primary)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="font-mono-tech text-xs text-[var(--hud-primary)] tracking-widest">
                    {item.period}
                  </span>
                  <span className="font-mono-tech text-[10px] px-2 py-0.5 rounded-sm bg-white/5 text-slate-400 border border-white/10">
                    {item.sector}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-white">
                  {item.role}
                </h3>
                <div className="font-mono-tech text-xs text-slate-400 mb-3">
                  {item.org}
                </div>
                <ul className="space-y-2 text-sm text-slate-300">
                  {item.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span className="text-[var(--hud-primary)] mt-1">▸</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Biometric Profile + Benchmark Matrix + Certifications */}
        <div className="lg:col-span-5 flex flex-col justify-start space-y-5">
          {/* Full-Body Profile Frame */}
          <div className="hud-panel-bright hud-chamfer hud-brackets p-4 flex flex-col sm:flex-row gap-4 items-center">
            <img
              src={PROFILE.fullPhotoUrl}
              alt={`${PROFILE.name} — Full Profile`}
              className="w-32 h-44 object-cover object-top hud-chamfer-sm border border-[var(--hud-primary)]/45 shrink-0"
            />
            <div className="space-y-2 min-w-0">
              <div className="font-mono-tech text-[10px] tracking-[0.22em] text-[var(--hud-primary)]">
                OPERATOR BIO // {PROFILE.callsign}
              </div>
              <h3 className="font-display text-lg font-bold text-white tracking-wider">
                {PROFILE.name}
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                {PROFILE.tagline}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1 font-mono-tech text-[9px]">
                <span className="px-2 py-0.5 bg-[var(--hud-primary)]/15 text-[var(--hud-primary)] border border-[var(--hud-primary)]/30">
                  BENGALURU
                </span>
                <span className="px-2 py-0.5 bg-white/5 text-slate-300 border border-white/10">
                  ORIGIN: GUJARAT
                </span>
              </div>
            </div>
          </div>

          <div className="hud-panel-bright hud-chamfer-sm hud-brackets p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2 font-mono-tech text-xs tracking-[0.2em] text-[var(--hud-primary)]">
                <Activity className="w-4 h-4" />
                SYSTEMS BENCHMARK MATRIX
              </div>
              <Shield className="w-4 h-4 text-emerald-400" />
            </div>

            <div className="space-y-4">
              {BENCHMARKS.map((b) => (
                <div key={b.label}>
                  <div className="flex items-center justify-between text-xs mb-1.5 gap-2">
                    <span className="text-slate-300">{b.label}</span>
                    <span className="font-mono-tech font-bold text-[var(--hud-primary)] shrink-0">
                      {b.metric}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-white/10">
                    <div
                      className="h-full bg-gradient-to-r from-[var(--hud-secondary)] to-[var(--hud-primary)]"
                      style={{ width: `${b.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-white/10 font-mono-tech text-[11px] text-slate-400 leading-relaxed">
              &gt; PHILOSOPHY: Profile real behavior, build verifiable workflows, and ship usable AI systems end to end.
            </div>
          </div>

          {/* Verified Certifications & Credentials */}
          <div className="hud-panel hud-brackets rounded-sm p-5 space-y-3">
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <div className="flex items-center gap-2 font-mono-tech text-xs tracking-[0.2em] text-[var(--hud-primary)]">
                <Award className="w-4 h-4" />
                VERIFIED CERTIFICATIONS
              </div>
              <a
                href={PROFILE.certificationsUrl}
                target="_blank"
                rel="noreferrer"
                className="font-mono-tech text-[10px] text-slate-300 hover:text-[var(--hud-primary)] flex items-center gap-1"
              >
                LINKEDIN
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <div className="space-y-2">
              {CERTIFICATIONS.map((cert) =>
                cert.pdfUrl ? (
                  <button
                    key={cert.title}
                    type="button"
                    onClick={() => {
                      audioEngine.playLock()
                      onOpenCertificate?.(cert)
                    }}
                    className="w-full text-left block p-3 rounded-sm bg-[var(--hud-primary)]/10 border border-[var(--hud-primary)]/45 hover:border-[var(--hud-primary)] transition cursor-pointer hud-border-glow"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-white">{cert.title}</span>
                      <span className="font-mono-tech text-[9px] px-1.5 py-0.5 rounded-sm bg-[var(--hud-primary)] text-slate-950 font-bold shrink-0">
                        VIEW PDF
                      </span>
                    </div>
                    <div className="font-mono-tech text-[10px] text-[var(--hud-primary)] mt-1">
                      {cert.issuer}
                    </div>
                    {cert.period && (
                      <div className="font-mono-tech text-[9px] text-emerald-300 mt-1">
                        {cert.period} • {cert.category}
                      </div>
                    )}
                  </button>
                ) : (
                  <a
                    key={cert.title}
                    href={cert.url}
                    target="_blank"
                    rel="noreferrer"
                    className="block p-2.5 rounded-sm bg-black/40 border border-white/10 hover:border-[var(--hud-primary)]/45 transition"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-white">{cert.title}</span>
                      <span className="font-mono-tech text-[9px] px-1.5 py-0.5 rounded-sm bg-[var(--hud-primary)]/15 text-[var(--hud-primary)] shrink-0">
                        {cert.category}
                      </span>
                    </div>
                    <div className="font-mono-tech text-[10px] text-slate-400 mt-0.5">
                      {cert.issuer}
                    </div>
                  </a>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function UplinkSection({ themeId, onChangeTheme }) {
  const [form, setForm] = useState({ name: '', email: '', payload: '' })
  const [status, setStatus] = useState('idle') // idle | sending | sent | fallback
  const [fallbackHref, setFallbackHref] = useState('')
  const [copiedEmail, setCopiedEmail] = useState(false)

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {})
    audioEngine.playLock()
    setCopiedEmail(true)
    setTimeout(() => setCopiedEmail(false), 1800)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.payload.trim()) return

    setStatus('sending')
    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name}`)
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.payload}`
    )
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`

    try {
      const res = await fetch(PROFILE.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.payload,
          _subject: `Portfolio Inquiry from ${form.name}`,
          _captcha: 'false',
        }),
      })

      if (res.ok) {
        audioEngine.playBootChime()
        setStatus('sent')
        setForm({ name: '', email: '', payload: '' })
        return
      }
      throw new Error('Relay returned non-OK status')
    } catch {
      setFallbackHref(mailtoUrl)
      setStatus('fallback')
    }
  }

  return (
    <section
      id="uplink"
      className="min-h-screen flex items-center pt-24 pb-24 px-4 sm:px-6 relative z-20 animate-stage-enter"
    >
      <div className="max-w-5xl mx-auto w-full hud-panel-bright hud-chamfer hud-brackets p-6 sm:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Info & Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="font-mono-tech text-xs tracking-[0.24em] text-[var(--hud-primary)] mb-2">
                05 // ENCRYPTED TRANSMISSION
              </div>
              <h2 className="font-display text-3xl font-bold text-white tracking-wider">
                INITIATE UPLINK
              </h2>
              <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                Building foundational AI infrastructure, high-throughput inference systems, or ambitious agentic products? Establish direct comms.
              </p>
            </div>

            <div className="space-y-2.5 font-mono-tech text-xs">
              <div className="flex items-center justify-between gap-2 p-3 rounded-sm bg-black/45 border border-white/10 hover:border-[var(--hud-primary)]/60 text-slate-200 transition">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-3 min-w-0 truncate"
                >
                  <Mail className="w-4 h-4 text-[var(--hud-primary)] shrink-0" />
                  <span className="truncate">{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="flex items-center gap-1 px-2 py-1 rounded-sm bg-white/5 hover:bg-[var(--hud-primary)]/20 text-[10px] text-[var(--hud-primary)] border border-white/10 shrink-0 cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" />
                      <span className="text-emerald-400">COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>COPY</span>
                    </>
                  )}
                </button>
              </div>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 p-3 rounded-sm bg-black/45 border border-white/10 hover:border-[var(--hud-primary)]/60 text-slate-200 transition"
              >
                <Github className="w-4 h-4 text-[var(--hud-primary)]" />
                <span>{PROFILE.githubHandle}</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 p-3 rounded-sm bg-black/45 border border-white/10 hover:border-[var(--hud-primary)]/60 text-slate-200 transition"
              >
                <Linkedin className="w-4 h-4 text-[var(--hud-primary)]" />
                <span>{PROFILE.linkedinHandle}</span>
              </a>
            </div>

            {/* Theme Matrix Selector */}
            <div className="pt-2 border-t border-white/10">
              <div className="font-mono-tech text-[10px] tracking-[0.2em] text-slate-400 mb-2">
                HUD SPECTRUM CALIBRATION
              </div>
              <div className="grid grid-cols-2 gap-2">
                {Object.values(HUD_THEMES).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      audioEngine.playClick()
                      onChangeTheme(t.id)
                    }}
                    className={`flex items-center gap-2 px-2.5 py-2 rounded-sm font-mono-tech text-[10px] tracking-wider border transition cursor-pointer ${
                      themeId === t.id
                        ? 'border-white bg-white/10 text-white'
                        : 'border-white/10 bg-black/40 text-slate-400 hover:text-white'
                    }`}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: t.primary }}
                    />
                    <span>{t.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            {status === 'sent' ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-8 rounded-sm bg-black/45 border border-emerald-400/40">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mb-3 animate-pulse" />
                <h3 className="font-display text-xl font-bold text-white tracking-wider">
                  EMAIL TRANSMITTED
                </h3>
                <p className="text-sm text-slate-300 mt-2 max-w-md">
                  Your message has been delivered to {PROFILE.email}. Response latency is typically under 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="mt-5 px-4 py-2 rounded-sm font-mono-tech text-xs tracking-widest border border-[var(--hud-primary)]/45 text-[var(--hud-primary)] hover:bg-[var(--hud-primary)]/15 transition cursor-pointer"
                >
                  SEND ANOTHER MESSAGE
                </button>
              </div>
            ) : status === 'fallback' ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-8 rounded-sm bg-black/45 border border-amber-400/40">
                <AlertCircle className="w-12 h-12 text-amber-400 mb-3" />
                <h3 className="font-display text-xl font-bold text-white tracking-wider">
                  DIRECT MAIL RELAY READY
                </h3>
                <p className="text-sm text-slate-300 mt-2 max-w-md">
                  The automated relay could not be reached from this network. Click below to send your pre-filled email directly via your mail client.
                </p>
                <div className="flex flex-wrap gap-3 mt-5">
                  <a
                    href={fallbackHref}
                    className="px-4 py-2 rounded-sm font-mono-tech text-xs tracking-widest bg-[var(--hud-primary)] text-slate-950 font-bold hover:brightness-110 transition"
                  >
                    OPEN EMAIL CLIENT
                  </a>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="px-4 py-2 rounded-sm font-mono-tech text-xs tracking-widest border border-white/20 text-slate-300 hover:text-white transition cursor-pointer"
                  >
                    BACK TO FORM
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block font-mono-tech text-[11px] tracking-widest text-slate-400 mb-1.5">
                    SENDER IDENTIFIER
                  </label>
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Hiring Manager // AI Team"
                    className="w-full px-3.5 py-2.5 rounded-sm bg-black/55 border border-white/15 focus:border-[var(--hud-primary)] text-sm text-white placeholder:text-slate-600 focus:outline-none font-mono-tech"
                  />
                </div>

                <div>
                  <label className="block font-mono-tech text-[11px] tracking-widest text-slate-400 mb-1.5">
                    RETURN FREQUENCY (EMAIL)
                  </label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="name@domain.com"
                    className="w-full px-3.5 py-2.5 rounded-sm bg-black/55 border border-white/15 focus:border-[var(--hud-primary)] text-sm text-white placeholder:text-slate-600 focus:outline-none font-mono-tech"
                  />
                </div>

                <div>
                  <label className="block font-mono-tech text-[11px] tracking-widest text-slate-400 mb-1.5">
                    MISSION PAYLOAD
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={form.payload}
                    onChange={(e) => setForm({ ...form, payload: e.target.value })}
                    placeholder="Describe your AI/systems challenge, role, or collaboration..."
                    className="w-full px-3.5 py-2.5 rounded-sm bg-black/55 border border-white/15 focus:border-[var(--hud-primary)] text-sm text-white placeholder:text-slate-600 focus:outline-none font-mono-tech resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-sm font-mono-tech text-xs tracking-[0.2em] uppercase bg-[var(--hud-primary)] text-slate-950 font-bold hover:brightness-110 disabled:opacity-60 transition cursor-pointer hud-border-glow"
                >
                  <Send className="w-4 h-4" />
                  {status === 'sending' ? 'TRANSMITTING TO HARSH...' : 'SEND DIRECT MESSAGE'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
