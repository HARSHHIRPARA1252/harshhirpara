import { Download, ExternalLink, Mail, MapPin, Printer, X } from 'lucide-react'
import { CERTIFICATIONS, EXPERIENCE, PROFILE, PROJECTS } from '../data/portfolioData'
import { audioEngine } from '../audio/audioEngine'

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null

  const handlePrint = () => {
    audioEngine.playLock()
    window.print()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-3 sm:p-6 overflow-y-auto print:static print:bg-white print:p-0"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl hud-panel-bright hud-brackets rounded-sm p-6 sm:p-8 my-auto max-h-[90vh] overflow-y-auto print:max-h-none print:overflow-visible print:border-0 print:shadow-none print:bg-white print:text-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar (hidden when printing) */}
        <div className="flex items-center justify-between border-b border-white/15 pb-4 mb-6 print:hidden">
          <div className="font-mono-tech text-xs tracking-[0.22em] text-[var(--hud-primary)]">
            CURRICULUM VITAE // PRINT-READY DOSSIER
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="flex items-center gap-2 px-3.5 py-2 rounded-sm font-mono-tech text-xs tracking-wider bg-[var(--hud-primary)] text-slate-950 font-bold hover:brightness-110 transition cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              SAVE PDF / PRINT
            </button>
            <button
              type="button"
              aria-label="Close resume modal"
              onClick={() => {
                audioEngine.playClick()
                onClose()
              }}
              className="p-2 rounded-sm border border-white/15 text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Resume Content */}
        <div className="space-y-6 text-slate-200 print:text-slate-900">
          {/* Header */}
          <div className="border-b border-white/15 print:border-slate-300 pb-4 flex flex-col sm:flex-row sm:items-center gap-4">
            <img
              src={PROFILE.portraitUrl}
              alt={PROFILE.name}
              className="w-20 h-24 object-cover object-top rounded-sm border border-[var(--hud-primary)]/50 print:border-slate-400 shrink-0"
            />
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-wider text-white print:text-slate-900">
                {PROFILE.name}
              </h2>
              <p className="font-mono-tech text-xs sm:text-sm text-[var(--hud-primary)] print:text-slate-700 mt-1">
                {PROFILE.role}
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-1.5 mt-3 font-mono-tech text-xs text-slate-300 print:text-slate-700">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[var(--hud-primary)] print:text-slate-700" />
                  Bengaluru, India (Origin: Gujarat)
                </span>
                <span className="flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[var(--hud-primary)] print:text-slate-700" />
                  {PROFILE.email}
                </span>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 hover:underline"
                >
                  {PROFILE.linkedinHandle}
                  <ExternalLink className="w-3 h-3 print:hidden" />
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 hover:underline"
                >
                  {PROFILE.githubHandle}
                  <ExternalLink className="w-3 h-3 print:hidden" />
                </a>
              </div>
            </div>
          </div>

          {/* Summary */}
          <div>
            <h3 className="font-mono-tech text-xs tracking-[0.2em] text-[var(--hud-primary)] print:text-slate-800 font-bold mb-1.5">
              PROFILE SUMMARY
            </h3>
            <p className="text-sm leading-relaxed text-slate-300 print:text-slate-800">
              {PROFILE.tagline}
            </p>
          </div>

          {/* Education & Experience */}
          <div>
            <h3 className="font-mono-tech text-xs tracking-[0.2em] text-[var(--hud-primary)] print:text-slate-800 font-bold mb-3">
              EXPERIENCE &amp; EDUCATION
            </h3>
            <div className="space-y-3.5">
              {EXPERIENCE.map((e) => (
                <div key={e.role} className="border-l-2 border-[var(--hud-primary)]/50 print:border-slate-400 pl-3.5">
                  <div className="flex flex-wrap justify-between gap-2 text-xs font-mono-tech">
                    <span className="font-bold text-white print:text-slate-900">{e.role}</span>
                    <span className="text-slate-400 print:text-slate-600">{e.period}</span>
                  </div>
                  <div className="text-xs font-mono-tech text-[var(--hud-primary)] print:text-slate-700 mb-1">
                    {e.org}
                  </div>
                  <ul className="text-xs sm:text-sm space-y-1 text-slate-300 print:text-slate-800">
                    {e.highlights.map((h) => (
                      <li key={h}>• {h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div>
            <h3 className="font-mono-tech text-xs tracking-[0.2em] text-[var(--hud-primary)] print:text-slate-800 font-bold mb-3">
              KEY PROJECTS
            </h3>
            <div className="space-y-2.5">
              {PROJECTS.map((p) => (
                <div key={p.id} className="text-xs sm:text-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-bold text-white print:text-slate-900">
                      {p.title} — <span className="font-normal text-slate-300 print:text-slate-700">{p.subtitle}</span>
                    </span>
                    <span className="font-mono-tech text-[11px] text-[var(--hud-primary)] print:text-slate-600">
                      {p.stack.slice(0, 4).join(' • ')}
                    </span>
                  </div>
                  <p className="text-slate-300 print:text-slate-700 text-xs mt-0.5">{p.summary}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="font-mono-tech text-xs tracking-[0.2em] text-[var(--hud-primary)] print:text-slate-800 font-bold mb-2">
              CERTIFICATIONS &amp; CREDENTIALS
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {CERTIFICATIONS.map((c) => (
                <div key={c.title} className="p-2.5 rounded-sm bg-black/40 border border-white/10 print:bg-slate-50 print:border-slate-300">
                  <div className="font-semibold text-white print:text-slate-900">{c.title}</div>
                  <div className="text-slate-400 print:text-slate-600">{c.issuer}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2 text-right print:hidden">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-sm font-mono-tech text-xs border border-[var(--hud-primary)]/45 text-[var(--hud-primary)] hover:bg-[var(--hud-primary)]/15 transition cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              EXPORT AS PDF VIA BROWSER PRINT
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
