"use client"

import { useState } from "react"
import { MessageThread } from "@/components/communication/message-thread"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Search, Plus } from "lucide-react"
import { cn } from "@/lib/utils"
import type { MessageThread as MessageThreadType } from "@/lib/communication-types"

const mockThreads: MessageThreadType[] = [
  {
    id: "thread1",
    title: "KYC Document Review",
    type: "kyc",
    resourceId: "kyc-123",
    participants: [
      { userId: "admin1", name: "Sarah Johnson", role: "Admin", joinedAt: "2024-01-15T09:00:00Z", isActive: true },
      { userId: "user1", name: "John Doe", role: "Investor", joinedAt: "2024-01-15T09:00:00Z", isActive: true },
    ],
    isArchived: false,
    createdAt: "2024-01-15T09:00:00Z",
    updatedAt: "2024-01-15T11:00:00Z",
  },
  {
    id: "thread2",
    title: "Downtown Residences - Milestone Update",
    type: "milestone",
    resourceId: "milestone-456",
    participants: [
      { userId: "dev1", name: "Mike Chen", role: "Developer", joinedAt: "2024-01-14T10:00:00Z", isActive: true },
      { userId: "pm1", name: "Lisa Wang", role: "Property Manager", joinedAt: "2024-01-14T10:00:00Z", isActive: true },
      { userId: "admin1", name: "Sarah Johnson", role: "Admin", joinedAt: "2024-01-14T10:00:00Z", isActive: true },
    ],
    isArchived: false,
    createdAt: "2024-01-14T10:00:00Z",
    updatedAt: "2024-01-15T08:30:00Z",
  },
]

export default function MessagesPage() {
  const [threads] = useState<MessageThreadType[]>(mockThreads)
  const [selectedThread, setSelectedThread] = useState<MessageThreadType | null>(threads[0])
  const [searchTerm, setSearchTerm] = useState("")

  const filteredThreads = threads.filter(
    (thread) =>
      thread.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      thread.participants.some((p) => p.name.toLowerCase().includes(searchTerm.toLowerCase())),
  )

  const getThreadTypeColor = (type: string) => {
    switch (type) {
      case "kyc":
        return "bg-blue-100 text-blue-700"
      case "project":
        return "bg-emerald-100 text-emerald-700"
      case "milestone":
        return "bg-purple-100 text-purple-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  return (
    <div className="h-full flex gap-6">
      {/* Thread List */}
      <div className="w-80 flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold text-gray-900">Messages</h1>
          <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
            <Plus className="w-4 h-4 mr-2" />
            New
          </Button>
        </div>

        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="Search conversations..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>

        <div className="flex-1 space-y-2">
          {filteredThreads.map((thread) => (
            <Card
              key={thread.id}
              className={cn(
                "cursor-pointer transition-colors hover:bg-gray-50",
                selectedThread?.id === thread.id && "ring-2 ring-emerald-600 bg-emerald-50",
              )}
              onClick={() => setSelectedThread(thread)}
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-medium text-sm line-clamp-1">{thread.title}</h3>
                  <Badge className={cn("text-xs ml-2", getThreadTypeColor(thread.type))}>{thread.type}</Badge>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <span>{thread.participants.length} participants</span>
                  <span>•</span>
                  <span>{new Date(thread.updatedAt).toLocaleDateString()}</span>
                </div>
                <div className="flex -space-x-1 mt-2">
                  {thread.participants.slice(0, 3).map((participant) => (
                    <div
                      key={participant.userId}
                      className="w-6 h-6 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs font-medium"
                    >
                      {participant.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                  ))}
                  {thread.participants.length > 3 && (
                    <div className="w-6 h-6 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center text-xs text-gray-500">
                      +{thread.participants.length - 3}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Message Thread */}
      <div className="flex-1">
        {selectedThread ? (
          <MessageThread thread={selectedThread} currentUserId="user1" />
        ) : (
          <Card className="h-full flex items-center justify-center">
            <CardContent className="text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No conversation selected</h3>
              <p className="text-gray-500">Choose a conversation from the list to start messaging</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
