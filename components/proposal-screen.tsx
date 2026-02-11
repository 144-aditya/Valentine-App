"use client"

import { useState, useCallback, useRef, useEffect } from "react"
import { GlowingBackground } from "./glowing-background"
import { FloatingHearts } from "./floating-hearts"
import { HeartExplosion } from "./heart-explosion"
import { ConfettiEffect } from "./confetti-effect"
import { AudioPlayer } from "./audio-player"
import { YesMessage } from "./yes-message"

export function ProposalScreen() {
  const [answered, setAnswered] = useState(false)
  const [playMusic, setPlayMusic] = useState(false)
  const [noPosition, setNoPosition] = useState<{ top: string; left: string } | null>(null)
  const [noAttempts, setNoAttempts] = useState(0)
  const [mounted, setMounted] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  const noMessages = [
    "Are you sure?",
    "Really?!",
    "Think again!",
    "You can't catch me!",
    "Nope, try again!",
    "Not happening!",
    "Nice try!",
    "Haha, no way!",
  ]

  const moveNoButton = useCallback(() => {
    const padding = 100
    const maxX = typeof window !== "undefined" ? window.innerWidth - padding : 300
    const maxY = typeof window !== "undefined" ? window.innerHeight - padding : 300

    const newLeft = `${Math.max(padding, Math.random() * maxX)}px`
    const newTop = `${Math.max(padding, Math.random() * maxY)}px`

    setNoPosition({ top: newTop, left: newLeft })
    setNoAttempts((prev) => prev + 1)
  }, [])

  const handleYes = () => {
    setAnswered(true)
    setPlayMusic(true)
  }

  if (!mounted) {
    return (
      <div className="fixed inset-0" style={{ background: "hsl(340, 30%, 6%)" }} />
    )
  }

  return (
    <div ref={containerRef} className="fixed inset-0 flex items-center justify-center overflow-hidden">
      <GlowingBackground />
      <FloatingHearts />
      <AudioPlayer play={playMusic} />

      {answered && (
        <>
          <HeartExplosion />
          <ConfettiEffect />
        </>
      )}

      {!answered ? (
        <div
          className="relative z-10 flex flex-col items-center justify-center px-6 text-center"
          style={{ animation: "fade-in-up 1s ease-out forwards" }}
        >
          {/* Pulsing heart above text */}
          <div
            className="text-6xl md:text-7xl mb-6"
            style={{ animation: "heartbeat 1.5s ease-in-out infinite" }}
          >
            {"\u2764\uFE0F"}
          </div>

          {/* Main question */}
          <h1
            className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold mb-4 text-balance"
            style={{
              color: "#ffc0cb",
              textShadow:
                "0 0 20px rgba(236, 72, 110, 0.5), 0 0 40px rgba(236, 72, 110, 0.25)",
              animation: "pulse-glow 4s ease-in-out infinite",
              lineHeight: 1.2,
            }}
          >
            {"Will You Be Mine Forever?"}
          </h1>

          {/* Subtitle sparkle */}
          <p
            className="font-sans text-base md:text-lg mb-12 tracking-wide"
            style={{ color: "rgba(255, 182, 193, 0.7)" }}
          >
            {"\u2728 This is the moment I\u2019ve been waiting for \u2728"}
          </p>

          {/* Buttons */}
          <div className="flex items-center gap-6">
            {/* YES button */}
            <button
              type="button"
              onClick={handleYes}
              className="relative px-10 py-4 md:px-14 md:py-5 rounded-full font-sans text-xl md:text-2xl font-bold transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer"
              style={{
                background: "linear-gradient(135deg, #ec486e 0%, #ff6b8a 100%)",
                color: "#ffffff",
                boxShadow: "0 0 25px rgba(236, 72, 110, 0.5), 0 0 50px rgba(236, 72, 110, 0.25)",
                animation: "glow-ring 2s ease-in-out infinite",
              }}
            >
              {"YES \uD83D\uDC96"}
            </button>

            {/* NO button */}
            <button
              type="button"
              onMouseEnter={moveNoButton}
              onTouchStart={moveNoButton}
              onClick={moveNoButton}
              className="px-10 py-4 md:px-14 md:py-5 rounded-full font-sans text-xl md:text-2xl font-bold transition-all duration-200 cursor-pointer"
              style={{
                background: noPosition
                  ? "rgba(80, 30, 40, 0.6)"
                  : "rgba(80, 30, 40, 0.8)",
                color: "rgba(255, 182, 193, 0.7)",
                border: "2px solid rgba(236, 72, 110, 0.3)",
                ...(noPosition
                  ? {
                      position: "fixed",
                      top: noPosition.top,
                      left: noPosition.left,
                      zIndex: 50,
                      transform: "translate(-50%, -50%)",
                    }
                  : {}),
              }}
            >
              {noAttempts > 0
                ? noMessages[noAttempts % noMessages.length]
                : "NO \uD83D\uDC94"}
            </button>
          </div>

          {noAttempts > 2 && (
            <p
              className="font-sans text-sm mt-6 italic"
              style={{
                color: "rgba(255, 182, 193, 0.5)",
                animation: "fade-in-up 0.5s ease-out forwards",
              }}
            >
              {"Hint: There's only one right answer \uD83D\uDE09"}
            </p>
          )}
        </div>
      ) : (
        <YesMessage />
      )}
    </div>
  )
}
