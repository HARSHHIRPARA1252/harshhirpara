import { useEffect, useRef, useState } from 'react'
import { Bot, Command, CornerDownLeft, Sparkles, X, Zap } from 'lucide-react'
import { HUD_THEMES, PROFILE, PROJECTS } from '../data/portfolioData'
import { audioEngine } from '../audio/audioEngine'

const QUICK_COMMANDS = [
  { label: 'Ask: Tell me about Shopify COD Calling Agent', cmd: 'ask shopify cod' },
  { label: 'Ask: Tell me about BGMI Win Predictor ML', cmd: 'ask bgmi' },
  { label: 'Ask: Education & Internship background?', cmd: 'ask education' },
  { label: 'Switch Theme -> SOLAR AMBER', cmd: 'theme amber' },
  { label: 'Trigger Quantum Pulse', cmd: 'pulse' },
  { label: 'Jump -> 3D Neural Graph', cmd: 'goto constellation' },
]

function evaluateQuery(input) {
  const q = input.toLowerCase().trim()

  if (q.includes('shopify') || q.includes('cod') || q.includes('call') || q.includes('voice')) {
    return `Harsh delivered a live running Shopify COD Calling Agent as an independent freelance AI project — automating outbound voice calls to verify Cash-on-Delivery orders with customers.`
  }
  if (q.includes('bgmi') || q.includes('adst') || q.includes('ml') || q.includes('predict') || q.includes('ai')) {
    return `Harsh built the BGMI Tournament Winning Probability Prediction System using Flask, leakage-safe historical form features, calibrated ML classifiers, and automated pytest verification.`
  }
  if (q.includes('quiz') || q.includes('flask') || q.includes('sqlite')) {
    return `ONLINE QUIZ PORTAL is Harsh's Flask + SQLite3 web platform with Werkzeug password hashing, 5-minute login lockout, +4/-1/0 negative marking, teacher analytics dashboards, and automated unittest checks.`
  }
  if (q.includes('git') || q.includes('automation') || q.includes('blood')) {
    return `Harsh also built GitCommit Suite (Python CLI + GUI automating multi-repo Git Bash workflows) and BloodConnect 360 (responsive multi-page emergency blood donor finder web app).`
  }
  if (q.includes('edu') || q.includes('mca') || q.includes('bca') || q.includes('college') || q.includes('intern') || q.includes('cert') || q.includes('1m1b') || q.includes('microsoft') || q.includes('green') || q.includes('ibm') || q.includes('google') || q.includes('coursera') || q.includes('penn') || q.includes('eda')) {
    return `Hirpara Harsh (born in Gujarat, based in Bengaluru) completed the 70-hour 1M1B Green Skills & Applied AI Internship (Microsoft Elevate CSR India), earned Coursera certificates from Google (Crash Course on Python), IBM (Supervised ML: Regression & EDA for ML), and University of Pennsylvania (Data Analysis Using Python), completed a Digital Marketing internship, graduated BCA from Silver Oak University, and is pursuing his 1st year MCA at Alliance University.`
  }
  if (q.includes('hire') || q.includes('role') || q.includes('contact') || q.includes('email') || q.includes('linkedin')) {
    return `${PROFILE.name} is ${PROFILE.availability}. Email: ${PROFILE.email} | LinkedIn: ${PROFILE.linkedin} | GitHub: ${PROFILE.github}`
  }

  return `HARSH // AI-01 SUMMARY: ${PROFILE.name} is an AI Engineer & 1st-year MCA scholar at Alliance University (Bengaluru), BCA graduate from Silver Oak University, with a live Shopify COD Calling Agent project, a Digital Marketing internship, and 5 featured builds (${PROJECTS.map((p) => p.title).join(', ')}). Try "ask shopify cod", "ask bgmi", "ask education", or "theme amber".`
}

