export interface EmailTemplate {
  subject: string
  html: string
  text: string
}

export interface TemplateData {
  recipientName?: string
  recipientEmail?: string
  firstName?: string
  lastName?: string
  projectName?: string
  amount?: string
  platformName?: string
  verificationUrl?: string
  dashboardUrl?: string
  rejectionReason?: string
  developerName?: string
  managerName?: string
  acceptUrl?: string
  teamUrl?: string
  resubmitUrl?: string
  meetingUrl?: string
  meetingDate?: string
  meetingTime?: string
  transactionId?: string
  completionDate?: string
  quarter?: string
  year?: string
  distributionAmount?: string
  reinvestmentAmount?: string
  updateSummary?: string
  milestoneTitle?: string
  paymentDueDate?: string
  [key: string]: any
}

export type EmailTemplateCategory = 
  | "authentication" 
  | "kyc" 
  | "invitations" 
  | "investment" 
  | "payment" 
  | "project_updates" 
  | "meetings" 
  | "distributions" 
  | "milestones" 
  | "communications" 
  | "admin"
  | "all"

export interface EmailTemplateDefinition {
  id: string
  name: string
  description: string
  category: EmailTemplateCategory
  variables: string[]
  tags: string[]
  status: "active" | "draft" | "deprecated"
  lastUpdated: string
  generator: (data: TemplateData) => EmailTemplate
}

const formatCurrency = (amount: string | number) => {
  const num = typeof amount === 'string' ? parseFloat(amount) : amount
  return new Intl.NumberFormat('en-AU', {
    style: 'currency',
    currency: 'AUD',
    minimumFractionDigits: 0
  }).format(num || 0)
}

const baseEmailStyle = `
  <style>
    body { 
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; 
      line-height: 1.6; 
      color: #374151; 
      margin: 0; 
      padding: 0; 
      background-color: #f9fafb; 
    }
    .container { 
      max-width: 600px; 
      margin: 0 auto; 
      padding: 20px; 
    }
    .header { 
      background: linear-gradient(135deg, #000000 0%, #333333 100%); 
      color: white; 
      padding: 30px 20px; 
      text-align: center; 
      border-radius: 12px 12px 0 0; 
    }
    .content { 
      background: #ffffff; 
      padding: 30px 20px; 
      border: 1px solid #e5e7eb; 
      border-radius: 0 0 12px 12px; 
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1); 
    }
    .footer { 
      background: #f9fafb; 
      padding: 20px; 
      text-align: center; 
      border-radius: 0 0 8px 8px; 
      font-size: 14px; 
      color: #6b7280; 
      border-top: 1px solid #e5e7eb; 
      margin-top: 20px; 
    }
    .button { 
      display: inline-block; 
      background: #000000; 
      color: white !important; 
      padding: 12px 24px; 
      text-decoration: none; 
      border-radius: 6px; 
      font-weight: 600; 
      margin: 10px 0; 
    }
    .highlight { 
      background: #f0f9ff; 
      padding: 15px; 
      border-radius: 6px; 
      border-left: 4px solid #000000; 
      margin: 20px 0; 
    }
    .success-box { 
      background: #f0fdf4; 
      padding: 15px; 
      border-radius: 6px; 
      border-left: 4px solid #10b981; 
      margin: 20px 0; 
    }
    .warning-box { 
      background: #fef2f2; 
      padding: 15px; 
      border-radius: 6px; 
      border-left: 4px solid #ef4444; 
      margin: 20px 0; 
    }
    .info-box { 
      background: #fffbeb; 
      padding: 15px; 
      border-radius: 6px; 
      border-left: 4px solid #f59e0b; 
      margin: 20px 0; 
    }
    .metric-card { 
      background: #f8fafc; 
      padding: 20px; 
      border-radius: 8px; 
      border: 1px solid #e2e8f0; 
      margin: 10px; 
      text-align: center; 
      display: inline-block; 
      width: 200px; 
    }
    .metric-value { 
      font-size: 24px; 
      font-weight: 700; 
      color: #059669; 
    }
    .metric-label { 
      font-size: 14px; 
      color: #6b7280; 
      text-transform: uppercase; 
    }
  </style>
`

