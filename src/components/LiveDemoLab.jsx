import { useEffect, useMemo, useState } from 'react'
import {
  Activity,
  CheckCircle2,
  Droplets,
  ExternalLink,
  GitBranch,
  Lock,
  PhoneCall,
  Play,
  RotateCcw,
  ShieldAlert,
  Sliders,
  Terminal,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react'
import { PROJECTS } from '../data/portfolioData'
import { audioEngine } from '../audio/audioEngine'
import SignalOscilloscope from './SignalOscilloscope'

const DEMO_TABS = [
  { id: 'SHOPIFY-COD-AGENT', label: '01 VOICE AI AGENT', badge: 'LIVE SIM' },
  { id: 'ADST-ML', label: '02 ML PREDICTOR', badge: 'INFERENCE' },
  { id: 'QUIZ-PORTAL', label: '03 QUIZ & AUTH', badge: '+4 / -1' },
  { id: 'GITCOMMIT', label: '04 GIT AUTOMATION', badge: 'CLI/GUI' },
  { id: 'BLOODCONNECT', label: '05 BLOODCONNECT', badge: 'FILTER' },
]

function ShopifyVoiceDemo({ onActivity }) {
  const [customer, setCustomer] = useState('Aarav Mehta')
  const [orderItem, setOrderItem] = useState('Wireless Earbuds • ₹2,499 COD')
  const [voiceAudio, setVoiceAudio] = useState(true)
  const [callState, setCallState] = useState('idle') // idle | dialing | awaiting | confirmed | cancelled
  const [logs, setLogs] = useState([
    '[SYSTEM] Shopify Webhook Listener ready for COD orders.',
  ])

  useEffect(() => {
    const busy = callState === 'dialing' || callState === 'awaiting'
    onActivity?.(busy)
    return () => onActivity?.(false)
  }, [callState, onActivity])

  const speakLine = (text) => {
    if (!voiceAudio || typeof window === 'undefined' || !('speechSynthesis' in window)) return
    try {
      window.speechSynthesis.cancel()
      const utter = new SpeechSynthesisUtterance(text)
      utter.rate = 1.03
      utter.pitch = 1.0
      window.speechSynthesis.speak(utter)
    } catch {}
  }

  const startCall = () => {
    audioEngine.playLock()
    setCallState('dialing')
    setLogs([
      `[WEBHOOK] New Shopify COD Order received for ${customer} (${orderItem})`,
      '[CALL-ENGINE] Dialing customer mobile via AI Voice pipeline...',
    ])

    setTimeout(() => {
      const greeting = `Hello ${customer}, this is an automated confirmation call for your Shopify Cash on Delivery order: ${orderItem}. Please confirm if you would like us to dispatch it today.`
      setCallState('awaiting')
      setLogs((prev) => [
        ...prev,
        '[CONNECTED] Customer answered • AI Voice Agent speaking...',
        `[AI]: "${greeting}"`,
      ])
      speakLine(greeting)
    }, 850)
  }

  const handleCustomerDecision = (confirmed) => {
    audioEngine.playBootChime()
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel()
    }
    if (confirmed) {
      setCallState('confirmed')
      setLogs((prev) => [
        ...prev,
        '[CUSTOMER]: "Yes, please confirm and ship my order."',
        '[SHOPIFY-SYNC] Order tagged COD_CONFIRMED -> Ready for fulfillment ✓',
      ])
    } else {
      setCallState('cancelled')
      setLogs((prev) => [
        ...prev,
        '[CUSTOMER]: "Cancel this order, I placed it by mistake."',
        '[SHOPIFY-SYNC] Order tagged COD_CANCELLED -> RTO shipping cost saved ✓',
      ])
    }
  }

  const resetCall = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel()
    }
    setCallState('idle')
    setLogs(['[SYSTEM] Shopify Webhook Listener ready for COD orders.'])
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      {/* Left Control Console */}
      <div className="lg:col-span-5 space-y-4">
        <div className="hud-panel rounded-sm p-4 border border-[var(--hud-primary)]/30 space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-mono-tech text-[11px] tracking-widest text-[var(--hud-primary)] flex items-center gap-2">
              <PhoneCall className="w-4 h-4" />
              SIMULATE LIVE COD CALL
            </span>
            <button
              type="button"
              onClick={() => setVoiceAudio((v) => !v)}
              className={`flex items-center gap-1 px-2 py-1 rounded-sm font-mono-tech text-[10px] border cursor-pointer ${
                voiceAudio
                  ? 'border-emerald-400/40 bg-emerald-400/15 text-emerald-300'
                  : 'border-white/15 bg-black/40 text-slate-400'
              }`}
            >
              {voiceAudio ? <Volume2 className="w-3 h-3" /> : <VolumeX className="w-3 h-3" />}
              {voiceAudio ? 'VOICE ON' : 'MUTED'}
            </button>
          </div>

          <div>
            <label className="block font-mono-tech text-[10px] text-slate-400 mb-1">
              CUSTOMER NAME
            </label>
            <input
              type="text"
              value={customer}
              onChange={(e) => setCustomer(e.target.value)}
              className="w-full px-3 py-2 rounded-sm bg-black/55 border border-white/15 text-xs font-mono-tech text-white focus:border-[var(--hud-primary)] focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-mono-tech text-[10px] text-slate-400 mb-1">
              SHOPIFY COD ORDER
            </label>
            <input
              type="text"
              value={orderItem}
              onChange={(e) => setOrderItem(e.target.value)}
              className="w-full px-3 py-2 rounded-sm bg-black/55 border border-white/15 text-xs font-mono-tech text-white focus:border-[var(--hud-primary)] focus:outline-none"
            />
          </div>

          {callState === 'idle' || callState === 'confirmed' || callState === 'cancelled' ? (
            <button
              type="button"
              onClick={startCall}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-sm font-mono-tech text-xs font-bold tracking-widest bg-[var(--hud-primary)] text-slate-950 hover:brightness-110 transition cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              {callState === 'idle' ? 'TRIGGER AI VERIFICATION CALL' : 'RUN ANOTHER CALL'}
            </button>
          ) : callState === 'dialing' ? (
            <div className="py-2.5 text-center font-mono-tech text-xs text-amber-300 border border-amber-400/35 bg-amber-400/10 rounded-sm animate-pulse">
              DIALING CUSTOMER...
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleCustomerDecision(true)}
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-sm font-mono-tech text-[11px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/50 hover:bg-emerald-500/30 cursor-pointer"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                CONFIRM COD
              </button>
              <button
                type="button"
                onClick={() => handleCustomerDecision(false)}
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-sm font-mono-tech text-[11px] font-bold bg-rose-500/20 text-rose-300 border border-rose-400/50 hover:bg-rose-500/30 cursor-pointer"
              >
                <XCircle className="w-3.5 h-3.5" />
                CANCEL ORDER
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Right Live Waveform + Shopify Order State */}
      <div className="lg:col-span-7 space-y-4">
        <div className="hud-panel rounded-sm p-4 border border-white/15 bg-black/55">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5 mb-3">
            <span className="font-mono-tech text-xs text-[var(--hud-primary)] flex items-center gap-2">
              <Activity className="w-4 h-4" />
              LIVE CALL TELEMETRY &amp; SHOPIFY SYNC
            </span>
            <div className="flex items-center gap-2">
              <span
                className={`font-mono-tech text-[10px] px-2 py-0.5 rounded-sm border ${
                  callState === 'confirmed'
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40'
                    : callState === 'cancelled'
                      ? 'bg-rose-500/20 text-rose-300 border-rose-400/40'
                      : callState === 'awaiting' || callState === 'dialing'
                        ? 'bg-amber-500/20 text-amber-300 border-amber-400/40 animate-pulse'
                        : 'bg-white/5 text-slate-400 border-white/10'
                }`}
              >
                TAG: {callState === 'confirmed' ? 'COD_CONFIRMED' : callState === 'cancelled' ? 'COD_CANCELLED' : callState === 'awaiting' ? 'AI_SPEAKING' : callState === 'dialing' ? 'DIALING' : 'PENDING_COD'}
              </span>
              {callState !== 'idle' && (
                <button
                  type="button"
                  onClick={resetCall}
                  className="p-1 text-slate-400 hover:text-white cursor-pointer"
                  title="Reset simulator"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Live 60fps Audio Signal Oscilloscope */}
          <div className="mb-3">
            <SignalOscilloscope
              active={callState === 'awaiting' || callState === 'dialing'}
              height={58}
              label="VOICE AI AUDIO CARRIER"
            />
          </div>

          <div className="space-y-1.5 font-mono-tech text-xs max-h-40 overflow-y-auto">
            {logs.map((l, idx) => (
              <div key={idx} className="text-slate-200 leading-relaxed">
                <span className="text-[var(--hud-primary)] mr-1.5">&gt;</span>
                {l}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function BgmiPredictorDemo({ onActivity }) {
  const [avgPlace, setAvgPlace] = useState(3.2)
  const [finishes, setFinishes] = useState(11)
  const [zoneEff, setZoneEff] = useState(78)
  const [survival, setSurvival] = useState(82)

  const prediction = useMemo(() => {
    // Smooth calibrated logistic score from historical form metrics
    const placeScore = ((16 - avgPlace) / 15) * 2.1
    const finishScore = (finishes / 25) * 1.45
    const zoneScore = (zoneEff / 100) * 1.15
    const survScore = (survival / 100) * 1.1
    const logit = -2.95 + placeScore + finishScore + zoneScore + survScore
    const prob = Math.min(94, Math.max(4, Math.round((1 / (1 + Math.exp(-logit))) * 1000) / 10))
    return {
      prob,
      placeContrib: Math.round((placeScore / 5.8) * 100),
      finishContrib: Math.round((finishScore / 5.8) * 100),
      zoneContrib: Math.round((zoneScore / 5.8) * 100),
      survContrib: Math.round((survScore / 5.8) * 100),
    }
  }, [avgPlace, finishes, zoneEff, survival])

  const nudge = (setter, val) => {
    setter(val)
    onActivity?.(true)
    setTimeout(() => onActivity?.(false), 300)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <div className="lg:col-span-6 hud-panel rounded-sm p-4 border border-[var(--hud-primary)]/30 space-y-3.5">
        <div className="font-mono-tech text-[11px] tracking-widest text-[var(--hud-primary)] flex items-center gap-2">
          <Sliders className="w-4 h-4" />
          HISTORICAL FORM INPUT FEATURES
        </div>

        <div>
          <div className="flex justify-between font-mono-tech text-xs mb-1">
            <span className="text-slate-300">AVG RECENT PLACEMENT</span>
            <span className="text-[var(--hud-primary)]">#{avgPlace}</span>
          </div>
          <input
            type="range"
            min="1"
            max="16"
            step="0.2"
            value={avgPlace}
            onChange={(e) => nudge(setAvgPlace, Number(e.target.value))}
            className="w-full accent-[var(--hud-primary)] cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between font-mono-tech text-xs mb-1">
            <span className="text-slate-300">FINISH / KILL MOMENTUM</span>
            <span className="text-[var(--hud-primary)]">{finishes}</span>
          </div>
          <input
            type="range"
            min="0"
            max="25"
            step="1"
            value={finishes}
            onChange={(e) => nudge(setFinishes, Number(e.target.value))}
            className="w-full accent-[var(--hud-primary)] cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between font-mono-tech text-xs mb-1">
            <span className="text-slate-300">ZONE ROTATION EFFICIENCY</span>
            <span className="text-[var(--hud-primary)]">{zoneEff}%</span>
          </div>
          <input
            type="range"
            min="10"
            max="100"
            step="1"
            value={zoneEff}
            onChange={(e) => nudge(setZoneEff, Number(e.target.value))}
            className="w-full accent-[var(--hud-primary)] cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between font-mono-tech text-xs mb-1">
            <span className="text-slate-300">SQUAD SURVIVAL RATE</span>
            <span className="text-[var(--hud-primary)]">{survival}%</span>
          </div>
          <input
            type="range"
            min="10"
            max="100"
            step="1"
            value={survival}
            onChange={(e) => nudge(setSurvival, Number(e.target.value))}
            className="w-full accent-[var(--hud-primary)] cursor-pointer"
          />
        </div>
      </div>

      <div className="lg:col-span-6 hud-panel rounded-sm p-4 border border-white/15 bg-black/55 flex flex-col justify-between space-y-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <span className="font-mono-tech text-xs text-[var(--hud-primary)]">
            CALIBRATED MATCH WWCD ESTIMATE
          </span>
          <a
            href="https://github.com/HARSHHIRPARA1252/Adst_final_project"
            target="_blank"
            rel="noreferrer"
            className="font-mono-tech text-[10px] text-slate-300 hover:text-[var(--hud-primary)] flex items-center gap-1"
          >
            GITHUB REPO <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            {/* Circular SVG Arc Probability Gauge */}
            <div className="relative w-24 h-24 shrink-0 flex items-center justify-center">
              <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="8"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke="var(--hud-primary)"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={264}
                  strokeDashoffset={264 - (264 * prediction.prob) / 100}
                  className="transition-all duration-300"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display text-lg font-black text-white">
                  {prediction.prob}%
                </span>
                <span className="font-mono-tech text-[8px] text-[var(--hud-primary)]">WWCD</span>
              </div>
            </div>

            <div>
              <div className="font-mono-tech text-[10px] text-slate-400">WIN PROBABILITY</div>
              <div className="font-display text-2xl sm:text-3xl font-black text-[var(--hud-primary)] hud-text-glow">
                {prediction.prob >= 50 ? 'HIGH' : 'MODERATE'}
              </div>
              <div className="font-mono-tech text-[10px] text-slate-400 mt-0.5">
                CALIBRATED LOGISTIC ESTIMATE
              </div>
            </div>
          </div>
          <div className="hidden sm:block text-right font-mono-tech text-xs text-slate-300">
            <div>CLASS: {prediction.prob >= 50 ? 'FAVORED CONTENDER' : 'UNDERDOG'}</div>
            <div className="text-[10px] text-slate-400 mt-0.5">LEAK-SAFE FORM MODEL</div>
          </div>
        </div>

        <div className="space-y-2 font-mono-tech text-[11px]">
          {[
            { label: 'Placement Weight', val: prediction.placeContrib },
            { label: 'Finish Momentum', val: prediction.finishContrib },
            { label: 'Zone Rotation', val: prediction.zoneContrib },
            { label: 'Squad Survival', val: prediction.survContrib },
          ].map((f) => (
            <div key={f.label}>
              <div className="flex justify-between text-slate-300 mb-0.5">
                <span>{f.label}</span>
                <span>{f.val}%</span>
              </div>
              <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[var(--hud-secondary)] to-[var(--hud-primary)] transition-all duration-200"
                  style={{ width: `${Math.min(100, f.val * 2.4)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function QuizPortalDemo() {
  const questions = [
    {
      q: 'In Flask + SQLite Quiz Portal, what score does a wrong MCQ answer apply?',
      opts: ['-1 mark', '0 marks', '+1 mark'],
      correct: 0,
    },
    {
      q: 'How long is the brute-force login lockout after repeated failures?',
      opts: ['30 seconds', '5 minutes', '24 hours'],
      correct: 1,
    },
    {
      q: 'What is the minimum percentage threshold for Grade A?',
      opts: ['70%', '80%', '90%'],
      correct: 1,
    },
  ]
  const [answers, setAnswers] = useState([null, null, null])
  const [failedTries, setFailedTries] = useState(0)

  const scoreInfo = useMemo(() => {
    let raw = 0
    let answered = 0
    answers.forEach((a, i) => {
      if (a === null) return
      answered++
      raw += a === questions[i].correct ? 4 : -1
    })
    const finalScore = Math.max(0, raw)
    const total = questions.length * 4
    const pct = (finalScore / total) * 100
    const grade = pct >= 80 ? 'A' : pct >= 60 ? 'B' : pct >= 40 ? 'C' : 'Fail'
    return { finalScore, total, pct: pct.toFixed(1), grade, answered }
  }, [answers])

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <div className="lg:col-span-7 space-y-2.5">
        {questions.map((item, qi) => (
          <div key={item.q} className="hud-panel rounded-sm p-3.5 border border-white/10">
            <div className="text-xs font-semibold text-white mb-2">
              Q{qi + 1}. {item.q}
            </div>
            <div className="flex flex-wrap gap-2">
              {item.opts.map((opt, oi) => {
                const picked = answers[qi] === oi
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      audioEngine.playClick()
                      setAnswers((prev) => prev.map((v, idx) => (idx === qi ? oi : v)))
                    }}
                    className={`px-2.5 py-1 rounded-sm font-mono-tech text-[11px] border cursor-pointer transition ${
                      picked
                        ? 'bg-[var(--hud-primary)] text-slate-950 font-bold border-[var(--hud-primary)]'
                        : 'bg-black/45 text-slate-300 border-white/15 hover:border-white/35'
                    }`}
                  >
                    {opt}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="lg:col-span-5 hud-panel rounded-sm p-4 border border-white/15 bg-black/55 flex flex-col justify-between space-y-4">
        <div>
          <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-3">
            <span className="font-mono-tech text-xs text-[var(--hud-primary)]">
              LIVE +4 / -1 GRADING ENGINE
            </span>
            <a
              href="https://github.com/HARSHHIRPARA1252/ONLINEQUIZPORTAL"
              target="_blank"
              rel="noreferrer"
              className="font-mono-tech text-[10px] text-slate-300 hover:text-[var(--hud-primary)] flex items-center gap-1"
            >
              REPO <ExternalLink className="w-3 h-3" />
            </a>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="p-2.5 rounded-sm bg-black/50 border border-white/10">
              <div className="font-mono-tech text-[9px] text-slate-400">SCORE</div>
              <div className="font-display text-lg font-bold text-white">
                {scoreInfo.finalScore}/{scoreInfo.total}
              </div>
            </div>
            <div className="p-2.5 rounded-sm bg-black/50 border border-white/10">
              <div className="font-mono-tech text-[9px] text-slate-400">PERCENT</div>
              <div className="font-display text-lg font-bold text-[var(--hud-primary)]">
                {scoreInfo.pct}%
              </div>
            </div>
            <div className="p-2.5 rounded-sm bg-black/50 border border-white/10">
              <div className="font-mono-tech text-[9px] text-slate-400">GRADE</div>
              <div className="font-display text-lg font-bold text-emerald-400">
                {scoreInfo.grade}
              </div>
            </div>
          </div>
        </div>

        <div className="p-3 rounded-sm bg-black/45 border border-white/10 space-y-2">
          <div className="flex items-center justify-between font-mono-tech text-[11px]">
            <span className="text-slate-300 flex items-center gap-1.5">
              {failedTries >= 3 ? (
                <Lock className="w-3.5 h-3.5 text-rose-400" />
              ) : (
                <ShieldAlert className="w-3.5 h-3.5 text-[var(--hud-primary)]" />
              )}
              AUTH LOCKOUT GUARD
            </span>
            <span className={failedTries >= 3 ? 'text-rose-400' : 'text-slate-400'}>
              {failedTries >= 3 ? 'LOCKED 5 MIN' : `${failedTries}/3 ATTEMPTS`}
            </span>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                audioEngine.playClick()
                setFailedTries((c) => Math.min(3, c + 1))
              }}
              className="flex-1 py-1.5 rounded-sm font-mono-tech text-[10px] border border-white/15 bg-white/5 hover:bg-white/10 text-slate-200 cursor-pointer"
            >
              SIMULATE BAD LOGIN
            </button>
            <button
              type="button"
              onClick={() => {
                setAnswers([null, null, null])
                setFailedTries(0)
              }}
              className="px-2.5 py-1.5 rounded-sm font-mono-tech text-[10px] border border-white/15 text-slate-400 hover:text-white cursor-pointer"
            >
              RESET
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function GitCommitDemo() {
  const repos = ['Adst_final_project', 'ONLINEQUIZPORTAL', 'capstone_fft_project']
  const [selectedRepo, setSelectedRepo] = useState(repos[0])
  const [lines, setLines] = useState([
    '$ python daily_github_commit.py --load repositories.csv',
    '[OK] 3 tracked repositories verified via Git Bash.',
  ])

  const runOp = (label, output) => {
    audioEngine.playLock()
    setLines((prev) => [...prev.slice(-5), `$ ${label} (${selectedRepo})`, output])
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <div className="lg:col-span-5 hud-panel rounded-sm p-4 border border-[var(--hud-primary)]/30 space-y-3">
        <div className="font-mono-tech text-[11px] tracking-widest text-[var(--hud-primary)] flex items-center gap-2">
          <GitBranch className="w-4 h-4" />
          TRACKED REPOSITORY CONTROLLER
        </div>
        <div className="flex flex-wrap gap-1.5">
          {repos.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setSelectedRepo(r)}
              className={`px-2.5 py-1 rounded-sm font-mono-tech text-[10px] border cursor-pointer ${
                selectedRepo === r
                  ? 'bg-[var(--hud-primary)] text-slate-950 font-bold border-[var(--hud-primary)]'
                  : 'bg-black/50 text-slate-300 border-white/15'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            type="button"
            onClick={() => runOp('get_repo_status()', '[STATUS] On branch main • 2 modified files detected')}
            className="py-2 rounded-sm font-mono-tech text-[10px] border border-white/15 bg-white/5 hover:border-[var(--hud-primary)]/50 text-white cursor-pointer"
          >
            get_repo_status()
          </button>
          <button
            type="button"
            onClick={() => runOp('stage_files()', '[STAGE] git add -A completed cleanly')}
            className="py-2 rounded-sm font-mono-tech text-[10px] border border-white/15 bg-white/5 hover:border-[var(--hud-primary)]/50 text-white cursor-pointer"
          >
            stage_files()
          </button>
          <button
            type="button"
            onClick={() => runOp('auto_commit()', '[COMMIT] Created commit chore: automated sync')}
            className="py-2 rounded-sm font-mono-tech text-[10px] border border-white/15 bg-white/5 hover:border-[var(--hud-primary)]/50 text-white cursor-pointer"
          >
            auto_commit()
          </button>
          <button
            type="button"
            onClick={() => runOp('push_changes()', '[PUSH] Synced to origin/main [0 errors] ✓')}
            className="py-2 rounded-sm font-mono-tech text-[10px] bg-[var(--hud-primary)] text-slate-950 font-bold cursor-pointer"
          >
            push_changes()
          </button>
        </div>
      </div>

      <div className="lg:col-span-7 hud-panel rounded-sm p-4 border border-white/15 bg-black/65 font-mono-tech text-xs space-y-2">
        <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[var(--hud-primary)]">
          <span className="flex items-center gap-2">
            <Terminal className="w-4 h-4" />
            GIT BASH AUTOMATION STREAM
          </span>
          <a
            href="https://github.com/HARSHHIRPARA1252/python-capstone-project"
            target="_blank"
            rel="noreferrer"
            className="text-[10px] text-slate-300 hover:text-[var(--hud-primary)] flex items-center gap-1"
          >
            REPO <ExternalLink className="w-3 h-3" />
          </a>
        </div>
        <div className="space-y-1.5 min-h-[140px]">
          {lines.map((l, i) => (
            <div key={i} className={l.startsWith('$') ? 'text-[var(--hud-primary)]' : 'text-emerald-300'}>
              {l}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function BloodConnectDemo() {
  const donors = [
    { name: 'Rohan Patel', group: 'O+', city: 'Bengaluru', status: 'AVAILABLE' },
    { name: 'Priya Nair', group: 'A+', city: 'Bengaluru', status: 'AVAILABLE' },
    { name: 'Karan Shah', group: 'O+', city: 'Ahmedabad', status: 'AVAILABLE' },
    { name: 'Meera Joshi', group: 'B+', city: 'Surat', status: 'AVAILABLE' },
    { name: 'Dev Verma', group: 'AB+', city: 'Bengaluru', status: 'ON CALL' },
  ]
  const [group, setGroup] = useState('ALL')
  const [city, setCity] = useState('ALL')

  const matches = donors.filter(
    (d) => (group === 'ALL' || d.group === group) && (city === 'ALL' || d.city === city)
  )

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <div className="lg:col-span-4 hud-panel rounded-sm p-4 border border-[var(--hud-primary)]/30 space-y-3">
        <div className="font-mono-tech text-[11px] tracking-widest text-[var(--hud-primary)] flex items-center gap-2">
          <Droplets className="w-4 h-4" />
          DONOR DIRECTORY FILTERS
        </div>
        <div>
          <label className="block font-mono-tech text-[10px] text-slate-400 mb-1">BLOOD GROUP</label>
          <select
            value={group}
            onChange={(e) => setGroup(e.target.value)}
            className="w-full px-3 py-2 rounded-sm bg-black/70 border border-white/15 text-xs font-mono-tech text-white"
          >
            {['ALL', 'O+', 'A+', 'B+', 'AB+'].map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block font-mono-tech text-[10px] text-slate-400 mb-1">CITY</label>
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full px-3 py-2 rounded-sm bg-black/70 border border-white/15 text-xs font-mono-tech text-white"
          >
            {['ALL', 'Bengaluru', 'Ahmedabad', 'Surat'].map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <a
          href="https://github.com/HARSHHIRPARA1252/capstone_fft_project"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] text-[var(--hud-primary)] hover:underline"
        >
          OPEN GITHUB SOURCE <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {matches.map((d) => (
          <div key={d.name} className="hud-panel rounded-sm p-3.5 border border-white/15 flex items-center justify-between">
            <div>
              <div className="text-sm font-bold text-white">{d.name}</div>
              <div className="font-mono-tech text-[11px] text-slate-400">{d.city}</div>
            </div>
            <div className="text-right">
              <span className="inline-block font-display text-sm font-bold text-[var(--hud-primary)] px-2 py-0.5 rounded-sm bg-[var(--hud-primary)]/15 border border-[var(--hud-primary)]/35">
                {d.group}
              </span>
              <div className="font-mono-tech text-[9px] text-emerald-400 mt-1">{d.status}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function LiveDemoLab({ onActivityChange, onInspectProject }) {
  const [activeTab, setActiveTab] = useState('SHOPIFY-COD-AGENT')
  const activeProject = PROJECTS.find((p) => p.id === activeTab)

  return (
    <section className="min-h-screen pt-24 pb-24 px-4 sm:px-6 flex items-center relative z-20 animate-stage-enter">
      <div className="max-w-7xl mx-auto w-full space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <div className="font-mono-tech text-xs tracking-[0.24em] text-[var(--hud-primary)] mb-1">
              02 // INTERACTIVE LIVE WORKBENCH
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-white tracking-wider">
              TEST MY SYSTEMS LIVE
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
              Don&apos;t just read cards — trigger the AI Voice COD Agent, tune live ML match inference sliders, or test the Quiz &amp; Git engines right inside the cockpit.
            </p>
          </div>

          {activeProject && (
            <button
              type="button"
              onClick={() => {
                audioEngine.playLock()
                onInspectProject(activeProject.id)
              }}
              className="self-start lg:self-auto px-3.5 py-2 rounded-sm font-mono-tech text-[11px] tracking-wider border border-[var(--hud-primary)]/45 bg-[var(--hud-primary)]/15 text-[var(--hud-primary)] hover:bg-[var(--hud-primary)]/25 transition cursor-pointer"
            >
              FULL ARCHITECTURE SCHEMATIC →
            </button>
          )}
        </div>

        {/* Simulator Selector Tabs */}
        <div className="flex flex-wrap gap-2">
          {DEMO_TABS.map((t) => {
            const active = activeTab === t.id
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  audioEngine.playClick()
                  setActiveTab(t.id)
                }}
                className={`px-3.5 py-2 hud-btn-cut font-mono-tech text-[11px] tracking-wider border transition cursor-pointer flex items-center gap-2 ${
                  active
                    ? 'bg-[var(--hud-primary)] text-slate-950 font-bold border-[var(--hud-primary)] hud-border-glow'
                    : 'hud-panel text-slate-300 border-white/15 hover:border-[var(--hud-primary)]/50'
                }`}
              >
                <span>{t.label}</span>
                <span
                  className={`text-[9px] px-1.5 py-0.5 rounded-sm ${
                    active ? 'bg-black/20 text-slate-950' : 'bg-white/10 text-[var(--hud-primary)]'
                  }`}
                >
                  {t.badge}
                </span>
              </button>
            )
          })}
        </div>

        {/* Active Interactive Simulator Container */}
        <div className="hud-panel-bright hud-chamfer hud-brackets p-5 sm:p-6">
          {activeTab === 'SHOPIFY-COD-AGENT' && <ShopifyVoiceDemo onActivity={onActivityChange} />}
          {activeTab === 'ADST-ML' && <BgmiPredictorDemo onActivity={onActivityChange} />}
          {activeTab === 'QUIZ-PORTAL' && <QuizPortalDemo />}
          {activeTab === 'GITCOMMIT' && <GitCommitDemo />}
          {activeTab === 'BLOODCONNECT' && <BloodConnectDemo />}
        </div>
      </div>
    </section>
  )
}
