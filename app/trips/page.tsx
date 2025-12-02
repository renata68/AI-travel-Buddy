"use client"

import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import Image from "next/image"

const trips = [
  {
    id: 1,
    name: "Discover Rome",
    summary: "Experience the charm of ancient Rome and its timeless landmarks.",
    image: "rome-colosseum-architecture-history.jpg",
  },
  {
    id: 2,
    name: "Explore Paris",
    summary: "Fall in love with the City of Light and its romantic allure.",
    image: "paris-eiffel-tower-city-lights.jpg",
  },
  {
    id: 3,
    name: "Barcelona Vibes",
    summary: "Immerse yourself in Gaudí's architectural masterpieces.",
    image: "https://i.ibb.co/QSZ6Gcr/557537020-698441533318218-3530026988755237172-n.png",
  },
  {
    id: 4,
    name: "Prague Secrets",
    summary: "Wander through medieval streets and golden spires.",
    image: "prague-charles-bridge-castle.jpg",
  },
  {
    id: 5,
    name: "Santorini Sunset Escape",
    summary: "Watch breathtaking sunsets over the Aegean Sea.",
    image: "https://i.ibb.co/Q3XbZbPn/581988526-2263171574150034-5849253252332602973-n.png",
  },
  {
    id: 6,
    name: "Bali Island Retreat",
    summary: "Find peace in tropical temples and pristine beaches.",
    image: "https://i.ibb.co/4RrkXzNy/577445105-1161429319471118-451181822707507731-n.png",
  },
  {
    id: 7,
    name: "Maldives Dream",
    summary: "Live your dream with crystal-clear waters and luxury.",
    image: "maldives-tropical-islands-beach.jpg",
  },
  {
    id: 8,
    name: "Tuscany Cooking Escape",
    summary: "Discover Italian cuisine in rolling vineyards.",
    image: "https://i.ibb.co/d4PyRkYZ/568208732-24895379260088610-842456413189497690-n.png",
  },
  {
    id: 9,
    name: "Alpine Hiking Adventure",
    summary: "Conquer breathtaking mountain peaks and glaciers.",
    image: "https://i.ibb.co/r2F2KHh5/582009598-1566115517906376-6997648325240963286-n.png",
  },
  {
    id: 10,
    name: "Dolomites Trail Experience",
    summary: "Trek through UNESCO-listed mountain landscapes.",
    image: "https://i.ibb.co/XZSsLG3f/582080087-867414252294601-2619820491661219112-n.png",
  },
  {
    id: 11,
    name: "Norwegian Fjord Hike",
    summary: "Explore majestic fjords and Nordic wilderness.",
    image: "https://i.ibb.co/ymh0Grvt/576172698-1624842332015159-3407430606211102327-n.png",
  },
  {
    id: 12,
    name: "Moroccan Desert Journey",
    summary: "Experience vibrant souks and ancient desert traditions.",
    image: "morocco-sahara-desert-architecture.jpg",
  },
  {
    id: 13,
    name: "Iceland Fire and Ice",
    summary: "Witness otherworldly landscapes of fire and ice.",
    image: "https://i.ibb.co/cB8GcCf/576123543-1329360492265988-6473026773338057610-n.png",
  },
  {
    id: 14,
    name: "Costa Rica Jungle Adventure",
    summary: "Discover wildlife and rainforests in paradise.",
    image: "https://i.ibb.co/YTNj3KsX/576165117-697287926759142-2130740031640510585-n.png",
  },
  {
    id: 15,
    name: "New Zealand Extreme Adventure",
    summary: "Push your limits in the adventure capital of the world.",
    image: "new-zealand-landscape-mountains-lakes.jpg",
  },
]

export default function AllTripsPage() {
  return (
    <div
      className="min-h-screen w-full bg-gradient-to-br from-blue-700 via-indigo-500 to-fuchsia-400 text-white overflow-hidden relative"
    >
      {/* Header with back button */}
      <div className="container mx-auto px-4 pt-8 pb-12">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors mb-8 group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          Back
        </Link>

        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-3 text-pretty">🌍 All Trips</h1>
          <p className="text-lg md:text-xl text-white/80">Explore the world's most amazing destinations.</p>
        </div>
      </div>

      {/* Grid of trip cards */}
      <div className="container mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trips.map((trip) => (
            <div
              key={trip.id}
              className="group relative rounded-xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
              style={{
                background: "rgba(255, 255, 255, 0.08)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255, 255, 255, 0.15)",
              }}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                  background: "radial-gradient(circle at 50% 0%, rgba(255, 255, 255, 0.2), transparent)",
                }}
              />

              {/* Image container */}
              <div className="relative h-64 overflow-hidden bg-gradient-to-br from-purple-500 to-pink-500">
                <Image
                  src={trip.image || "/placeholder.svg"}
                  alt={trip.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>

              {/* Content section */}
              <div className="p-6 relative z-10">
                <h3 className="text-xl font-semibold text-white mb-2">{trip.name}</h3>
                <p className="text-white/70 text-sm mb-6 leading-relaxed">{trip.summary}</p>

                <button
                  className="w-full px-4 py-2 rounded-lg font-medium text-white transition-all duration-300 relative group/btn"
                  style={{
                    background: "linear-gradient(135deg, #00D4FF, #0099FF)",
                    boxShadow: "0 0 20px rgba(0, 212, 255, 0.5)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = "0 0 30px rgba(0, 212, 255, 0.😎"
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = "0 0 20px rgba(0, 212, 255, 0.5)"
                  }}
                >
                  View Trip
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
