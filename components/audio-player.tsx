"use client"

import { useEffect, useRef, useCallback } from "react"

interface AudioPlayerProps {
  play: boolean
}

export function AudioPlayer({ play }: AudioPlayerProps) {
  const audioContextRef = useRef<AudioContext | null>(null)
  const isPlayingRef = useRef(false)

  const playRomanticMelody = useCallback(() => {
    if (isPlayingRef.current) return
    isPlayingRef.current = true

    const ctx = new AudioContext()
    audioContextRef.current = ctx

    // Romantic melody notes (frequencies in Hz) - a gentle love song pattern
    const melody = [
      { freq: 523.25, dur: 0.5 }, // C5
      { freq: 587.33, dur: 0.5 }, // D5
      { freq: 659.25, dur: 0.75 }, // E5
      { freq: 587.33, dur: 0.25 }, // D5
      { freq: 523.25, dur: 0.5 }, // C5
      { freq: 493.88, dur: 0.5 }, // B4
      { freq: 523.25, dur: 1.0 }, // C5
      { freq: 0, dur: 0.25 }, // rest
      { freq: 659.25, dur: 0.5 }, // E5
      { freq: 698.46, dur: 0.5 }, // F5
      { freq: 783.99, dur: 0.75 }, // G5
      { freq: 698.46, dur: 0.25 }, // F5
      { freq: 659.25, dur: 0.5 }, // E5
      { freq: 587.33, dur: 0.5 }, // D5
      { freq: 523.25, dur: 1.0 }, // C5
      { freq: 0, dur: 0.25 }, // rest
      { freq: 783.99, dur: 0.5 }, // G5
      { freq: 659.25, dur: 0.5 }, // E5
      { freq: 523.25, dur: 0.75 }, // C5
      { freq: 587.33, dur: 0.25 }, // D5
      { freq: 659.25, dur: 0.75 }, // E5
      { freq: 587.33, dur: 0.25 }, // D5
      { freq: 523.25, dur: 1.5 }, // C5 (long hold)
    ]

    let time = ctx.currentTime + 0.1

    for (const note of melody) {
      if (note.freq === 0) {
        time += note.dur
        continue
      }

      // Main oscillator - soft sine wave
      const osc = ctx.createOscillator()
      osc.type = "sine"
      osc.frequency.setValueAtTime(note.freq, time)

      // Gentle vibrato
      const vibrato = ctx.createOscillator()
      vibrato.type = "sine"
      vibrato.frequency.setValueAtTime(5, time)
      const vibratoGain = ctx.createGain()
      vibratoGain.gain.setValueAtTime(2, time)
      vibrato.connect(vibratoGain)
      vibratoGain.connect(osc.frequency)

      // Volume envelope - soft and dreamy
      const gainNode = ctx.createGain()
      gainNode.gain.setValueAtTime(0, time)
      gainNode.gain.linearRampToValueAtTime(0.08, time + 0.05)
      gainNode.gain.exponentialRampToValueAtTime(0.04, time + note.dur * 0.7)
      gainNode.gain.linearRampToValueAtTime(0.001, time + note.dur)

      // Harmony - soft octave below
      const harmOsc = ctx.createOscillator()
      harmOsc.type = "sine"
      harmOsc.frequency.setValueAtTime(note.freq / 2, time)
      const harmGain = ctx.createGain()
      harmGain.gain.setValueAtTime(0, time)
      harmGain.gain.linearRampToValueAtTime(0.025, time + 0.05)
      harmGain.gain.linearRampToValueAtTime(0.001, time + note.dur)

      osc.connect(gainNode)
      gainNode.connect(ctx.destination)
      harmOsc.connect(harmGain)
      harmGain.connect(ctx.destination)

      osc.start(time)
      osc.stop(time + note.dur + 0.1)
      vibrato.start(time)
      vibrato.stop(time + note.dur + 0.1)
      harmOsc.start(time)
      harmOsc.stop(time + note.dur + 0.1)

      time += note.dur
    }
  }, [])

  useEffect(() => {
    if (play) {
      playRomanticMelody()
    }
    return () => {
      if (audioContextRef.current) {
        audioContextRef.current.close()
        isPlayingRef.current = false
      }
    }
  }, [play, playRomanticMelody])

  return null
}
