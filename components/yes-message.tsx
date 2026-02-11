"use client"

import { Share2 } from "lucide-react"

export function YesMessage() {
  const handleShare = () => {
    const text = "She Said YES! \uD83D\uDC9E"
    if (navigator.share) {
      navigator.share({
        title: "She Said YES!",
        text: text,
        url: window.location.href,
      })
    } else {
      navigator.clipboard.writeText(`${text} - ${window.location.href}`)
      alert("Link copied to clipboard!")
    }
  }

  return (
    <div
      className="relative z-30 flex flex-col items-center justify-center px-6 text-center"
      style={{ animation: "fade-in-up 1.2s ease-out forwards" }}
    >
      {/* Large beating heart */}
      <div
        className="text-7xl md:text-8xl mb-6"
        style={{ animation: "heartbeat 1.5s ease-in-out infinite" }}
      >
        {"\u2764\uFE0F"}
      </div>

      {/* Golden glowing message */}
      <div className="max-w-xl mx-auto">
        <h1
          className="font-serif text-3xl md:text-5xl lg:text-6xl font-bold leading-tight mb-8"
          style={{
            color: "#ffd700",
            animation: "pulse-glow 3s ease-in-out infinite",
            lineHeight: 1.3,
          }}
        >
          {"You just made my world brighter \uD83C\uDF0D\u2728"}
        </h1>

        <div className="flex flex-col gap-4">
          <p
            className="font-sans text-lg md:text-xl leading-relaxed"
            style={{
              color: "#ffc0cb",
              animation: "fade-in-up 1.5s ease-out 0.3s both",
            }}
          >
            {"From this moment, every heartbeat whispers your name."}
          </p>

          <p
            className="font-sans text-lg md:text-xl leading-relaxed"
            style={{
              color: "#ffb6c1",
              animation: "fade-in-up 1.5s ease-out 0.6s both",
            }}
          >
            {"This is not just a YES\u2026"}
          </p>

          <p
            className="font-serif text-2xl md:text-3xl font-bold mt-2"
            style={{
              color: "#ffd700",
              animation: "fade-in-up 1.5s ease-out 0.9s both, pulse-glow 3s ease-in-out infinite 1.5s",
            }}
          >
            {"This is the beginning of our forever. \uD83D\uDC8D\u2764\uFE0F"}
          </p>
        </div>
      </div>

      {/* Share button */}
      <button
        type="button"
        onClick={handleShare}
        className="mt-10 flex items-center gap-2 px-8 py-4 rounded-full font-sans text-lg font-semibold transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
        style={{
          background: "linear-gradient(135deg, #ec486e 0%, #ff6b8a 50%, #ffd700 100%)",
          color: "#1a0a10",
          animation: "fade-in-up 1.5s ease-out 1.2s both, glow-ring 3s ease-in-out infinite 2s",
          boxShadow: "0 4px 20px rgba(236, 72, 110, 0.4)",
        }}
      >
        <Share2 size={20} />
        {"She/He Said YES! \uD83D\uDC9E"}
      </button>
    </div>
  )
}
