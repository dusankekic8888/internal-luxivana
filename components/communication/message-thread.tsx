"use client"

import { useState } from "react"
import { Send, Paperclip } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"
import type { Message, MessageThread } from "@/lib/communication-types"

interface MessageThreadProps {
  thread: MessageThread
  currentUserId: string
}

const mockMessages: Message[] = [
  {
    id: "1",
    threadId: "thread1",
    senderId: "admin1",
    senderName: "Sarah Johnson",
    senderRole: "Admin",
    content: "Your KYC documents have been reviewed. We need additional verification for your address proof.",
    createdAt: "2024-01-15T10:00:00Z",
    isEdited: false,
  },
  {
    id: "2",
    threadId: "thread1",
    senderId: "user1",
    senderName: "John Doe",
    senderRole: "Investor",
    content: "I've uploaded a recent utility bill. Please let me know if you need anything else.",
    createdAt: "2024-01-15T10:30:00Z",
    isEdited: false,
  },
  {
    id: "3",
    threadId: "thread1",
    senderId: "admin1",
    senderName: "Sarah Johnson",
    senderRole: "Admin",
    content: "Perfect! The utility bill looks good. Your KYC verification is now complete.",
    createdAt: "2024-01-15T11:00:00Z",
    isEdited: false,
  },
]

export function MessageThreadComponent({ thread, currentUserId }: MessageThreadProps) {
  const [messages, setMessages] = useState<Message[]>(mockMessages)
  const [newMessage, setNewMessage] = useState("")
  const [isSending, setIsSending] = useState(false)

  const handleSendMessage = async () => {
    if (!newMessage.trim()) return

    setIsSending(true)

    const message: Message = {
      id: Date.now().toString(),
      threadId: thread.id,
      senderId: currentUserId,
      senderName: "Current User",
      senderRole: "User",
      content: newMessage.trim(),
      createdAt: new Date().toISOString(),
      isEdited: false,
    }

    setMessages((prev) => [...prev, message])
    setNewMessage("")
    setIsSending(false)
  }

  const formatMessageTime = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const getRoleColor = (role: string) => {
    switch (role.toLowerCase()) {
      case "admin":
        return "bg-red-100 text-red-700"
      case "developer":
        return "bg-blue-100 text-blue-700"
      case "property_manager":
        return "bg-purple-100 text-purple-700"
      case "investor":
        return "bg-emerald-100 text-emerald-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">{thread.title}</CardTitle>
          <Badge variant="outline" className="capitalize">
            {thread.type}
          </Badge>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">{thread.participants.length} participants</span>
          <div className="flex -space-x-2">
            {thread.participants.slice(0, 3).map((participant) => (
              <Avatar key={participant.userId} className="w-6 h-6 border-2 border-white">
                <AvatarFallback className="text-xs">
                  {participant.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
            ))}
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col p-0">
        <ScrollArea className="flex-1 px-6">
          <div className="space-y-4 pb-4">
            {messages.map((message) => {
              const isCurrentUser = message.senderId === currentUserId
              return (
                <div key={message.id} className={cn("flex gap-3", isCurrentUser && "flex-row-reverse")}>
                  <Avatar className="w-8 h-8">
                    <AvatarFallback className="text-xs">
                      {message.senderName
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className={cn("flex-1 max-w-xs", isCurrentUser && "text-right")}>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-medium">{message.senderName}</span>
                      <Badge className={cn("text-xs", getRoleColor(message.senderRole))}>{message.senderRole}</Badge>
                    </div>
                    <div
                      className={cn(
                        "p-3 rounded-lg text-sm",
                        isCurrentUser ? "bg-emerald-600 text-white" : "bg-gray-100 text-gray-900",
                      )}
                    >
                      {message.content}
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-gray-400">{formatMessageTime(message.createdAt)}</span>
                      {message.isEdited && <span className="text-xs text-gray-400">(edited)</span>}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </ScrollArea>

        <div className="p-6 border-t">
          <div className="flex items-end gap-2">
            <div className="flex-1">
              <Textarea
                placeholder="Type your message..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault()
                    handleSendMessage()
                  }
                }}
                className="min-h-[60px] resize-none"
              />
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm">
                <Paperclip className="w-4 h-4" />
              </Button>
              <Button
                onClick={handleSendMessage}
                disabled={!newMessage.trim() || isSending}
                className="bg-emerald-600 hover:bg-emerald-700"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export { MessageThreadComponent as MessageThread }
