// Pure Web Audio API Procedural Synth & UI Sound Engine
// Requires zero external audio files and unlocks cleanly on user interaction.

class HolographicAudioEngine {
  constructor() {
    this.ctx = null
    this.ambientEnabled = false
    this.sfxEnabled = true
    this.masterGain = null
    this.ambientGain = null
    this.ambientNodes = []
    this.lfo = null
  }

  ensureContext() {
    if (typeof window === 'undefined') return null
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      if (!AudioCtx) return null
      this.ctx = new AudioCtx()
      this.masterGain = this.ctx.createGain()
      this.masterGain.gain.value = 0.75
      this.masterGain.connect(this.ctx.destination)
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {})
    }
    return this.ctx
  }

  toggleAmbient() {
    if (this.ambientEnabled) {
      this.stopAmbient()
      return false
    } else {
      this.startAmbient()
      return true
    }
  }

  startAmbient() {
    const ctx = this.ensureContext()
    if (!ctx || this.ambientEnabled) return

    const now = ctx.currentTime
    const ambientGain = ctx.createGain()
    ambientGain.gain.setValueAtTime(0.0001, now)
    ambientGain.gain.exponentialRampToValueAtTime(0.09, now + 1.4)

    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(420, now)
    filter.Q.value = 3.2

    filter.connect(ambientGain)
    ambientGain.connect(this.masterGain)

    // Deep sci-fi harmonic chord: D2, A2, E3, F#3 shimmer
    const freqs = [73.42, 110.0, 164.81, 220.0]
    const nodes = []

    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator()
      osc.type = idx % 2 === 0 ? 'sawtooth' : 'triangle'
      osc.frequency.setValueAtTime(f, now)
      osc.detune.setValueAtTime((idx - 1.5) * 6, now)

      const voiceGain = ctx.createGain()
      voiceGain.gain.value = idx === 0 ? 0.42 : 0.22

      osc.connect(voiceGain)
      voiceGain.connect(filter)
      osc.start(now)
      nodes.push(osc)
    })

    // Slow breathing LFO modulating filter cutoff
    const lfo = ctx.createOscillator()
    const lfoGain = ctx.createGain()
    lfo.type = 'sine'
    lfo.frequency.value = 0.14
    lfoGain.gain.value = 210
    lfo.connect(lfoGain)
    lfoGain.connect(filter.frequency)
    lfo.start(now)

    this.ambientGain = ambientGain
    this.ambientNodes = nodes
    this.lfo = lfo
    this.ambientEnabled = true
    this.playLock()
  }

  stopAmbient() {
    if (!this.ctx || !this.ambientEnabled) {
      this.ambientEnabled = false
      return
    }
    const now = this.ctx.currentTime
    if (this.ambientGain) {
      this.ambientGain.gain.cancelScheduledValues(now)
      this.ambientGain.gain.setValueAtTime(Math.max(this.ambientGain.gain.value, 0.001), now)
      this.ambientGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45)
    }
    const oldNodes = this.ambientNodes
    const oldLfo = this.lfo
    setTimeout(() => {
      oldNodes.forEach((n) => {
        try { n.stop() } catch {}
      })
      try { oldLfo?.stop() } catch {}
    }, 500)

    this.ambientNodes = []
    this.lfo = null
    this.ambientGain = null
    this.ambientEnabled = false
  }

  playTone({ freq = 660, endFreq = null, duration = 0.06, gain = 0.05, type = 'sine' }) {
    if (!this.sfxEnabled) return
    const ctx = this.ensureContext()
    if (!ctx) return

    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const g = ctx.createGain()
    osc.type = type
    osc.frequency.setValueAtTime(freq, now)
    if (endFreq) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration)
    }

    g.gain.setValueAtTime(0.0001, now)
    g.gain.linearRampToValueAtTime(gain, now + 0.008)
    g.gain.exponentialRampToValueAtTime(0.0001, now + duration)

    osc.connect(g)
    g.connect(this.masterGain)
    osc.start(now)
    osc.stop(now + duration + 0.02)
  }

  playHover() {
    this.playTone({ freq: 980, endFreq: 1240, duration: 0.035, gain: 0.02, type: 'sine' })
  }

  playClick() {
    this.playTone({ freq: 520, endFreq: 860, duration: 0.06, gain: 0.045, type: 'triangle' })
  }

  playLock() {
    this.playTone({ freq: 440, endFreq: 880, duration: 0.09, gain: 0.05, type: 'sine' })
    setTimeout(() => {
      this.playTone({ freq: 1180, endFreq: 1320, duration: 0.07, gain: 0.035, type: 'triangle' })
    }, 55)
  }

  playPulse() {
    this.playTone({ freq: 180, endFreq: 55, duration: 0.35, gain: 0.11, type: 'sawtooth' })
    this.playTone({ freq: 620, endFreq: 1480, duration: 0.25, gain: 0.04, type: 'sine' })
  }

  playBootChime() {
    const notes = [330, 440, 659.25, 880]
    notes.forEach((n, i) => {
      setTimeout(() => {
        this.playTone({ freq: n, duration: 0.14, gain: 0.045, type: 'triangle' })
      }, i * 70)
    })
  }
}

export const audioEngine = new HolographicAudioEngine()
