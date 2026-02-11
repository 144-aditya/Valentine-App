"use client"

export function GlowingBackground() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Deep romantic base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 20% 50%, rgba(180, 30, 60, 0.25) 0%, transparent 60%), " +
            "radial-gradient(ellipse at 80% 20%, rgba(220, 50, 80, 0.2) 0%, transparent 50%), " +
            "radial-gradient(ellipse at 50% 80%, rgba(200, 40, 70, 0.18) 0%, transparent 55%), " +
            "radial-gradient(ellipse at 70% 60%, rgba(255, 100, 130, 0.12) 0%, transparent 45%), " +
            "linear-gradient(180deg, hsl(340, 30%, 6%) 0%, hsl(340, 35%, 8%) 50%, hsl(340, 30%, 6%) 100%)",
          backgroundSize: "200% 200%",
          animation: "bg-shift 15s ease-in-out infinite",
        }}
      />
      {/* Pink glow orb top-left */}
      <div
        className="absolute -top-32 -left-32 w-96 h-96 rounded-full blur-3xl"
        style={{
          background: "radial-gradient(circle, rgba(236, 72, 110, 0.2) 0%, transparent 70%)",
          animation: "pulse-glow 6s ease-in-out infinite",
        }}
      />
      {/* Red glow orb bottom-right */}
      <div
        className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full blur-3xl"
        style={{
          background: "radial-gradient(circle, rgba(220, 38, 38, 0.18) 0%, transparent 70%)",
          animation: "pulse-glow 8s ease-in-out infinite 2s",
        }}
      />
      {/* Center soft glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-3xl"
        style={{
          background: "radial-gradient(circle, rgba(236, 72, 110, 0.08) 0%, transparent 70%)",
          animation: "pulse-glow 10s ease-in-out infinite 1s",
        }}
      />
    </div>
  )
}
