import type { Invitation, InvitationFormData } from "./invitation-types"
import { emailService } from "./email-service"

export class InvitationService {
  private static instance: InvitationService
  private invitations: Invitation[] = []

  static getInstance(): InvitationService {
    if (!InvitationService.instance) {
      InvitationService.instance = new InvitationService()
    }
    return InvitationService.instance
  }

  async createInvitation(
    inviterId: string,
    inviterName: string,
    inviterEmail: string,
    formData: InvitationFormData,
  ): Promise<Invitation> {
    const token = this.generateInvitationToken()
    const expiresAt = new Date()
    expiresAt.setDate(expiresAt.getDate() + 7) // 7 days expiry

    const invitation: Invitation = {
      id: Date.now().toString(),
      token,
      inviterId,
      inviterName,
      inviterEmail,
      inviteeEmail: formData.email,
      inviteeName: `${formData.firstName} ${formData.lastName}`,
      role: "property_manager",
      projectName: formData.projectName,
      status: "pending",
      createdAt: new Date(),
      expiresAt,
    }

    this.invitations.push(invitation)

    // Send invitation email
    await emailService.sendPropertyManagerInvitation({
      email: formData.email,
      firstName: formData.firstName,
      lastName: formData.lastName,
      developerName: inviterName,
      projectName: formData.projectName,
      invitationToken: token,
    })

    return invitation
  }

  async acceptInvitation(token: string): Promise<Invitation | null> {
    const invitation = this.invitations.find((inv) => inv.token === token)

    if (!invitation) {
      throw new Error("Invitation not found")
    }

    if (invitation.status !== "pending") {
      throw new Error("Invitation already processed")
    }

    if (new Date() > invitation.expiresAt) {
      invitation.status = "expired"
      throw new Error("Invitation has expired")
    }

    invitation.status = "accepted"
    invitation.acceptedAt = new Date()

    // Send acceptance notification to inviter
    await emailService.sendInvitationAcceptedEmail({
      email: invitation.inviterEmail,
      firstName: invitation.inviterName.split(" ")[0],
      lastName: invitation.inviterName.split(" ")[1] || "",
      managerName: invitation.inviteeName || "Property Manager",
    })

    return invitation
  }

  async declineInvitation(token: string): Promise<Invitation | null> {
    const invitation = this.invitations.find((inv) => inv.token === token)

    if (!invitation) {
      throw new Error("Invitation not found")
    }

    if (invitation.status !== "pending") {
      throw new Error("Invitation already processed")
    }

    invitation.status = "declined"
    invitation.declinedAt = new Date()

    return invitation
  }

  getInvitationByToken(token: string): Invitation | null {
    return this.invitations.find((inv) => inv.token === token) || null
  }

  getInvitationsByInviter(inviterId: string): Invitation[] {
    return this.invitations.filter((inv) => inv.inviterId === inviterId)
  }

  async resendInvitation(invitationId: string): Promise<boolean> {
    const invitation = this.invitations.find((inv) => inv.id === invitationId)

    if (!invitation || invitation.status !== "pending") {
      return false
    }

    // Extend expiry date
    invitation.expiresAt = new Date()
    invitation.expiresAt.setDate(invitation.expiresAt.getDate() + 7)

    // Resend email
    const [firstName, ...lastNameParts] = (invitation.inviteeName || "").split(" ")
    await emailService.sendPropertyManagerInvitation({
      email: invitation.inviteeEmail,
      firstName: firstName || "Property",
      lastName: lastNameParts.join(" ") || "Manager",
      developerName: invitation.inviterName,
      projectName: invitation.projectName,
      invitationToken: invitation.token,
    })

    return true
  }

  async cancelInvitation(invitationId: string): Promise<boolean> {
    const invitationIndex = this.invitations.findIndex((inv) => inv.id === invitationId)

    if (invitationIndex === -1) {
      return false
    }

    const invitation = this.invitations[invitationIndex]
    if (invitation.status !== "pending") {
      return false
    }

    invitation.status = "expired"
    return true
  }

  private generateInvitationToken(): string {
    return Math.random().toString(36).substring(2) + Date.now().toString(36)
  }
}

export const invitationService = InvitationService.getInstance()
