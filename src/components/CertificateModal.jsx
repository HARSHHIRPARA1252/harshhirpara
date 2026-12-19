import { Award, Download, ExternalLink, ShieldCheck, X } from 'lucide-react'
import { audioEngine } from '../audio/audioEngine'

export default function CertificateModal({ certificate, onClose }) {
  if (!certificate) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-3 sm:p-6 overflow-y-auto print:hidden"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl hud-panel-bright hud-chamfer hud-brackets p-5 sm:p-6 my-auto space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-3.5">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono-tech text-[10px] tracking-[0.22em] text-[var(--hud-primary)] mb-1">
              <Award className="w-3.5 h-3.5" />
              <span>VERIFIED CREDENTIAL // {certificate.category}</span>
              {certificate.period && (
                <span className="px-2 py-0.5 rounded-sm bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
                  {certificate.period}
                </span>
              )}
            </div>
            <h2 className="font-display text-lg sm:text-2xl font-bold text-white tracking-wider">
              {certificate.title}
            </h2>
            <p className="font-mono-tech text-xs text-slate-300 mt-1">
              {certificate.issuer}
            </p>
          </div>

          <button
            type="button"
            aria-label="Close certificate viewer"
            onClick={() => {
              audioEngine.playClick()
              onClose()
            }}
            className="p-2 rounded-sm border border-white/15 text-slate-400 hover:text-white cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {certificate.details && (
          <div className="p-3 rounded-sm bg-black/45 border border-white/10 flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span>{certificate.details}</span>
          </div>
        )}

        {/* Crisp Certificate Preview Image (with PDF fallback) */}
        {certificate.previewUrl ? (
          <div className="w-full max-h-[62vh] overflow-y-auto rounded-sm border border-[var(--hud-primary)]/45 bg-white/95 p-1.5">
            <img
              src={certificate.previewUrl}
              alt={certificate.title}
              className="w-full h-auto block rounded-sm"
            />
          </div>
        ) : (
          certificate.pdfUrl && (
            <div className="w-full h-[58vh] min-h-[380px] rounded-sm overflow-hidden border border-[var(--hud-primary)]/40 bg-slate-950">
              <iframe
                src={`${certificate.pdfUrl}#view=FitH`}
                title={certificate.title}
                className="w-full h-full border-0"
              />
            </div>
          )
        )}

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2 border-t border-white/10">
          {certificate.pdfUrl && (
            <a
              href={certificate.pdfUrl}
              download
              onClick={() => audioEngine.playClick()}
              className="inline-flex items-center gap-2 px-4 py-2 hud-btn-cut font-mono-tech text-xs border border-[var(--hud-primary)]/45 bg-black/45 text-[var(--hud-primary)] hover:bg-[var(--hud-primary)]/15 transition"
            >
              <Download className="w-3.5 h-3.5" />
              DOWNLOAD PDF
            </a>
          )}
          {certificate.verifyUrl && (
            <a
              href={certificate.verifyUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => audioEngine.playClick()}
              className="inline-flex items-center gap-2 px-4 py-2 hud-btn-cut font-mono-tech text-xs border border-emerald-400/45 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25 transition"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              VERIFY ON COURSERA
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
          <a
            href={certificate.pdfUrl || certificate.url}
            target="_blank"
            rel="noreferrer"
            onClick={() => audioEngine.playClick()}
            className="inline-flex items-center gap-2 px-4 py-2 hud-btn-cut font-mono-tech text-xs font-bold bg-[var(--hud-primary)] text-slate-950 hover:brightness-110 transition"
          >
            OPEN FULL PDF
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  )
}