export const allEmailTemplates: EmailTemplateDefinition[] = [
  // AUTHENTICATION TEMPLATES
  {
    id: "welcome",
    name: "Welcome Email",
    description: "Welcome new users to the platform with onboarding instructions",
    category: "authentication",
    variables: ["firstName", "lastName", "verificationUrl", "platformName"],
    tags: ["welcome", "onboarding", "verification"],
    status: "active",
    lastUpdated: "2024-10-29",
    generator: (data: TemplateData): EmailTemplate => ({
      subject: `Welcome to ${data.platformName || 'Luxivana'}, ${data.firstName}!`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            ${baseEmailStyle}
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>Welcome to ${data.platformName || 'Luxivana'}</h1>
                <p>Your professional investment journey starts here</p>
              </div>
              <div class="content">
                <h2>Hello ${data.firstName} ${data.lastName},</h2>
                <p>Welcome to our professional property investment platform! We're excited to have you join our community of verified investment professionals.</p>
                
                <div class="highlight">
                  <h3>Next Steps:</h3>
                  <ol>
                    <li>Verify your email address by clicking the button below</li>
                    <li>Complete your KYC documentation</li>
                    <li>Start accessing platform features</li>
                  </ol>
                </div>
                
                <p style="text-align: center; margin: 30px 0;">
                  <a href="${data.verificationUrl}" class="button">Verify Email Address</a>
                </p>
                
                <p>If you have any questions, our support team is here to help.</p>
                <p>Best regards,<br>The ${data.platformName || 'Luxivana'} Team</p>
              </div>
              <div class="footer">
                <p>© 2024 ${data.platformName || 'Luxivana'}. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `Welcome to ${data.platformName || 'Luxivana'}, ${data.firstName}!\n\nWe're excited to have you join our community. Please verify your email address: ${data.verificationUrl}\n\nBest regards,\nThe ${data.platformName || 'Luxivana'} Team`
    })
  },

  {
    id: "email_verification",
    name: "Email Verification",
    description: "Email verification link for new registrations",
    category: "authentication",
    variables: ["firstName", "verificationUrl"],
    tags: ["verification", "security"],
    status: "active",
    lastUpdated: "2024-10-29",
    generator: (data: TemplateData): EmailTemplate => ({
      subject: "Verify Your Email Address",
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            ${baseEmailStyle}
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>Email Verification</h1>
              </div>
              <div class="content">
                <h2>Hello ${data.firstName},</h2>
                <p>Please verify your email address to complete your account setup.</p>
                
                <p style="text-align: center; margin: 30px 0;">
                  <a href="${data.verificationUrl}" class="button">Verify Email Address</a>
                </p>
                
                <p><small>This link will expire in 24 hours. If you didn't create an account, please ignore this email.</small></p>
              </div>
              <div class="footer">
                <p>© 2024 Luxivana. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `Please verify your email address: ${data.verificationUrl}`
    })
  },

  {
    id: "password_reset",
    name: "Password Reset",
    description: "Password reset instructions and secure link",
    category: "authentication",
    variables: ["firstName", "verificationUrl"],
    tags: ["password", "security", "reset"],
    status: "active",
    lastUpdated: "2024-10-29",
    generator: (data: TemplateData): EmailTemplate => ({
      subject: "Reset Your Password",
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            ${baseEmailStyle}
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>Password Reset Request</h1>
              </div>
              <div class="content">
                <h2>Hello ${data.firstName},</h2>
                <p>We received a request to reset your password. Click the button below to create a new password:</p>
                
                <p style="text-align: center; margin: 30px 0;">
                  <a href="${data.verificationUrl}" class="button">Reset Password</a>
                </p>
                
                <p><small>This link will expire in 1 hour. If you didn't request this reset, please ignore this email.</small></p>
              </div>
              <div class="footer">
                <p>© 2024 Luxivana. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `Reset your password: ${data.verificationUrl}`
    })
  },

  // KYC TEMPLATES
  {
    id: "kyc_submitted",
    name: "KYC Documents Submitted",
    description: "Confirmation that KYC documents have been received and are under review",
    category: "kyc",
    variables: ["firstName"],
    tags: ["kyc", "compliance", "verification"],
    status: "active",
    lastUpdated: "2024-10-29",
    generator: (data: TemplateData): EmailTemplate => ({
      subject: "KYC Documents Submitted Successfully",
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            ${baseEmailStyle}
          </head>
          <body>
            <div class="container">
              <div class="header" style="background: #f59e0b;">
                <h1>Documents Under Review</h1>
              </div>
              <div class="content">
                <h2>Hello ${data.firstName},</h2>
                <p>Thank you for submitting your KYC documents. We have received your submission and our team is now reviewing your information.</p>
                
                <div class="info-box">
                  <h3>What happens next?</h3>
                  <ul>
                    <li>Our compliance team will review your documents within 2-3 business days</li>
                    <li>You'll receive an email notification once the review is complete</li>
                    <li>If additional information is needed, we'll contact you directly</li>
                  </ul>
                </div>
                
                <p>You can check your verification status anytime by logging into your account.</p>
                <p>Thank you for your patience.</p>
                
                <p>Best regards,<br>The Luxivana Team</p>
              </div>
              <div class="footer">
                <p>© 2024 Luxivana. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `Hello ${data.firstName},\n\nYour KYC documents have been submitted and are under review. We'll notify you once the review is complete.\n\nBest regards,\nThe Luxivana Team`
    })
  },

  {
    id: "kyc_approved",
    name: "KYC Verification Complete",
    description: "Notification that KYC verification has been successfully completed",
    category: "kyc",
    variables: ["firstName", "dashboardUrl"],
    tags: ["kyc", "approval", "verification", "success"],
    status: "active",
    lastUpdated: "2024-10-29",
    generator: (data: TemplateData): EmailTemplate => ({
      subject: "Congratulations! Your KYC Verification is Complete",
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            ${baseEmailStyle}
          </head>
          <body>
            <div class="container">
              <div class="header" style="background: #10b981;">
                <h1>🎉 Verification Complete!</h1>
              </div>
              <div class="content">
                <h2>Congratulations ${data.firstName}!</h2>
                <p>Your KYC verification has been successfully completed. You now have full access to all platform features.</p>
                
                <div class="success-box">
                  <h3>You can now:</h3>
                  <ul>
                    <li>Access all investment opportunities</li>
                    <li>Participate in property developments</li>
                    <li>Connect with verified professionals</li>
                    <li>Manage your investment portfolio</li>
                  </ul>
                </div>
                
                <p style="text-align: center; margin: 30px 0;">
                  <a href="${data.dashboardUrl}" class="button" style="background: #10b981;">Access Your Dashboard</a>
                </p>
                
                <p>Welcome to the verified community!</p>
                
                <p>Best regards,<br>The Luxivana Team</p>
              </div>
              <div class="footer">
                <p>© 2024 Luxivana. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `Congratulations ${data.firstName}! Your KYC verification is complete. Access your dashboard: ${data.dashboardUrl}`
    })
  },

  {
    id: "kyc_rejected",
    name: "KYC Documents Need Review",
    description: "Notification that KYC documents require additional information or corrections",
    category: "kyc",
    variables: ["firstName", "rejectionReason", "resubmitUrl"],
    tags: ["kyc", "rejection", "resubmission"],
    status: "active",
    lastUpdated: "2024-10-29",
    generator: (data: TemplateData): EmailTemplate => ({
      subject: "KYC Document Review - Action Required",
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            ${baseEmailStyle}
          </head>
          <body>
            <div class="container">
              <div class="header" style="background: #ef4444;">
                <h1>Document Review Required</h1>
              </div>
              <div class="content">
                <h2>Hello ${data.firstName},</h2>
                <p>We've reviewed your KYC documents and need some additional information to complete your verification.</p>
                
                <div class="warning-box">
                  <h3>Reason for Review:</h3>
                  <p><strong>${data.rejectionReason}</strong></p>
                </div>
                
                <p>Please review the feedback above and resubmit your documents with the necessary corrections.</p>
                
                <p style="text-align: center; margin: 30px 0;">
                  <a href="${data.resubmitUrl}" class="button" style="background: #dc2626;">Resubmit Documents</a>
                </p>
                
                <p>If you have any questions, please don't hesitate to contact our support team.</p>
                
                <p>Best regards,<br>The Luxivana Team</p>
              </div>
              <div class="footer">
                <p>© 2024 Luxivana. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `Hello ${data.firstName},\n\nYour KYC documents need review. Reason: ${data.rejectionReason}\n\nPlease resubmit: ${data.resubmitUrl}`
    })
  },

  {
    id: "kyc_expiry_warning",
    name: "KYC Document Expiry Warning",
    description: "Warning that KYC documents are approaching expiry date",
    category: "kyc",
    variables: ["firstName", "resubmitUrl"],
    tags: ["kyc", "expiry", "renewal"],
    status: "active",
    lastUpdated: "2024-10-29",
    generator: (data: TemplateData): EmailTemplate => ({
      subject: "KYC Documents Expiring Soon - Action Required",
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            ${baseEmailStyle}
          </head>
          <body>
            <div class="container">
              <div class="header" style="background: #f59e0b;">
                <h1>Document Renewal Required</h1>
              </div>
              <div class="content">
                <h2>Hello ${data.firstName},</h2>
                <p>Your KYC documents are approaching their expiry date and need to be renewed to maintain your verified status.</p>
                
                <div class="info-box">
                  <h3>Important:</h3>
                  <ul>
                    <li>Your documents will expire in 30 days</li>
                    <li>Please upload updated documents to avoid service interruption</li>
                    <li>All previously uploaded documents will need to be refreshed</li>
                  </ul>
                </div>
                
                <p style="text-align: center; margin: 30px 0;">
                  <a href="${data.resubmitUrl}" class="button" style="background: #f59e0b;">Update Documents</a>
                </p>
                
                <p>Best regards,<br>The Luxivana Team</p>
              </div>
              <div class="footer">
                <p>© 2024 Luxivana. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `Hello ${data.firstName},\n\nYour KYC documents are expiring soon. Please update them: ${data.resubmitUrl}`
    })
  },

  // INVITATION TEMPLATES
  {
    id: "property_manager_invitation",
    name: "Property Manager Invitation",
    description: "Invitation for property managers to join a developer's team",
    category: "invitations",
    variables: ["firstName", "developerName", "projectName", "acceptUrl"],
    tags: ["invitation", "property-manager", "team"],
    status: "active",
    lastUpdated: "2024-10-29",
    generator: (data: TemplateData): EmailTemplate => ({
      subject: `You've been invited to join ${data.developerName}'s team`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            ${baseEmailStyle}
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>Team Invitation</h1>
              </div>
              <div class="content">
                <h2>Hello ${data.firstName},</h2>
                <p>You've been invited to join Luxivana as a Property Manager for <strong>${data.developerName}</strong>.</p>
                
                <div class="highlight">
                  <h3>Invitation Details:</h3>
                  <ul>
                    <li><strong>Developer:</strong> ${data.developerName}</li>
                    <li><strong>Role:</strong> Property Manager</li>
                    <li><strong>Project:</strong> ${data.projectName || "Multiple Projects"}</li>
                  </ul>
                </div>
                
                <p>As a Property Manager, you'll be able to:</p>
                <ul>
                  <li>Manage property listings and details</li>
                  <li>Coordinate with investors and developers</li>
                  <li>Access project management tools</li>
                  <li>Generate reports and analytics</li>
                </ul>
                
                <p style="text-align: center; margin: 30px 0;">
                  <a href="${data.acceptUrl}" class="button">Accept Invitation</a>
                </p>
                
                <p><small>This invitation will expire in 7 days. If you didn't expect this invitation, please ignore this email.</small></p>
                
                <p>Best regards,<br>The Luxivana Team</p>
              </div>
              <div class="footer">
                <p>© 2024 Luxivana. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `You've been invited to join ${data.developerName}'s team as a Property Manager. Accept invitation: ${data.acceptUrl}`
    })
  },

  {
    id: "invitation_accepted",
    name: "Invitation Accepted Notification",
    description: "Notification to the inviter that their invitation was accepted",
    category: "invitations",
    variables: ["firstName", "managerName", "teamUrl"],
    tags: ["invitation", "acceptance", "notification"],
    status: "active",
    lastUpdated: "2024-10-29",
    generator: (data: TemplateData): EmailTemplate => ({
      subject: `${data.managerName} has accepted your invitation`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            ${baseEmailStyle}
          </head>
          <body>
            <div class="container">
              <div class="header" style="background: #10b981;">
                <h1>Invitation Accepted!</h1>
              </div>
              <div class="content">
                <h2>Great news, ${data.firstName}!</h2>
                <p><strong>${data.managerName}</strong> has accepted your invitation to join your team as a Property Manager.</p>
                
                <div class="success-box">
                  <h3>Next Steps:</h3>
                  <ul>
                    <li>Set up project access and permissions</li>
                    <li>Schedule an onboarding call</li>
                    <li>Share project documentation</li>
                    <li>Begin collaboration</li>
                  </ul>
                </div>
                
                <p style="text-align: center; margin: 30px 0;">
                  <a href="${data.teamUrl}" class="button" style="background: #10b981;">Manage Team</a>
                </p>
                
                <p>You can now collaborate effectively on your projects!</p>
                
                <p>Best regards,<br>The Luxivana Team</p>
              </div>
              <div class="footer">
                <p>© 2024 Luxivana. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `${data.managerName} has accepted your invitation to join your team. Manage team: ${data.teamUrl}`
    })
  },

  {
    id: "investor_invitation",
    name: "Investor Invitation",
    description: "Invitation for investors to join an investment opportunity",
    category: "invitations",
    variables: ["firstName", "projectName", "developerName", "acceptUrl"],
    tags: ["invitation", "investor", "opportunity"],
    status: "active",
    lastUpdated: "2024-10-29",
    generator: (data: TemplateData): EmailTemplate => ({
      subject: `Exclusive Investment Opportunity - ${data.projectName}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            ${baseEmailStyle}
          </head>
          <body>
            <div class="container">
              <div class="header" style="background: #059669;">
                <h1>Investment Opportunity</h1>
              </div>
              <div class="content">
                <h2>Hello ${data.firstName},</h2>
                <p>You've been personally invited to participate in an exclusive investment opportunity for <strong>${data.projectName}</strong> by ${data.developerName}.</p>
                
                <div class="highlight">
                  <h3>Investment Highlights:</h3>
                  <ul>
                    <li>Premium development project</li>
                    <li>Experienced development team</li>
                    <li>Competitive returns expected</li>
                    <li>Limited availability</li>
                  </ul>
                </div>
                
                <p style="text-align: center; margin: 30px 0;">
                  <a href="${data.acceptUrl}" class="button" style="background: #059669;">View Investment Details</a>
                </p>
                
                <p><small>This exclusive invitation expires in 72 hours.</small></p>
                
                <p>Best regards,<br>The Luxivana Team</p>
              </div>
              <div class="footer">
                <p>© 2024 Luxivana. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `You've been invited to invest in ${data.projectName}. View details: ${data.acceptUrl}`
    })
  },

  // INVESTMENT TEMPLATES
  {
    id: "investment_request_received",
    name: "Investment Request Received",
    description: "Confirmation that an investment request has been received and is being processed",
    category: "investment",
    variables: ["firstName", "projectName", "amount"],
    tags: ["investment", "confirmation", "processing"],
    status: "active",
    lastUpdated: "2024-10-29",
    generator: (data: TemplateData): EmailTemplate => ({
      subject: `Investment Request Received - ${data.projectName}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            ${baseEmailStyle}
          </head>
          <body>
            <div class="container">
              <div class="header" style="background: #f59e0b;">
                <h1>Investment Request Received</h1>
              </div>
              <div class="content">
                <h2>Hello ${data.firstName},</h2>
                <p>We have received your investment request for <strong>${data.projectName}</strong>.</p>
                
                <div class="info-box">
                  <h3>Investment Details:</h3>
                  <ul>
                    <li><strong>Project:</strong> ${data.projectName}</li>
                    <li><strong>Investment Amount:</strong> ${formatCurrency(data.amount || '0')}</li>
                    <li><strong>Status:</strong> Under Review</li>
                    <li><strong>Reference:</strong> INV-${Date.now().toString().slice(-6)}</li>
                  </ul>
                </div>
                
                <p>Your investment is currently being processed and will be reviewed for approval within 1-2 business days.</p>
                <p>You will receive a confirmation email once your investment has been approved and allocated.</p>
                
                <p>Best regards,<br>The Luxivana Team</p>
              </div>
              <div class="footer">
                <p>© 2024 Luxivana. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `Your investment request for ${data.projectName} (${formatCurrency(data.amount || '0')}) has been received and is under review.`
    })
  },

  {
    id: "investment_approved",
    name: "Investment Approved",
    description: "Notification that an investment has been approved and allocated",
    category: "investment",
    variables: ["firstName", "projectName", "amount", "dashboardUrl"],
    tags: ["investment", "approval", "success"],
    status: "active",
    lastUpdated: "2024-10-29",
    generator: (data: TemplateData): EmailTemplate => ({
      subject: `Investment Approved - ${data.projectName}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            ${baseEmailStyle}
          </head>
          <body>
            <div class="container">
              <div class="header" style="background: #10b981;">
                <h1>🎉 Investment Approved!</h1>
              </div>
              <div class="content">
                <h2>Congratulations ${data.firstName}!</h2>
                <p>Your investment in <strong>${data.projectName}</strong> has been approved and allocated.</p>
                
                <div class="success-box">
                  <h3>Investment Summary:</h3>
                  <ul>
                    <li><strong>Project:</strong> ${data.projectName}</li>
                    <li><strong>Amount Invested:</strong> ${formatCurrency(data.amount || '0')}</li>
                    <li><strong>Status:</strong> Active</li>
                    <li><strong>Certificate Number:</strong> CERT-${Date.now().toString().slice(-8)}</li>
                  </ul>
                </div>
                
                <p>You can download your investment certificate and view detailed project information from your investor dashboard.</p>
                
                <p style="text-align: center; margin: 30px 0;">
                  <a href="${data.dashboardUrl}" class="button" style="background: #10b981;">View Investment Dashboard</a>
                </p>
                
                <p>Welcome to your investment journey!</p>
                
                <p>Best regards,<br>The Luxivana Team</p>
              </div>
              <div class="footer">
                <p>© 2024 Luxivana. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `Congratulations! Your investment in ${data.projectName} (${formatCurrency(data.amount || '0')}) has been approved. View dashboard: ${data.dashboardUrl}`
    })
  },

  {
    id: "investment_rejected",
    name: "Investment Request Declined",
    description: "Notification that an investment request could not be approved",
    category: "investment",
    variables: ["firstName", "projectName", "amount", "rejectionReason"],
    tags: ["investment", "rejection", "refund"],
    status: "active",
    lastUpdated: "2024-10-29",
    generator: (data: TemplateData): EmailTemplate => ({
      subject: `Investment Update - ${data.projectName}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            ${baseEmailStyle}
          </head>
          <body>
            <div class="container">
              <div class="header" style="background: #ef4444;">
                <h1>Investment Update</h1>
              </div>
              <div class="content">
                <h2>Hello ${data.firstName},</h2>
                <p>Thank you for your interest in <strong>${data.projectName}</strong>.</p>
                
                <p>After careful review, we are unable to proceed with your investment request at this time.</p>
                
                <div class="warning-box">
                  <h3>Reason:</h3>
                  <p><strong>${data.rejectionReason || 'Project capacity has been reached'}</strong></p>
                </div>
                
                <p>A full refund of ${formatCurrency(data.amount || '0')} has been processed and will appear in your account within 3-5 business days.</p>
                
                <p>Please contact our investor relations team if you have any questions or would like to be notified of future opportunities.</p>
                
                <p>Best regards,<br>The Luxivana Team</p>
              </div>
              <div class="footer">
                <p>© 2024 Luxivana. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `Your investment request for ${data.projectName} could not be approved. Reason: ${data.rejectionReason}. A full refund has been processed.`
    })
  },

  {
    id: "investment_certificate",
    name: "Investment Certificate Ready",
    description: "Notification that investment certificates are ready for download",
    category: "investment",
    variables: ["firstName", "projectName", "amount", "dashboardUrl"],
    tags: ["investment", "certificate", "documentation"],
    status: "active",
    lastUpdated: "2024-10-29",
    generator: (data: TemplateData): EmailTemplate => ({
      subject: `Investment Certificate Ready - ${data.projectName}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            ${baseEmailStyle}
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>Investment Certificate Ready</h1>
              </div>
              <div class="content">
                <h2>Hello ${data.firstName},</h2>
                <p>Your official investment certificate for <strong>${data.projectName}</strong> is now ready for download.</p>
                
                <div class="highlight">
                  <h3>Certificate Details:</h3>
                  <ul>
                    <li><strong>Investment Amount:</strong> ${formatCurrency(data.amount || '0')}</li>
                    <li><strong>Certificate Number:</strong> CERT-${Date.now().toString().slice(-8)}</li>
                    <li><strong>Issue Date:</strong> ${new Date().toLocaleDateString('en-AU')}</li>
                  </ul>
                </div>
                
                <p style="text-align: center; margin: 30px 0;">
                  <a href="${data.dashboardUrl}" class="button">Download Certificate</a>
                </p>
                
                <p>Please keep this certificate for your records as it serves as official proof of your investment.</p>
                
                <p>Best regards,<br>The Luxivana Team</p>
              </div>
              <div class="footer">
                <p>© 2024 Luxivana. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `Your investment certificate for ${data.projectName} is ready for download: ${data.dashboardUrl}`
    })
  },

  {
    id: "investment_exit_request",
    name: "Investment Exit Request",
    description: "Confirmation of request to exit an investment early",
    category: "investment",
    variables: ["firstName", "projectName", "amount"],
    tags: ["investment", "exit", "early-withdrawal"],
    status: "active",
    lastUpdated: "2024-10-29",
    generator: (data: TemplateData): EmailTemplate => ({
      subject: `Exit Request Received - ${data.projectName}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            ${baseEmailStyle}
          </head>
          <body>
            <div class="container">
              <div class="header" style="background: #f59e0b;">
                <h1>Exit Request Received</h1>
              </div>
              <div class="content">
                <h2>Hello ${data.firstName},</h2>
                <p>We have received your request to exit your investment in <strong>${data.projectName}</strong>.</p>
                
                <div class="info-box">
                  <h3>Exit Request Details:</h3>
                  <ul>
                    <li><strong>Investment Amount:</strong> ${formatCurrency(data.amount || '0')}</li>
                    <li><strong>Request Date:</strong> ${new Date().toLocaleDateString('en-AU')}</li>
                    <li><strong>Status:</strong> Under Review</li>
                  </ul>
                </div>
                
                <p>Our team will review your exit request and contact you within 2-3 business days with the available options and any applicable fees.</p>
                
                <p>Best regards,<br>The Luxivana Team</p>
              </div>
              <div class="footer">
                <p>© 2024 Luxivana. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `Your exit request for ${data.projectName} investment has been received and is under review.`
    })
  },

  // PAYMENT TEMPLATES
  {
    id: "payment_confirmation",
    name: "Payment Confirmation",
    description: "Confirmation that a payment has been successfully processed",
    category: "payment",
    variables: ["firstName", "amount", "transactionId", "projectName"],
    tags: ["payment", "confirmation", "transaction"],
    status: "active",
    lastUpdated: "2024-10-29",
    generator: (data: TemplateData): EmailTemplate => ({
      subject: `Payment Confirmation - ${formatCurrency(data.amount || '0')}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            ${baseEmailStyle}
          </head>
          <body>
            <div class="container">
              <div class="header" style="background: #10b981;">
                <h1>✅ Payment Confirmed</h1>
              </div>
              <div class="content">
                <h2>Hello ${data.firstName},</h2>
                <p>Your payment has been successfully processed.</p>
                
                <div class="success-box">
                  <h3>Payment Details:</h3>
                  <ul>
                    <li><strong>Amount:</strong> ${formatCurrency(data.amount || '0')}</li>
                    <li><strong>Transaction ID:</strong> ${data.transactionId}</li>
                    <li><strong>Project:</strong> ${data.projectName}</li>
                    <li><strong>Date:</strong> ${new Date().toLocaleDateString('en-AU')}</li>
                  </ul>
                </div>
                
                <p>Thank you for your payment. You will receive a separate email with your investment confirmation shortly.</p>
                
                <p>Best regards,<br>The Luxivana Team</p>
              </div>
              <div class="footer">
                <p>© 2024 Luxivana. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `Payment confirmed: ${formatCurrency(data.amount || '0')} for ${data.projectName}. Transaction ID: ${data.transactionId}`
    })
  },

  {
    id: "payment_failed",
    name: "Payment Failed",
    description: "Notification that a payment attempt was unsuccessful",
    category: "payment",
    variables: ["firstName", "amount", "rejectionReason", "projectName"],
    tags: ["payment", "failure", "retry"],
    status: "active",
    lastUpdated: "2024-10-29",
    generator: (data: TemplateData): EmailTemplate => ({
      subject: `Payment Failed - ${data.projectName}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            ${baseEmailStyle}
          </head>
          <body>
            <div class="container">
              <div class="header" style="background: #ef4444;">
                <h1>Payment Failed</h1>
              </div>
              <div class="content">
                <h2>Hello ${data.firstName},</h2>
                <p>Unfortunately, your payment of ${formatCurrency(data.amount || '0')} for <strong>${data.projectName}</strong> could not be processed.</p>
                
                <div class="warning-box">
                  <h3>Reason:</h3>
                  <p><strong>${data.rejectionReason || 'Payment method declined'}</strong></p>
                </div>
                
                <p>Please check your payment details and try again, or contact your bank if the issue persists.</p>
                
                <p>Best regards,<br>The Luxivana Team</p>
              </div>
              <div class="footer">
                <p>© 2024 Luxivana. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `Payment failed for ${data.projectName}: ${data.rejectionReason}. Please try again.`
    })
  },

  {
    id: "payment_refund",
    name: "Payment Refund",
    description: "Notification that a refund has been processed",
    category: "payment",
    variables: ["firstName", "amount", "transactionId", "projectName"],
    tags: ["payment", "refund", "transaction"],
    status: "active",
    lastUpdated: "2024-10-29",
    generator: (data: TemplateData): EmailTemplate => ({
      subject: `Refund Processed - ${formatCurrency(data.amount || '0')}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            ${baseEmailStyle}
          </head>
          <body>
            <div class="container">
              <div class="header" style="background: #000000;">
                <h1>Refund Processed</h1>
              </div>
              <div class="content">
                <h2>Hello ${data.firstName},</h2>
                <p>Your refund has been processed and will appear in your account within 3-5 business days.</p>
                
                <div class="highlight">
                  <h3>Refund Details:</h3>
                  <ul>
                    <li><strong>Refund Amount:</strong> ${formatCurrency(data.amount || '0')}</li>
                    <li><strong>Reference:</strong> ${data.transactionId}</li>
                    <li><strong>Related to:</strong> ${data.projectName}</li>
                    <li><strong>Processing Date:</strong> ${new Date().toLocaleDateString('en-AU')}</li>
                  </ul>
                </div>
                
                <p>If you have any questions about this refund, please contact our support team.</p>
                
                <p>Best regards,<br>The Luxivana Team</p>
              </div>
              <div class="footer">
                <p>© 2024 Luxivana. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `Refund of ${formatCurrency(data.amount || '0')} has been processed for ${data.projectName}. Reference: ${data.transactionId}`
    })
  },

  {
    id: "payment_reminder",
    name: "Payment Reminder",
    description: "Reminder for overdue payments",
    category: "payment",
    variables: ["firstName", "amount", "paymentDueDate", "projectName"],
    tags: ["payment", "reminder", "overdue"],
    status: "active",
    lastUpdated: "2024-10-29",
    generator: (data: TemplateData): EmailTemplate => ({
      subject: `Payment Reminder - ${data.projectName}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            ${baseEmailStyle}
          </head>
          <body>
            <div class="container">
              <div class="header" style="background: #f59e0b;">
                <h1>Payment Reminder</h1>
              </div>
              <div class="content">
                <h2>Hello ${data.firstName},</h2>
                <p>This is a friendly reminder that your payment for <strong>${data.projectName}</strong> is overdue.</p>
                
                <div class="info-box">
                  <h3>Payment Details:</h3>
                  <ul>
                    <li><strong>Amount Due:</strong> ${formatCurrency(data.amount || '0')}</li>
                    <li><strong>Due Date:</strong> ${data.paymentDueDate}</li>
                    <li><strong>Days Overdue:</strong> ${Math.floor((new Date().getTime() - new Date(data.paymentDueDate || '').getTime()) / (1000 * 60 * 60 * 24))}</li>
                  </ul>
                </div>
                
                <p>Please make your payment as soon as possible to avoid any service interruptions.</p>
                
                <p>Best regards,<br>The Luxivana Team</p>
              </div>
              <div class="footer">
                <p>© 2024 Luxivana. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `Payment reminder: ${formatCurrency(data.amount || '0')} overdue for ${data.projectName}. Due date was ${data.paymentDueDate}.`
    })
  },

  // PROJECT UPDATE TEMPLATES
  {
    id: "quarterly_update",
    name: "Quarterly Project Update",
    description: "Comprehensive quarterly progress update with metrics and attachments",
    category: "project_updates",
    variables: ["firstName", "projectName", "quarter", "year", "updateSummary"],
    tags: ["quarterly", "progress", "update", "metrics"],
    status: "active",
    lastUpdated: "2024-10-29",
    generator: (data: TemplateData): EmailTemplate => ({
      subject: `${data.quarter} ${data.year} Update - ${data.projectName}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            ${baseEmailStyle}
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>${data.quarter} ${data.year} Project Update</h1>
                <p>${data.projectName}</p>
              </div>
              <div class="content">
                <h2>Dear ${data.firstName},</h2>
                <p>We're excited to share the latest progress on your investment in <strong>${data.projectName}</strong>.</p>
                
                <div class="highlight">
                  <h3>Executive Summary</h3>
                  <p>${data.updateSummary || 'The project continues to progress according to schedule with strong performance across all key metrics.'}</p>
                </div>
                
                <div style="display: flex; gap: 20px; margin: 30px 0; flex-wrap: wrap;">
                  <div class="metric-card">
                    <div class="metric-label">Project Completion</div>
                    <div class="metric-value">75%</div>
                  </div>
                  <div class="metric-card">
                    <div class="metric-label">Budget Utilization</div>
                    <div class="metric-value">68%</div>
                  </div>
                </div>
                
                <p style="text-align: center; margin: 30px 0;">
                  <a href="${data.dashboardUrl}" class="button">View Full Dashboard</a>
                </p>
                
                <p>Best regards,<br>The Luxivana Team</p>
              </div>
              <div class="footer">
                <p>© 2024 Luxivana. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `${data.quarter} ${data.year} update for ${data.projectName}: ${data.updateSummary}`
    })
  },

  {
    id: "project_completion",
    name: "Project Completion Notice",
    description: "Notification that a project has been completed successfully",
    category: "project_updates",
    variables: ["firstName", "projectName", "completionDate", "dashboardUrl"],
    tags: ["completion", "success", "final"],
    status: "active",
    lastUpdated: "2024-10-29",
    generator: (data: TemplateData): EmailTemplate => ({
      subject: `Project Complete - ${data.projectName}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            ${baseEmailStyle}
          </head>
          <body>
            <div class="container">
              <div class="header" style="background: #10b981;">
                <h1>🎉 Project Complete!</h1>
              </div>
              <div class="content">
                <h2>Congratulations ${data.firstName}!</h2>
                <p><strong>${data.projectName}</strong> has been successfully completed on ${data.completionDate}.</p>
                
                <div class="success-box">
                  <h3>What's Next:</h3>
                  <ul>
                    <li>Return distribution calculations are being finalized</li>
                    <li>You'll receive distribution options within 5 business days</li>
                    <li>Final project reports are now available</li>
                    <li>Certificate of completion will be issued</li>
                  </ul>
                </div>
                
                <p style="text-align: center; margin: 30px 0;">
                  <a href="${data.dashboardUrl}" class="button" style="background: #10b981;">View Project Summary</a>
                </p>
                
                <p>Thank you for your investment and trust in this project!</p>
                
                <p>Best regards,<br>The Luxivana Team</p>
              </div>
              <div class="footer">
                <p>© 2024 Luxivana. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `${data.projectName} has been completed successfully on ${data.completionDate}. View summary: ${data.dashboardUrl}`
    })
  },

  {
    id: "project_delay_notice",
    name: "Project Delay Notice",
    description: "Notification about project timeline delays and revised schedule",
    category: "project_updates",
    variables: ["firstName", "projectName", "rejectionReason", "completionDate"],
    tags: ["delay", "timeline", "notice"],
    status: "active",
    lastUpdated: "2024-10-29",
    generator: (data: TemplateData): EmailTemplate => ({
      subject: `Project Update - Revised Timeline for ${data.projectName}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            ${baseEmailStyle}
          </head>
          <body>
            <div class="container">
              <div class="header" style="background: #f59e0b;">
                <h1>Project Timeline Update</h1>
              </div>
              <div class="content">
                <h2>Hello ${data.firstName},</h2>
                <p>We want to keep you informed about an update to the timeline for <strong>${data.projectName}</strong>.</p>
                
                <div class="info-box">
                  <h3>Timeline Revision:</h3>
                  <p><strong>Reason:</strong> ${data.rejectionReason || 'Construction schedule adjustment due to weather conditions'}</p>
                  <p><strong>Revised Completion:</strong> ${data.completionDate}</p>
                </div>
                
                <p>We appreciate your patience and understanding. This adjustment ensures we maintain our high quality standards.</p>
                
                <p>Best regards,<br>The Luxivana Team</p>
              </div>
              <div class="footer">
                <p>© 2024 Luxivana. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `Timeline update for ${data.projectName}: ${data.rejectionReason}. New completion: ${data.completionDate}`
    })
  },

  // MEETING TEMPLATES
  {
    id: "meeting_invitation",
    name: "Meeting Invitation",
    description: "Invitation to scheduled meetings with calendar integration",
    category: "meetings",
    variables: ["firstName", "meetingUrl", "meetingDate", "meetingTime", "projectName"],
    tags: ["meeting", "invitation", "calendar"],
    status: "active",
    lastUpdated: "2024-10-29",
    generator: (data: TemplateData): EmailTemplate => ({
      subject: `Meeting Invitation - ${data.projectName}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            ${baseEmailStyle}
          </head>
          <body>
            <div class="container">
              <div class="header" style="background: #8b5cf6;">
                <h1>📅 Meeting Invitation</h1>
              </div>
              <div class="content">
                <h2>Hello ${data.firstName},</h2>
                <p>You're invited to a meeting regarding <strong>${data.projectName}</strong>.</p>
                
                <div class="highlight">
                  <h3>Meeting Details:</h3>
                  <ul>
                    <li><strong>Date:</strong> ${data.meetingDate}</li>
                    <li><strong>Time:</strong> ${data.meetingTime}</li>
                    <li><strong>Project:</strong> ${data.projectName}</li>
                  </ul>
                </div>
                
                <p style="text-align: center; margin: 30px 0;">
                  <a href="${data.meetingUrl}" class="button" style="background: #8b5cf6;">Join Meeting</a>
                </p>
                
                <p>A calendar invitation has been sent separately.</p>
                
                <p>Best regards,<br>The Luxivana Team</p>
              </div>
              <div class="footer">
                <p>© 2024 Luxivana. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `Meeting invitation for ${data.projectName} on ${data.meetingDate} at ${data.meetingTime}. Join: ${data.meetingUrl}`
    })
  },

  {
    id: "meeting_reminder",
    name: "Meeting Reminder",
    description: "Reminder for upcoming meetings",
    category: "meetings",
    variables: ["firstName", "meetingUrl", "meetingDate", "meetingTime"],
    tags: ["meeting", "reminder", "upcoming"],
    status: "active",
    lastUpdated: "2024-10-29",
    generator: (data: TemplateData): EmailTemplate => ({
      subject: `Meeting Reminder - Today at ${data.meetingTime}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            ${baseEmailStyle}
          </head>
          <body>
            <div class="container">
              <div class="header" style="background: #f59e0b;">
                <h1>⏰ Meeting Reminder</h1>
              </div>
              <div class="content">
                <h2>Hello ${data.firstName},</h2>
                <p>This is a reminder about your upcoming meeting today at <strong>${data.meetingTime}</strong>.</p>
                
                <p style="text-align: center; margin: 30px 0;">
                  <a href="${data.meetingUrl}" class="button" style="background: #f59e0b;">Join Meeting Now</a>
                </p>
                
                <p>Best regards,<br>The Luxivana Team</p>
              </div>
              <div class="footer">
                <p>© 2024 Luxivana. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `Meeting reminder: Today at ${data.meetingTime}. Join: ${data.meetingUrl}`
    })
  },

  {
    id: "meeting_cancelled",
    name: "Meeting Cancellation",
    description: "Notification that a scheduled meeting has been cancelled",
    category: "meetings",
    variables: ["firstName", "meetingDate", "meetingTime", "rejectionReason"],
    tags: ["meeting", "cancellation", "notice"],
    status: "active",
    lastUpdated: "2024-10-29",
    generator: (data: TemplateData): EmailTemplate => ({
      subject: `Meeting Cancelled - ${data.meetingDate}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            ${baseEmailStyle}
          </head>
          <body>
            <div class="container">
              <div class="header" style="background: #ef4444;">
                <h1>Meeting Cancelled</h1>
              </div>
              <div class="content">
                <h2>Hello ${data.firstName},</h2>
                <p>Unfortunately, the meeting scheduled for <strong>${data.meetingDate} at ${data.meetingTime}</strong> has been cancelled.</p>
                
                <div class="warning-box">
                  <h3>Reason:</h3>
                  <p>${data.rejectionReason || 'Scheduling conflict'}</p>
                </div>
                
                <p>We will reach out to reschedule at your earliest convenience.</p>
                
                <p>Best regards,<br>The Luxivana Team</p>
              </div>
              <div class="footer">
                <p>© 2024 Luxivana. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `Meeting cancelled for ${data.meetingDate} at ${data.meetingTime}. Reason: ${data.rejectionReason}`
    })
  },

  {
    id: "meeting_summary",
    name: "Meeting Summary",
    description: "Summary and action items from completed meetings",
    category: "meetings",
    variables: ["firstName", "meetingDate", "updateSummary"],
    tags: ["meeting", "summary", "action-items"],
    status: "active",
    lastUpdated: "2024-10-29",
    generator: (data: TemplateData): EmailTemplate => ({
      subject: `Meeting Summary - ${data.meetingDate}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            ${baseEmailStyle}
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>Meeting Summary</h1>
              </div>
              <div class="content">
                <h2>Hello ${data.firstName},</h2>
                <p>Thank you for attending the meeting on <strong>${data.meetingDate}</strong>.</p>
                
                <div class="highlight">
                  <h3>Key Discussion Points:</h3>
                  <p>${data.updateSummary || 'Project progress, timeline updates, and next steps were discussed in detail.'}</p>
                </div>
                
                <p>Action items and follow-up materials will be shared separately.</p>
                
                <p>Best regards,<br>The Luxivana Team</p>
              </div>
              <div class="footer">
                <p>© 2024 Luxivana. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `Meeting summary from ${data.meetingDate}: ${data.updateSummary}`
    })
  },

  // DISTRIBUTION TEMPLATES
  {
    id: "distribution_available",
    name: "Return Distribution Available",
    description: "Notification that investment returns are available for distribution",
    category: "distributions",
    variables: ["firstName", "projectName", "distributionAmount", "dashboardUrl"],
    tags: ["distribution", "returns", "available"],
    status: "active",
    lastUpdated: "2024-10-29",
    generator: (data: TemplateData): EmailTemplate => ({
      subject: `Investment Returns Available - ${data.projectName}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            ${baseEmailStyle}
          </head>
          <body>
            <div class="container">
              <div class="header" style="background: #10b981;">
                <h1>💰 Returns Available</h1>
              </div>
              <div class="content">
                <h2>Great news, ${data.firstName}!</h2>
                <p>Your investment returns for <strong>${data.projectName}</strong> are now available for distribution.</p>
                
                <div class="success-box">
                  <h3>Distribution Details:</h3>
                  <ul>
                    <li><strong>Total Returns:</strong> ${formatCurrency(data.distributionAmount || '0')}</li>
                    <li><strong>Distribution Options:</strong> Cash out, Reinvest, or Split</li>
                    <li><strong>Decision Deadline:</strong> 30 days from today</li>
                  </ul>
                </div>
                
                <p style="text-align: center; margin: 30px 0;">
                  <a href="${data.dashboardUrl}" class="button" style="background: #10b981;">Choose Distribution Option</a>
                </p>
                
                <p>Congratulations on your successful investment!</p>
                
                <p>Best regards,<br>The Luxivana Team</p>
              </div>
              <div class="footer">
                <p>© 2024 Luxivana. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `Investment returns of ${formatCurrency(data.distributionAmount || '0')} are available for ${data.projectName}. Choose your distribution option: ${data.dashboardUrl}`
    })
  },

  {
    id: "distribution_processed",
    name: "Distribution Processed",
    description: "Confirmation that return distribution has been processed",
    category: "distributions",
    variables: ["firstName", "projectName", "distributionAmount", "transactionId"],
    tags: ["distribution", "processed", "confirmation"],
    status: "active",
    lastUpdated: "2024-10-29",
    generator: (data: TemplateData): EmailTemplate => ({
      subject: `Distribution Processed - ${formatCurrency(data.distributionAmount || '0')}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            ${baseEmailStyle}
          </head>
          <body>
            <div class="container">
              <div class="header" style="background: #10b981;">
                <h1>✅ Distribution Complete</h1>
              </div>
              <div class="content">
                <h2>Hello ${data.firstName},</h2>
                <p>Your return distribution for <strong>${data.projectName}</strong> has been successfully processed.</p>
                
                <div class="success-box">
                  <h3>Distribution Summary:</h3>
                  <ul>
                    <li><strong>Amount:</strong> ${formatCurrency(data.distributionAmount || '0')}</li>
                    <li><strong>Transaction ID:</strong> ${data.transactionId}</li>
                    <li><strong>Processing Date:</strong> ${new Date().toLocaleDateString('en-AU')}</li>
                    <li><strong>Expected in Account:</strong> 1-3 business days</li>
                  </ul>
                </div>
                
                <p>Thank you for investing with Luxivana. We look forward to future opportunities together!</p>
                
                <p>Best regards,<br>The Luxivana Team</p>
              </div>
              <div class="footer">
                <p>© 2024 Luxivana. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `Distribution of ${formatCurrency(data.distributionAmount || '0')} processed for ${data.projectName}. Transaction ID: ${data.transactionId}`
    })
  },

  {
    id: "reinvestment_confirmation",
    name: "Reinvestment Confirmation",
    description: "Confirmation that returns have been reinvested in a new project",
    category: "distributions",
    variables: ["firstName", "reinvestmentAmount", "projectName", "dashboardUrl"],
    tags: ["reinvestment", "confirmation", "new-project"],
    status: "active",
    lastUpdated: "2024-10-29",
    generator: (data: TemplateData): EmailTemplate => ({
      subject: `Reinvestment Confirmed - ${data.projectName}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            ${baseEmailStyle}
          </head>
          <body>
            <div class="container">
              <div class="header" style="background: #000000;">
                <h1>🔄 Reinvestment Confirmed</h1>
              </div>
              <div class="content">
                <h2>Hello ${data.firstName},</h2>
                <p>Your reinvestment in <strong>${data.projectName}</strong> has been confirmed.</p>
                
                <div class="highlight">
                  <h3>Reinvestment Details:</h3>
                  <ul>
                    <li><strong>Amount Reinvested:</strong> ${formatCurrency(data.reinvestmentAmount || '0')}</li>
                    <li><strong>New Project:</strong> ${data.projectName}</li>
                    <li><strong>Investment Date:</strong> ${new Date().toLocaleDateString('en-AU')}</li>
                  </ul>
                </div>
                
                <p style="text-align: center; margin: 30px 0;">
                  <a href="${data.dashboardUrl}" class="button">View New Investment</a>
                </p>
                
                <p>Thank you for continuing your investment journey with us!</p>
                
                <p>Best regards,<br>The Luxivana Team</p>
              </div>
              <div class="footer">
                <p>© 2024 Luxivana. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `Reinvestment of ${formatCurrency(data.reinvestmentAmount || '0')} confirmed in ${data.projectName}. View dashboard: ${data.dashboardUrl}`
    })
  },

  {
    id: "distribution_choice_reminder",
    name: "Distribution Choice Reminder",
    description: "Reminder to make a distribution choice before deadline",
    category: "distributions",
    variables: ["firstName", "projectName", "distributionAmount", "dashboardUrl"],
    tags: ["distribution", "reminder", "deadline"],
    status: "active",
    lastUpdated: "2024-10-29",
    generator: (data: TemplateData): EmailTemplate => ({
      subject: `Action Required - Distribution Choice for ${data.projectName}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            ${baseEmailStyle}
          </head>
          <body>
            <div class="container">
              <div class="header" style="background: #f59e0b;">
                <h1>⏰ Action Required</h1>
              </div>
              <div class="content">
                <h2>Hello ${data.firstName},</h2>
                <p>You have <strong>7 days remaining</strong> to choose your distribution option for <strong>${data.projectName}</strong>.</p>
                
                <div class="info-box">
                  <h3>Available Returns:</h3>
                  <p><strong>${formatCurrency(data.distributionAmount || '0')}</strong></p>
                  <p>Choose: Cash out, Reinvest, or Split your returns</p>
                </div>
                
                <p style="text-align: center; margin: 30px 0;">
                  <a href="${data.dashboardUrl}" class="button" style="background: #f59e0b;">Make Your Choice</a>
                </p>
                
                <p>Best regards,<br>The Luxivana Team</p>
              </div>
              <div class="footer">
                <p>© 2024 Luxivana. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `Reminder: Choose your distribution option for ${data.projectName} (${formatCurrency(data.distributionAmount || '0')}). 7 days remaining: ${data.dashboardUrl}`
    })
  },

  // MILESTONE TEMPLATES
  {
    id: "milestone_completed",
    name: "Milestone Completed",
    description: "Notification that a project milestone has been completed",
    category: "milestones",
    variables: ["firstName", "projectName", "milestoneTitle"],
    tags: ["milestone", "completion", "progress"],
    status: "active",
    lastUpdated: "2024-10-29",
    generator: (data: TemplateData): EmailTemplate => ({
      subject: `Milestone Completed - ${data.milestoneTitle}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            ${baseEmailStyle}
          </head>
          <body>
            <div class="container">
              <div class="header" style="background: #10b981;">
                <h1>🎯 Milestone Achieved</h1>
              </div>
              <div class="content">
                <h2>Hello ${data.firstName},</h2>
                <p>Great news! <strong>${data.milestoneTitle}</strong> has been successfully completed for <strong>${data.projectName}</strong>.</p>
                
                <div class="success-box">
                  <h3>Milestone Details:</h3>
                  <ul>
                    <li><strong>Milestone:</strong> ${data.milestoneTitle}</li>
                    <li><strong>Completion Date:</strong> ${new Date().toLocaleDateString('en-AU')}</li>
                    <li><strong>Status:</strong> Completed ✅</li>
                  </ul>
                </div>
                
                <p>This brings us one step closer to project completion. Thank you for your continued investment!</p>
                
                <p>Best regards,<br>The Luxivana Team</p>
              </div>
              <div class="footer">
                <p>© 2024 Luxivana. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `Milestone completed: ${data.milestoneTitle} for ${data.projectName}`
    })
  },

  {
    id: "milestone_delayed",
    name: "Milestone Delayed",
    description: "Notification about milestone delays and revised timeline",
    category: "milestones",
    variables: ["firstName", "projectName", "milestoneTitle", "rejectionReason"],
    tags: ["milestone", "delay", "timeline"],
    status: "active",
    lastUpdated: "2024-10-29",
    generator: (data: TemplateData): EmailTemplate => ({
      subject: `Milestone Update - ${data.milestoneTitle}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            ${baseEmailStyle}
          </head>
          <body>
            <div class="container">
              <div class="header" style="background: #f59e0b;">
                <h1>Milestone Update</h1>
              </div>
              <div class="content">
                <h2>Hello ${data.firstName},</h2>
                <p>We want to update you on the progress of <strong>${data.milestoneTitle}</strong> for <strong>${data.projectName}</strong>.</p>
                
                <div class="info-box">
                  <h3>Timeline Adjustment:</h3>
                  <p><strong>Milestone:</strong> ${data.milestoneTitle}</p>
                  <p><strong>Reason:</strong> ${data.rejectionReason || 'Weather-related construction delays'}</p>
                </div>
                
                <p>We're working diligently to minimize any impact on the overall project timeline.</p>
                
                <p>Best regards,<br>The Luxivana Team</p>
              </div>
              <div class="footer">
                <p>© 2024 Luxivana. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `Milestone update for ${data.projectName}: ${data.milestoneTitle} - ${data.rejectionReason}`
    })
  },

  {
    id: "milestone_upcoming",
    name: "Upcoming Milestone",
    description: "Notification about upcoming project milestones",
    category: "milestones",
    variables: ["firstName", "projectName", "milestoneTitle", "completionDate"],
    tags: ["milestone", "upcoming", "preview"],
    status: "active",
    lastUpdated: "2024-10-29",
    generator: (data: TemplateData): EmailTemplate => ({
      subject: `Upcoming Milestone - ${data.milestoneTitle}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            ${baseEmailStyle}
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>📅 Upcoming Milestone</h1>
              </div>
              <div class="content">
                <h2>Hello ${data.firstName},</h2>
                <p>We're excited to share that <strong>${data.milestoneTitle}</strong> for <strong>${data.projectName}</strong> is approaching.</p>
                
                <div class="highlight">
                  <h3>Milestone Preview:</h3>
                  <ul>
                    <li><strong>Milestone:</strong> ${data.milestoneTitle}</li>
                    <li><strong>Expected Completion:</strong> ${data.completionDate}</li>
                    <li><strong>Current Status:</strong> On Track 📈</li>
                  </ul>
                </div>
                
                <p>We'll keep you updated on progress as we approach this important milestone.</p>
                
                <p>Best regards,<br>The Luxivana Team</p>
              </div>
              <div class="footer">
                <p>© 2024 Luxivana. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `Upcoming milestone for ${data.projectName}: ${data.milestoneTitle} expected ${data.completionDate}`
    })
  },

  // COMMUNICATIONS TEMPLATES
  {
    id: "general_announcement",
    name: "General Announcement",
    description: "General platform announcements and important notices",
    category: "communications",
    variables: ["firstName", "updateSummary"],
    tags: ["announcement", "general", "notice"],
    status: "active",
    lastUpdated: "2024-10-29",
    generator: (data: TemplateData): EmailTemplate => ({
      subject: "Important Platform Update",
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            ${baseEmailStyle}
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>📢 Platform Update</h1>
              </div>
              <div class="content">
                <h2>Hello ${data.firstName},</h2>
                <p>We have an important update to share with you.</p>
                
                <div class="highlight">
                  <p>${data.updateSummary || 'We are continuously improving our platform to better serve your investment needs.'}</p>
                </div>
                
                <p>Best regards,<br>The Luxivana Team</p>
              </div>
              <div class="footer">
                <p>© 2024 Luxivana. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `Platform update: ${data.updateSummary}`
    })
  },

  {
    id: "newsletter",
    name: "Monthly Newsletter",
    description: "Monthly newsletter with market insights and platform updates",
    category: "communications",
    variables: ["firstName", "updateSummary"],
    tags: ["newsletter", "monthly", "insights"],
    status: "active",
    lastUpdated: "2024-10-29",
    generator: (data: TemplateData): EmailTemplate => ({
      subject: "Luxivana Monthly Newsletter",
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            ${baseEmailStyle}
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>📰 Monthly Newsletter</h1>
                <p>${new Date().toLocaleDateString('en-AU', { month: 'long', year: 'numeric' })}</p>
              </div>
              <div class="content">
                <h2>Hello ${data.firstName},</h2>
                <p>Welcome to this month's newsletter featuring market insights, platform updates, and investment opportunities.</p>
                
                <div class="highlight">
                  <h3>This Month's Highlights</h3>
                  <p>${data.updateSummary || 'Strong performance across all active projects with several milestone completions and new investment opportunities launched.'}</p>
                </div>
                
                <p>Best regards,<br>The Luxivana Team</p>
              </div>
              <div class="footer">
                <p>© 2024 Luxivana. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `Monthly newsletter: ${data.updateSummary}`
    })
  },

  {
    id: "survey_invitation",
    name: "Survey Invitation",
    description: "Invitation to participate in platform feedback surveys",
    category: "communications",
    variables: ["firstName", "verificationUrl"],
    tags: ["survey", "feedback", "participation"],
    status: "active",
    lastUpdated: "2024-10-29",
    generator: (data: TemplateData): EmailTemplate => ({
      subject: "We Value Your Feedback - Quick Survey",
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            ${baseEmailStyle}
          </head>
          <body>
            <div class="container">
              <div class="header" style="background: #8b5cf6;">
                <h1>📝 Your Feedback Matters</h1>
              </div>
              <div class="content">
                <h2>Hello ${data.firstName},</h2>
                <p>We're always looking to improve your experience with Luxivana. Would you mind taking 5 minutes to share your feedback?</p>
                
                <div class="highlight">
                  <h3>Help us improve:</h3>
                  <ul>
                    <li>Platform usability</li>
                    <li>Communication effectiveness</li>
                    <li>Investment process</li>
                    <li>Overall satisfaction</li>
                  </ul>
                </div>
                
                <p style="text-align: center; margin: 30px 0;">
                  <a href="${data.verificationUrl}" class="button" style="background: #8b5cf6;">Take Survey (5 min)</a>
                </p>
                
                <p>Thank you for helping us serve you better!</p>
                
                <p>Best regards,<br>The Luxivana Team</p>
              </div>
              <div class="footer">
                <p>© 2024 Luxivana. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `Please take our 5-minute feedback survey: ${data.verificationUrl}`
    })
  },

  {
    id: "educational_content",
    name: "Educational Content",
    description: "Educational content about property investment and market trends",
    category: "communications",
    variables: ["firstName", "updateSummary"],
    tags: ["education", "content", "learning"],
    status: "active",
    lastUpdated: "2024-10-29",
    generator: (data: TemplateData): EmailTemplate => ({
      subject: "Investment Insights - Educational Content",
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            ${baseEmailStyle}
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>📚 Investment Insights</h1>
              </div>
              <div class="content">
                <h2>Hello ${data.firstName},</h2>
                <p>Expand your investment knowledge with our latest educational content.</p>
                
                <div class="highlight">
                  <h3>This Week's Focus</h3>
                  <p>${data.updateSummary || 'Understanding property market cycles and their impact on investment returns.'}</p>
                </div>
                
                <p>Stay informed to make better investment decisions!</p>
                
                <p>Best regards,<br>The Luxivana Team</p>
              </div>
              <div class="footer">
                <p>© 2024 Luxivana. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `Investment insights: ${data.updateSummary}`
    })
  },

  {
    id: "security_alert",
    name: "Security Alert",
    description: "Security-related notifications and alerts",
    category: "communications",
    variables: ["firstName", "rejectionReason"],
    tags: ["security", "alert", "safety"],
    status: "active",
    lastUpdated: "2024-10-29",
    generator: (data: TemplateData): EmailTemplate => ({
      subject: "Security Alert - Action Required",
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            ${baseEmailStyle}
          </head>
          <body>
            <div class="container">
              <div class="header" style="background: #ef4444;">
                <h1>🔒 Security Alert</h1>
              </div>
              <div class="content">
                <h2>Hello ${data.firstName},</h2>
                <p>We detected unusual activity on your account and want to ensure your security.</p>
                
                <div class="warning-box">
                  <h3>Alert Details:</h3>
                  <p>${data.rejectionReason || 'Unusual login attempt from new device'}</p>
                </div>
                
                <p>If this was not you, please secure your account immediately by changing your password.</p>
                
                <p>Best regards,<br>The Luxivana Security Team</p>
              </div>
              <div class="footer">
                <p>© 2024 Luxivana. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `Security alert: ${data.rejectionReason}. Please review your account security.`
    })
  },

  // ADMIN TEMPLATES
  {
    id: "admin_user_approval",
    name: "Admin User Approval Request",
    description: "Admin notification for user approval requests",
    category: "admin",
    variables: ["firstName", "recipientName"],
    tags: ["admin", "approval", "user-management"],
    status: "active",
    lastUpdated: "2024-10-29",
    generator: (data: TemplateData): EmailTemplate => ({
      subject: `User Approval Required - ${data.firstName}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            ${baseEmailStyle}
          </head>
          <body>
            <div class="container">
              <div class="header" style="background: #6b7280;">
                <h1>⚡ Admin Action Required</h1>
              </div>
              <div class="content">
                <h2>Hello Admin,</h2>
                <p>A new user requires approval: <strong>${data.firstName}</strong></p>
                
                <div class="info-box">
                  <h3>User Details:</h3>
                  <ul>
                    <li><strong>Name:</strong> ${data.firstName} ${data.lastName}</li>
                    <li><strong>Email:</strong> ${data.recipientEmail}</li>
                    <li><strong>Registration Date:</strong> ${new Date().toLocaleDateString('en-AU')}</li>
                  </ul>
                </div>
                
                <p>Please review and approve or reject this user.</p>
                
                <p>Best regards,<br>Luxivana System</p>
              </div>
              <div class="footer">
                <p>© 2024 Luxivana. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `Admin action required: User approval for ${data.firstName} (${data.recipientEmail})`
    })
  },

  {
    id: "admin_milestone_approval",
    name: "Admin Milestone Approval",
    description: "Admin notification for milestone approval requests",
    category: "admin",
    variables: ["projectName", "milestoneTitle"],
    tags: ["admin", "milestone", "approval"],
    status: "active",
    lastUpdated: "2024-10-29",
    generator: (data: TemplateData): EmailTemplate => ({
      subject: `Milestone Approval Required - ${data.milestoneTitle}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            ${baseEmailStyle}
          </head>
          <body>
            <div class="container">
              <div class="header" style="background: #6b7280;">
                <h1>📋 Milestone Review</h1>
              </div>
              <div class="content">
                <h2>Hello Admin,</h2>
                <p>A project milestone requires your approval.</p>
                
                <div class="info-box">
                  <h3>Milestone Details:</h3>
                  <ul>
                    <li><strong>Project:</strong> ${data.projectName}</li>
                    <li><strong>Milestone:</strong> ${data.milestoneTitle}</li>
                    <li><strong>Submitted:</strong> ${new Date().toLocaleDateString('en-AU')}</li>
                  </ul>
                </div>
                
                <p>Please review the milestone completion evidence and approve or request revisions.</p>
                
                <p>Best regards,<br>Luxivana System</p>
              </div>
              <div class="footer">
                <p>© 2024 Luxivana. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `Admin action required: Milestone approval for ${data.milestoneTitle} in ${data.projectName}`
    })
  },

  {
    id: "admin_payment_review",
    name: "Admin Payment Review",
    description: "Admin notification for payment review requests",
    category: "admin",
    variables: ["firstName", "amount", "transactionId"],
    tags: ["admin", "payment", "review"],
    status: "active",
    lastUpdated: "2024-10-29",
    generator: (data: TemplateData): EmailTemplate => ({
      subject: `Payment Review Required - ${formatCurrency(data.amount || '0')}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            ${baseEmailStyle}
          </head>
          <body>
            <div class="container">
              <div class="header" style="background: #6b7280;">
                <h1>💳 Payment Review</h1>
              </div>
              <div class="content">
                <h2>Hello Admin,</h2>
                <p>A payment requires manual review.</p>
                
                <div class="info-box">
                  <h3>Payment Details:</h3>
                  <ul>
                    <li><strong>User:</strong> ${data.firstName}</li>
                    <li><strong>Amount:</strong> ${formatCurrency(data.amount || '0')}</li>
                    <li><strong>Transaction ID:</strong> ${data.transactionId}</li>
                    <li><strong>Date:</strong> ${new Date().toLocaleDateString('en-AU')}</li>
                  </ul>
                </div>
                
                <p>Please review and approve or reject this payment.</p>
                
                <p>Best regards,<br>Luxivana System</p>
              </div>
              <div class="footer">
                <p>© 2024 Luxivana. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `Admin action required: Payment review for ${formatCurrency(data.amount || '0')} from ${data.firstName}`
    })
  },

  {
    id: "admin_system_alert",
    name: "Admin System Alert",
    description: "System alerts and technical notifications for administrators",
    category: "admin",
    variables: ["rejectionReason"],
    tags: ["admin", "system", "alert", "technical"],
    status: "active",
    lastUpdated: "2024-10-29",
    generator: (data: TemplateData): EmailTemplate => ({
      subject: "System Alert - Immediate Attention Required",
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            ${baseEmailStyle}
          </head>
          <body>
            <div class="container">
              <div class="header" style="background: #ef4444;">
                <h1>🚨 System Alert</h1>
              </div>
              <div class="content">
                <h2>Hello Admin,</h2>
                <p>A system alert requires your immediate attention.</p>
                
                <div class="warning-box">
                  <h3>Alert Details:</h3>
                  <p>${data.rejectionReason || 'Unusual system activity detected'}</p>
                  <p><strong>Time:</strong> ${new Date().toLocaleString('en-AU')}</p>
                </div>
                
                <p>Please investigate and take appropriate action.</p>
                
                <p>Best regards,<br>Luxivana System</p>
              </div>
              <div class="footer">
                <p>© 2024 Luxivana. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `System alert: ${data.rejectionReason} - Immediate attention required`
    })
  },

  {
    id: "admin_backup_report",
    name: "Admin Backup Report",
    description: "Regular backup and system maintenance reports",
    category: "admin",
    variables: ["updateSummary"],
    tags: ["admin", "backup", "maintenance", "report"],
    status: "active",
    lastUpdated: "2024-10-29",
    generator: (data: TemplateData): EmailTemplate => ({
      subject: "Daily Backup Report",
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            ${baseEmailStyle}
          </head>
          <body>
            <div class="container">
              <div class="header" style="background: #10b981;">
                <h1>💾 Backup Report</h1>
              </div>
              <div class="content">
                <h2>Hello Admin,</h2>
                <p>Here's your daily backup and system maintenance report.</p>
                
                <div class="success-box">
                  <h3>System Status:</h3>
                  <p>${data.updateSummary || 'All systems operational. Daily backup completed successfully at 2:00 AM. Database integrity verified.'}</p>
                </div>
                
                <p>Best regards,<br>Luxivana System</p>
              </div>
              <div class="footer">
                <p>© 2024 Luxivana. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `Daily backup report: ${data.updateSummary}`
    })
  },

  {
    id: "admin_compliance_alert",
    name: "Admin Compliance Alert",
    description: "Compliance and regulatory notifications for administrators",
    category: "admin",
    variables: ["rejectionReason"],
    tags: ["admin", "compliance", "regulatory", "alert"],
    status: "active",
    lastUpdated: "2024-10-29",
    generator: (data: TemplateData): EmailTemplate => ({
      subject: "Compliance Alert - Review Required",
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            ${baseEmailStyle}
          </head>
          <body>
            <div class="container">
              <div class="header" style="background: #f59e0b;">
                <h1>⚖️ Compliance Alert</h1>
              </div>
              <div class="content">
                <h2>Hello Admin,</h2>
                <p>A compliance issue requires your review and action.</p>
                
                <div class="info-box">
                  <h3>Compliance Details:</h3>
                  <p>${data.rejectionReason || 'KYC document expiry notifications need to be sent to 15 users'}</p>
                </div>
                
                <p>Please review and ensure all compliance requirements are met.</p>
                
                <p>Best regards,<br>Luxivana Compliance System</p>
              </div>
              <div class="footer">
                <p>© 2024 Luxivana. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `Compliance alert: ${data.rejectionReason} - Review required`
    })
  }
];

// Category display names
export const categoryDisplayNames: Record<string, string> = {
  authentication: "Authentication",
  kyc: "KYC & Verification",
  invitations: "Invitations",
  investment: "Investment",
  payment: "Payment",
  project_updates: "Project Updates",
  meetings: "Meetings",
  distributions: "Distributions",
  milestones: "Milestones",
  communications: "Communications",
  admin: "Admin"
};

// Export individual template categories for easier access
export const getTemplatesByCategory = (category: EmailTemplateCategory) => {
  if (category === "all") return allEmailTemplates
  return allEmailTemplates.filter(template => template.category === category)
}

export const getTemplateById = (id: string) => {
  return allEmailTemplates.find(template => template.id === id)
}

export const searchTemplates = (query: string) => {
  const lowerQuery = query.toLowerCase()
  return allEmailTemplates.filter(template => 
    template.name.toLowerCase().includes(lowerQuery) ||
    template.description.toLowerCase().includes(lowerQuery) ||
    template.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
  )
}