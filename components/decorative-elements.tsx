"use client"

export default function DecorativeElements() {
  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Top left - Tropical Island */}
      <div className="absolute top-20 left-10 opacity-20 text-6xl animate-float">🏝️</div>

      {/* Top right - Mountain */}
      <div className="absolute top-32 right-12 opacity-20 text-6xl animate-float" style={{ animationDelay: "2s" }}>
        ⛰️
      </div>

      {/* Bottom left accent - Subtle wave pattern */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-br from-primary/5 to-accent/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2"></div>

      {/* Bottom right accent */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-gradient-to-bl from-accent/5 to-primary/5 rounded-full blur-3xl translate-x-1/4 translate-y-1/3"></div>
    </div>
  )
}
