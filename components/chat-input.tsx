"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Send } from "lucide-react"

interface ChatInputProps {
  onSendMessage: (message: string) => void
  isLoading: boolean
}

export default function ChatInput({ onSendMessage, isLoading }: ChatInputProps) {
  const [input, setInput] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (input.trim() && !isLoading) {
      onSendMessage(input)
      setInput("")
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="relative z-10 border-t border-border/30 bg-background/50 backdrop-blur-sm px-6 py-4"
    >
      <div className="max-w-2xl mx-auto flex gap-3">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about trips to Paris, relaxing beaches, mountain adventures..."
          disabled={isLoading}
          className="flex-1 bg-card border border-border rounded-full px-5 py-3 text-sm placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent disabled:opacity-50"
        />
        <Button
          type="submit"
          disabled={isLoading || !input.trim()}
          className="bg-primary hover:bg-accent text-primary-foreground rounded-full px-6 py-3 h-auto disabled:opacity-50 flex items-center gap-2"
        >
          <Send size={18} />
        </Button>
      </div>
    </form>
  )
}
