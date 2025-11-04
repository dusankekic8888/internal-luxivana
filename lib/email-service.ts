import { emailTemplates, type EmailData } from "./email-templates"

export interface EmailOptions {
  to: string
  template: keyof typeof emailTemplates
  data: EmailData
}

export class EmailService {
  private static instance: EmailService
  private emailQueue: EmailOptions[] = []

  static getInstance(): EmailService {
    if (!EmailService.instance) {
      EmailService.instance = new EmailService()
    }
    return EmailService.instance
  }

  async sendEmail(options: EmailOptions): Promise<boolean> {
    try {
      const template = emailTemplates[options.template](options.data)

      // In a real implementation, you would integrate with an email service like:
      // - SendGrid
      // - AWS SES
      // - Mailgun
      // - Resend

      console.log("[v0] Email would be sent:", {
        to: options.to,
        subject: template.subject,
        template: options.template,
        data: options.data,
      })

      // Simulate email sending delay
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Add to queue for admin tracking
      this.emailQueue.push({
        ...options,
        data: {
          ...options.data,
          sentAt: new Date().toISOString(),
        },
      })

      return true
    } catch (error) {
      console.error("[v0] Failed to send email:", error)
      return false
    }
  }

  async sendWelcomeEmail(userData: { email: string; firstName: string; lastName: string }): Promise<boolean> {
    return this.sendEmail({
      to: userData.email,
      template: "welcome",
      data: {
        ...userData,
        verificationUrl: `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/verify-email?token=mock-token`,
      },
    })
  }

  async sendKYCSubmittedEmail(userData: { email: string; firstName: string; lastName: string }): Promise<boolean> {
    return this.sendEmail({
      to: userData.email,
      template: "kycSubmitted",
      data: userData,
    })
  }

  async sendKYCApprovedEmail(userData: { email: string; firstName: string; lastName: string }): Promise<boolean> {
    return this.sendEmail({
      to: userData.email,
      template: "kycApproved",
      data: {
        ...userData,
        dashboardUrl: `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/dashboard`,
      },
    })
  }

  async sendKYCRejectedEmail(userData: {
    email: string
    firstName: string
    lastName: string
    rejectionReason: string
  }): Promise<boolean> {
    return this.sendEmail({
      to: userData.email,
      template: "kycRejected",
      data: {
        ...userData,
        resubmitUrl: `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/kyc`,
      },
    })
  }

  async sendPropertyManagerInvitation(invitationData: {
    email: string
    firstName: string
    lastName: string
    developerName: string
    projectName?: string
    invitationToken: string
  }): Promise<boolean> {
    return this.sendEmail({
      to: invitationData.email,
      template: "propertyManagerInvitation",
      data: {
        ...invitationData,
        acceptUrl: `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/accept-invitation?token=${invitationData.invitationToken}`,
      },
    })
  }

  async sendInvitationAcceptedEmail(notificationData: {
    email: string
    firstName: string
    lastName: string
    managerName: string
  }): Promise<boolean> {
    return this.sendEmail({
      to: notificationData.email,
      template: "invitationAccepted",
      data: {
        ...notificationData,
        teamUrl: `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/team`,
      },
    })
  }

  getEmailQueue(): EmailOptions[] {
    return [...this.emailQueue]
  }

  clearEmailQueue(): void {
    this.emailQueue = []
  }
}

export const emailService = EmailService.getInstance()
