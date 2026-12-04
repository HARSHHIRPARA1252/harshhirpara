import { useEffect, useState } from 'react'

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#*+<>'

export default function ScrambleText({ text, triggerKey = 0, className = '' }) {
  const [display, setDisplay] = useState(text)

  useEffect(() => {
    let frame = 0
    const totalFrames = Math.max(14, text.length * 1.4)

    const id = setInterval(() => {
      frame++
      const progress = frame / totalFrames
      const revealed = Math.floor(progress * text.length)

      const out = text
        .split('')
        .map((ch, idx) => {
          if (ch === ' ') return ' '
          if (idx < revealed) return ch
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
        })
        .join('')

      setDisplay(out)
      if (frame >= totalFrames) {
        clearInterval(id)
        setDisplay(text)
      }
    }, 24)

    return () => clearInterval(id)
  }, [text, triggerKey])

  return <span className={className}>{display}</span>
}
