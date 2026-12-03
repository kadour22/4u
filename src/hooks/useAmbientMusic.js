import { useCallback, useEffect, useRef, useState } from 'react'

// Original, synthesized ambient music. No copyrighted recording is used.
// Browsers require a user gesture before audio with sound can begin.
export function useAmbientMusic() {
  const ctxRef = useRef(null)
  const timerRef = useRef(null)
  const nodesRef = useRef([])
  const [playing, setPlaying] = useState(false)

  const stop = useCallback(() => {
    if (timerRef.current) window.clearInterval(timerRef.current)
    timerRef.current = null
    nodesRef.current.forEach(node => {
      try { node.stop?.() } catch {}
      try { node.disconnect?.() } catch {}
    })
    nodesRef.current = []
    setPlaying(false)
  }, [])

  const start = useCallback(async () => {
    if (playing) return
    const AudioContextClass = window.AudioContext || window.webkitAudioContext
    if (!AudioContextClass) return
    const ctx = ctxRef.current || new AudioContextClass()
    ctxRef.current = ctx
    if (ctx.state === 'suspended') await ctx.resume()

    const master = ctx.createGain()
    master.gain.value = 0.11
    master.connect(ctx.destination)
    nodesRef.current.push(master)

    // A gentle original four-chord progression, played as soft bell-like notes.
    const chords = [
      [261.63, 329.63, 392.00, 493.88],
      [220.00, 261.63, 329.63, 440.00],
      [174.61, 220.00, 261.63, 349.23],
      [196.00, 246.94, 293.66, 392.00],
    ]
    let step = 0
    const playChord = () => {
      const now = ctx.currentTime
      const chord = chords[step % chords.length]
      chord.forEach((frequency, index) => {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        const filter = ctx.createBiquadFilter()
        osc.type = 'sine'
        osc.frequency.value = frequency
        filter.type = 'lowpass'
        filter.frequency.value = 1200
        gain.gain.setValueAtTime(0.0001, now)
        gain.gain.exponentialRampToValueAtTime(index === 0 ? 0.12 : 0.065, now + 0.7)
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.6)
        osc.connect(filter)
        filter.connect(gain)
        gain.connect(master)
        osc.start(now)
        osc.stop(now + 3.7)
      })
      step += 1
    }
    playChord()
    timerRef.current = window.setInterval(playChord, 3200)
    setPlaying(true)
  }, [playing])

  const toggle = useCallback(() => {
    if (playing) stop()
    else start()
  }, [playing, start, stop])

  useEffect(() => () => {
    if (timerRef.current) window.clearInterval(timerRef.current)
    if (ctxRef.current && ctxRef.current.state !== 'closed') ctxRef.current.close()
  }, [])

  return { playing, toggle, start }
}
