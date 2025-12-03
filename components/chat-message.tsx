import { Card } from "@/components/ui/card"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  tripData?: {
    tripname?: string
    destination?: string
    type?: string
    description?: string
    price?: string
  }
}

interface ChatMessageProps {
  message: Message
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === "user"

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="max-w-xs md:max-w-md bg-primary text-primary-foreground rounded-3xl rounded-tr-lg px-6 py-3">
          <p className="text-sm">{message.content}</p>
        </div>
      </div>
    )
  }

  // Assistant message with trip data
  if (message.tripData && message.tripData.tripname) {
    return (
      <div className="flex justify-start">
        <Card className="max-w-xs md:max-w-md bg-card border-border/50 shadow-lg">
          <div className="p-5">
            <div className="flex items-start gap-3 mb-4">
              <span className="text-2xl">✈️</span>
              <div className="flex-1">
                <h3 className="font-bold text-foreground text-lg">{message.tripData.tripname}</h3>
              </div>
            </div>

            <div className="space-y-2 text-sm text-foreground/80">
              {message.tripData.destination && (
                <div>
                  <span className="font-semibold text-foreground">Destination:</span> {message.tripData.destination}
                </div>
              )}
              {message.tripData.type && (
                <div>
                  <span className="font-semibold text-foreground">Type:</span> {message.tripData.type}
                </div>
              )}
              {message.tripData.description && (
                <div className="mt-3 pt-3 border-t border-border/30">
                  <p className="text-foreground/70">{message.tripData.description}</p>
                </div>
              )}
              {message.tripData.price && (
                <div className="mt-3 pt-3 border-t border-border/30">
                  <span className="font-bold text-primary text-base">{message.tripData.price}</span>
                </div>
              )}
            </div>
          </div>
        </Card>
      </div>
    )
  }

  // Regular assistant message
  return (
    <div className="flex justify-start">
      <div className="max-w-xs md:max-w-md bg-card border border-border/50 rounded-3xl rounded-tl-lg px-6 py-3 shadow-sm">
        <p className="text-sm text-foreground">{message.content}</p>
      </div>
    </div>
  )
}
