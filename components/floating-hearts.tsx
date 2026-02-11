"use client"

import { useEffect, useState } from "react"

interface Heart {
  id: number
  left: number
  size: number
  duration: number
  delay: number
  opacity: number
  color: string
}

const HEART_COLORS = [
  "text-rose-400",
  "text-pink-400",
  "text-red-400",
  "text-rose-300",
  "text-pink-300",
  "text-red-500",
]

export function FloatingHearts() {
  const [hearts, setHearts] = useState<Heart[]>([])

  useEffect(() => {
    const initialHearts: Heart[] = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: Math.random() * 24 + 12,
      duration: Math.random() * 8 + 7,
      delay: Math.random() * 10,
      opacity: Math.random() * 0.4 + 0.15,
      color: HEART_COLORS[Math.floor(Math.random() * HEART_COLORS.length)],
    }))
    setHearts(initialHearts)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className={`absolute ${heart.color}`}
          style={{
            left: `${heart.left}%`,
            fontSize: `${heart.size}px`,
            opacity: heart.opacity,
            animation: `float-up ${heart.duration}s ease-in-out ${heart.delay}s infinite`,
          }}
        >
          {"\u2764"}
        </div>
      ))}
    </div>
  )
}
