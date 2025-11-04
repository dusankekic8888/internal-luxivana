export type InvitationStatus = "pending" | "accepted" | "declined" | "expired"

export interface Invitation {
  id: string
  token: string
  inviterId: string
  inviterName: string
  inviterEmail: string
  inviteeEmail: string
  inviteeName?: string
  role: "property_manager"
  projectName?: string
  status: InvitationStatus
  createdAt: Date
  expiresAt: Date
  acceptedAt?: Date
  declinedAt?: Date
}

export interface TeamMember {
  id: string
  userId: string
  developerId: string
  role: "property_manager"
  firstName: string
  lastName: string
  email: string
  joinedAt: Date
  status: "active" | "inactive"
}

export interface InvitationFormData {
  email: string
  firstName: string
  lastName: string
  projectName?: string
  message?: string
}