export default function CommandHudModal({
  isOpen,
  onClose,
  onNavigate,
  onChangeTheme,
  onTriggerPulse,
  onToggleAmbient,
  onInspectProject,
}) {
  const [query, setQuery] = useState('')
  const [response, setResponse] = useState(
    'AETHER-AI NEURAL LINK READY. Ask about Hirpara Harsh, his GitHub projects, education, or run commands like "theme amber" or "goto deployments".'
  )
  const inputRef = useRef(null)

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 40)
    }
  }, [isOpen])

  if (!isOpen) return null

  const runCommand = (raw) => {
    const val = raw.trim()
    if (!val) return
    const lower = val.toLowerCase()
    audioEngine.playLock()

    if (lower.startsWith('theme ')) {
      const target = lower.replace('theme ', '').trim()
      if (HUD_THEMES[target]) {
        onChangeTheme(target)
        setResponse(`HUD SPECTRUM RECALIBRATED TO ${HUD_THEMES[target].label} [${HUD_THEMES[target].code}].`)
        return
      }
    }

    if (lower === 'pulse') {
      onTriggerPulse()
      audioEngine.playPulse()
      setResponse('QUANTUM SHOCKWAVE DISCHARGED THROUGH WEBGL CORE.')
      return
    }

    if (lower === 'audio' || lower === 'synth') {
      const next = onToggleAmbient()
      setResponse(`AMBIENT HARMONIC SYNTH ${next ? 'ENGAGED' : 'MUTED'}.`)
      return
    }

    if (lower.startsWith('goto ')) {
      const sec = lower.replace('goto ', '').trim()
      const map = {
        core: 'showcase',
        showcase: 'showcase',
        lab: 'lab',
        demo: 'lab',
        constellation: 'universe',
        universe: 'universe',
        deployments: 'archive',
        projects: 'archive',
        archive: 'archive',
        architecture: 'archive',
        systems: 'archive',
        uplink: 'connect',
        connect: 'connect',
      }
      if (map[sec]) {
        onNavigate(map[sec])
        onClose()
        return
      }
    }

    if (lower.startsWith('inspect ')) {
      const pid = lower.replace('inspect ', '').trim().toUpperCase()
      const found = PROJECTS.find((p) => p.id === pid)
      if (found) {
        onInspectProject(found.id)
        onClose()
        return
      }
    }

    setResponse(evaluateQuery(val))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    runCommand(query)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 bg-black/75 backdrop-blur-md px-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl hud-panel-bright hud-brackets rounded-sm overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <form onSubmit={handleSubmit} className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
          <Command className="w-4 h-4 text-[var(--hud-primary)] shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder='Ask about Harsh or run command (e.g. "ask bgmi", "theme amber", "goto deployments")...'
            className="w-full bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none font-mono-tech"
          />
          <button
            type="submit"
            className="px-2.5 py-1 rounded-sm bg-[var(--hud-primary)]/15 text-[var(--hud-primary)] border border-[var(--hud-primary)]/40 font-mono-tech text-[11px] flex items-center gap-1 cursor-pointer"
          >
            RUN <CornerDownLeft className="w-3 h-3" />
          </button>
          <button
            type="button"
            aria-label="Close command palette"
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </form>

        <div className="p-4 bg-black/45 border-b border-white/10">
          <div className="flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.2em] text-[var(--hud-primary)] mb-1.5">
            <Bot className="w-3.5 h-3.5" />
            AETHER-AI TELEMETRY RESPONSE
          </div>
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-mono-tech">
            {response}
          </p>
        </div>

        <div className="p-3 sm:p-4">
          <div className="font-mono-tech text-[10px] tracking-[0.2em] text-slate-400 mb-2.5 flex items-center gap-1.5">
            <Sparkles className="w-3 h-3 text-[var(--hud-primary)]" />
            QUICK NEURAL DIRECTIVES
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {QUICK_COMMANDS.map((item) => (
              <button
                key={item.cmd}
                type="button"
                onClick={() => {
                  setQuery(item.cmd)
                  runCommand(item.cmd)
                }}
                className="flex items-center justify-between px-3 py-2 rounded-sm bg-white/5 hover:bg-[var(--hud-primary)]/15 border border-white/10 hover:border-[var(--hud-primary)]/40 text-left transition cursor-pointer group"
              >
                <span className="text-xs text-slate-300 group-hover:text-white">
                  {item.label}
                </span>
                <Zap className="w-3 h-3 text-[var(--hud-primary)] opacity-60 group-hover:opacity-100 shrink-0" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
