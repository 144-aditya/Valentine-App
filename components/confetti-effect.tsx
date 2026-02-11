"use client"

import { useEffect, useState } from "react"

interface ConfettiPiece {
  id: number
  left: number
  size: number
  color: string
  duration: number
  delay: number
  rotation: number
  shape: "circle" | "square" | "heart"
}

const CONFETTI_COLORS = [
  "#ec486e",
  "#ff6b8a",
  "#ffd700",
  "#ff4081",
  "#e91e63",
  "#f8bbd0",
  "#ff80ab",
  "#ffb6c1",
  "#ffc0cb",
  "#fff0f5",
]

export function ConfettiEffect() {
  const [pieces, setPieces] = useState<ConfettiPiece[]>([])

  useEffect(() => {
    const shapes: Array<"circle" | "square" | "heart"> = ["circle", "square", "heart"]
    const confetti: ConfettiPiece[] = Array.from({ length: 80 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: Math.random() * 10 + 5,
      color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 2,
      rotation: Math.random() * 360,
      shape: shapes[Math.floor(Math.random() * shapes.length)],
    }))
    setPieces(confetti)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-50" aria-hidden="true">
      {pieces.map((piece) => (
        <div
          key={piece.id}
          className="absolute"
          style={{
            left: `${piece.left}%`,
            top: "-10px",
            width: piece.shape === "heart" ? undefined : `${piece.size}px`,
            height: piece.shape === "heart" ? undefined : `${piece.size}px`,
            backgroundColor: piece.shape !== "heart" ? piece.color : undefined,
            borderRadius: piece.shape === "circle" ? "50%" : piece.shape === "square" ? "2px" : undefined,
            animation: `confetti-fall ${piece.duration}s ease-in ${piece.delay}s forwards`,
            transform: `rotate(${piece.rotation}deg)`,
            fontSize: piece.shape === "heart" ? `${piece.size}px` : undefined,
            color: piece.color,
          }}
        >
          {piece.shape === "heart" ? "\u2764" : null}
        </div>
      ))}
    </div>
  )
}
