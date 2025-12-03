"use client"

// import crypto from "crypto";
import type React from "react"
import { useEffect, useRef, useState } from "react"
import Link from "next/link";

type Message = {
  id: string
  role: "user" | "assistant"
  content: string
}

const WEBHOOK_URL = "https://ataner.app.n8n.cloud/webhook/travelchat2"

export default function Page() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: crypto.randomUUID(),
      role: "assistant",
      content: "Hey traveller! Tell me where you'd like to travel and I'll find you the perfect match for you.",
    },
  ])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const [showIntro, setShowIntro] = useState(true)
  const endRef = useRef<HTMLDivElement | null>(null)

  // nový stav pro popup
  const [showBookingPopup, setShowBookingPopup] = useState(false)

  // efekt, který spustí popup po 10 sekundách
  useEffect(() => {
    const lastMessage = messages[messages.length - 1]
    const hasUserMessage = messages.some((msg) => msg.role === "user")

    // Spustí popup jen pokud uživatel opravdu něco napsal
    if (hasUserMessage && lastMessage?.role === "assistant") {
      const timer = setTimeout(() => {
        setShowBookingPopup(true)
      }, 10000) // můžeš změnit na 5000, pokud chceš rychlejší reakci
      return () => clearTimeout(timer)
    }
  }, [messages])

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, loading])

  async function sendToBackend(userText: string): Promise<string> {
    const res = await fetch(WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: userText }),
    })

    if (res.ok) {
      const contentType = res.headers.get("content-type") || ""
      let replyText = ""

      try {
        if (contentType.includes("application/json")) {
          const j = await res.json()
          if (j.Trip && j.Destination && j.Type && j.Summary) {
            replyText = `${j.Trip}\nDestination: ${j.Destination}\nType: ${j.Type}\nSummary: ${j.Summary}`
          } else if (typeof j === "object" && j !== null) {
            replyText = Object.entries(j)
              .map(([key, value]) =>
                typeof value === "object" && value !== null
                  ? `${key}: ${JSON.stringify(value, null, 2)}`
                  : `${key}: ${value}`,
              )
              .join("\n")
          } else {
            replyText = String(j)
          }
        } else {
          replyText = await res.text()
          const cleanedText = replyText.replace(/^output:\s*/i, "").trim()
        }
      } catch (error) {
        replyText = "Received data could not be parsed correctly."
        console.error("Error parsing backend response:", error)
      }

      return replyText
    } else {
      const body = await res.text().catch(() => "")
      throw new Error(`Backend ${res.status}: ${body || "No details"}`)
    }
  }

  async function handleSend(e?: React.FormEvent) {
    e?.preventDefault()
    const userText = input.trim()
    if (!userText || loading) return

    setShowIntro(false)

    const userMsg: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content: userText,
    }
    setMessages((m) => [...m, userMsg])
    setInput("")
    setLoading(true)

    try {
      const reply = await sendToBackend(userText)
      const cleanedReply = reply
        .replace(/^output:\s*/i, "")
        .replace(/Trip\s*:/i, "<strong>Trip:</strong>")
        .replace(/Destination\s*:/i, "<br><br><strong>Destination:</strong>")
        .replace(/Type\s*:/i, "<br><br><strong>Type:</strong>")
        .replace(/Summary\s*:/i, "<br><br><strong>Summary:</strong>")
        .trim()
      setMessages((m) => [...m, { id: crypto.randomUUID(), role: "assistant", content: cleanedReply }])
    } catch (err: any) {
      const assistantMsg: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: "Connection error. Please try again.\n\n" + (err?.message ? `Details: ${err.message}` : ""),
      }
      setMessages((m) => [...m, assistantMsg])
    } finally {
      setLoading(false)
    }
  }

  const destinations = [
    { id: 1, name: "New Zealand", image: "/new-zealand-landscape-mountains-lakes.jpg" },
    { id: 2, name: "Morocco", image: "/morocco-sahara-desert-architecture.jpg" },
    { id: 3, name: "Maldives", image: "/maldives-tropical-islands-beach.jpg" },
    { id: 4, name: "Paris", image: "/paris-eiffel-tower-city-lights.jpg" },
    { id: 5, name: "Rome", image: "/rome-colosseum-architecture-history.jpg" },
    { id: 6, name: "Prague", image: "/prague-charles-bridge-castle.jpg" },
  ]

  return (
    <main className="min-h-screen w-full bg-gradient-to-br from-blue-700 via-indigo-500 to-fuchsia-400 text-white overflow-hidden relative">
      {/* Intro Overlay */}
      {showIntro && (
        <div className="absolute inset-0 flex items-center justify-center z-50 backdrop-blur-sm bg-black/20 animate-fade-in">
          <div className="text-center max-w-md px-6 animate-slide-up">
            <div className="mb-6 flex justify-center">
              <div className="relative">
                <div className="text-7xl animate-infinity-loop">✈</div>
              </div>
            </div>
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-200 via-purple-200 to-pink-200 bg-clip-text text-transparent">
              Welcome to your AI Travel Buddy
            </h2>
            <p className="text-lg text-blue-100 mb-8">Let's discover your next dream destination.</p>
            <button
              onClick={() => setShowIntro(false)}
              className="px-8 py-3 bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-full font-semibold transition-all border border-white/30"
            >
              Start Exploring
            </button>
          </div>
        </div>
      )}

      <div className="mx-auto max-w-3xl px-4 py-8 h-screen flex flex-col relative z-10">
        {/* Header */}
        <div className="mb-6 flex items-center justify-center gap-3">
          <div className="relative">
            <div className="text-3xl animate-infinity-loop animate-glow-pulse">✈</div>
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-200 via-purple-200 to-pink-200 bg-clip-text text-transparent">
            AI Travel Buddy
          </h1>
        </div>

        {/* Chat window - Glassmorphism */}
        <div className="flex-1 rounded-3xl backdrop-blur-md bg-white/10 border border-white/20 shadow-2xl overflow-hidden flex flex-col">
          {/* Messages container */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((m, i) => (
              <div key={i}>
                <div className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className="max-w-[70%] rounded-2xl px-5 py-4 text-sm loading-relaxed backdrop-blur-sm shadow-2xl overflow-hidden bg-white/10 border border-white/20"
                    dangerouslySetInnerHTML={{ __html: m.content }}
                  />
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start animate-slide-up">
                <div className="max-w-xs rounded-2xl px-5 py-4 bg-purple-400/30 border border-purple-300/40 text-blue-50 rounded-bl-sm backdrop-blur-sm">
                  <div className="flex gap-2">
                    <div className="w-2 h-2 bg-blue-100 rounded-full animate-bounce"></div>
                    <div
                      className="w-2 h-2 bg-blue-100 rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-blue-100 rounded-full animate-bounce"
                      style={{ animationDelay: "0.4s" }}
                    ></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Input area */}
          <form onSubmit={handleSend} className="border-t border-white/10 p-4 bg-white/5 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Tell me where you'd like to travel…"
                className="flex-1 rounded-full border border-white/30 bg-white/10 backdrop-blur-md px-5 py-3 text-sm text-white placeholder:text-white/50 outline-none focus:border-white/50 focus:ring-2 focus:ring-purple-300/50 transition-all"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="rounded-full bg-gradient-to-r from-purple-400 to-pink-400 hover:from-purple-500 hover:to-pink-500 px-6 py-3 text-sm font-semibold text-white shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                Send
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Left column */}
        <div className="absolute left-4 top-1/2 transform -translate-y-1/2 flex flex-col gap-5 hidden lg:flex">
          {destinations.slice(0, 3).map((dest, idx) => (
            <div key={dest.id} className="animate-float-vertical" style={{ animationDelay: `${idx * 0.6}s` }}>
              <div className="relative w-40 h-52 rounded-2xl overflow-hidden shadow-xl bg-gradient-to-br from-blue-400 to-purple-500 p-1">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-300 via-purple-400 to-pink-400 opacity-50 blur-sm"></div>
                <div className="relative w-full h-full rounded-2xl overflow-hidden bg-gradient-to-br from-blue-700 via-indigo-600 to-purple-700 flex flex-col items-center justify-center">
                  <img
                    src={dest.image || "/placeholder.svg"}
                    alt={dest.name}
                    className="w-full h-full object-cover opacity-90"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                    <p className="text-white font-semibold text-lg text-center">{dest.name}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right column */}
        <div className="absolute right-4 top-1/2 transform -translate-y-1/2 flex flex-col gap-5 hidden lg:flex">
          {destinations.slice(3, 6).map((dest, idx) => (
            <div key={dest.id} className="animate-float-vertical" style={{ animationDelay: `${(idx + 0.3) * 0.6}s` }}>
              <div className="relative w-40 h-52 rounded-2xl overflow-hidden shadow-xl bg-gradient-to-br from-blue-400 to-purple-500 p-1">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-300 via-purple-400 to-pink-400 opacity-50 blur-sm"></div>
                <div className="relative w-full h-full rounded-2xl overflow-hidden bg-gradient-to-br from-blue-700 via-indigo-600 to-purple-700 flex flex-col items-center justify-center">
                  <img
                    src={dest.image || "/placeholder.svg"}
                    alt={dest.name}
                    className="w-full h-full object-cover opacity-90"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                    <p className="text-white font-semibold text-lg text-center">{dest.name}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Booking Popup - Centered & Styled */}
      {showBookingPopup && (
        <div className="fixed inset-0 flex justify-center items-center bg-black/30 backdrop-blur-sm z-50 animate-fade-in">
          <div className="bg-gradient-to-r from-blue-400 to-purple-500 text-white p-6 rounded-2xl shadow-2xl max-w-sm text-center font-sans">
            <h3 className="text-lg font-semibold mb-3">Ready to book your trip?</h3>
            <p className="text-sm mb-5 opacity-90">Secure your spot and start your adventure now!</p>

            <button
              onClick={() => {
                window.open("https://www.example.com/booking", "_blank")
              }}
              className="bg-white text-purple-700 font-semibold px-5 py-2 rounded-lg transition transform hover:scale-105 hover:bg-pink-400 hover:text-white shadow-md"
            >
              Book this trip now
            </button>

            <button
              onClick={() => setShowBookingPopup(false)}
              className="block mt-4 text-sm text-white/70 hover:text-white transition"
            >
              Maybe later ✕
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes float-vertical {
          0%, 100% { transform: translateY(0px); opacity: 0.7; }
          50% { transform: translateY(-20px); opacity: 1; }
        }
        .animate-float-vertical {
          animation: float-vertical 4s ease-in-out infinite;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); opacity: 0.2; }
          50% { transform: translateY(-30px); opacity: 0.4; }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-in-out;
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-up {
          animation: slide-up 0.6s ease-in-out;
        }
      `}</style>
      {!showIntro && (
      <a
        href="/trips"
        className="fixed bottom-10 right-50 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white font-semibold px-6 py-3 rounded-full shadow-lg hover:scale-110 hover:shadow-xl transition-all duration-300 z-50"
      >
        🌍 See All Trips
      </a>
      )}
    </main>
  )
}
