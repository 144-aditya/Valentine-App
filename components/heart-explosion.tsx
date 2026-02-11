"use client"

import { useEffect, useState } from "react"

interface ExplodingHeart {
  id: number
  x: number
  y: number
  size: number
  color: string
  duration: number
  delay: number
}

export function HeartExplosion() {
  const [hearts, setHearts] = useState<ExplodingHeart[]>([])

  useEffect(() => {
    const colors = ["#ec486e", "#ff6b8a", "#ffd700", "#ff4081", "#e91e63", "#ff80ab", "#dc2626"]
    const generated: ExplodingHeart[] = Array.from({ length: 30 }, (_, i) => {
      const angle = (i / 30) * Math.PI * 2
      const radius = Math.random() * 250 + 80
      return {
        id: i,
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius,
        size: Math.random() * 30 + 15,
        color: colors[Math.floor(Math.random() * colors.length)],
        duration: Math.random() * 1 + 0.8,
        delay: Math.random() * 0.3,
      }
    })
    setHearts(generated)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-40 flex items-center justify-center" aria-hidden="true">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute"
          style={{
            fontSize: `${heart.size}px`,
            color: heart.color,
            animation: `heart-explode ${heart.duration}s ease-out ${heart.delay}s forwards`,
            transform: `translate(${heart.x}px, ${heart.y}px)`,
            filter: `drop-shadow(0 0 8px ${heart.color})`,
          }}
        >
          {"\u2764"}
        </div>
      ))}
    </div>
  )
}
