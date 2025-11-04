export interface Notification {
  id: string
  userId: string
  type: "info" | "success" | "warning" | "error"
  category: "kyc" | "project" | "milestone" | "approval" | "financial" | "system"
  title: string
  message: string
  actionUrl?: string
  actionLabel?: string
  isRead: boolean
  createdAt: string
  expiresAt?: string
}

export interface Message {
  id: string
  threadId: string
  senderId: string
  senderName: string
  senderRole: string
  content: string
  attachments?: MessageAttachment[]
  createdAt: string
  isEdited: boolean
  editedAt?: string
}

export interface MessageThread {
  id: string
  title: string
  type: "project" | "milestone" | "kyc" | "general"
  resourceId?: string
  participants: ThreadParticipant[]
  lastMessage?: Message
  isArchived: boolean
  createdAt: string
  updatedAt: string
}

export interface ThreadParticipant {
  userId: string
  name: string
  role: string
  joinedAt: string
  isActive: boolean
}

export interface MessageAttachment {
  id: string
  name: string
  url: string
  type: string
  size: number
}

export interface NotificationPreferences {
  userId: string
  emailNotifications: {
    kyc: boolean
    projects: boolean
    milestones: boolean
    approvals: boolean
    financial: boolean
    system: boolean
  }
  inAppNotifications: {
    kyc: boolean
    projects: boolean
    milestones: boolean
    approvals: boolean
    financial: boolean
    system: boolean
  }
  frequency: "immediate" | "daily" | "weekly"
}
