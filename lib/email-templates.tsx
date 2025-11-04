export interface EmailTemplate {
  subject: string
  html: string
  text: string
}

export interface EmailData {
  to: string
  firstName: string
  lastName: string
  [key: string]: any
}

export const emailTemplates = {
  welcome: (data: EmailData): EmailTemplate => ({
    subject: `Welcome to KYC Platform, ${data.firstName}!`,
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #374151; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #dc2626; color: white; padding: 30px 20px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background: #ffffff; padding: 30px 20px; border: 1px solid #e5e7eb; }
            .footer { background: #f9fafb; padding: 20px; text-align: center; border-radius: 0 0 8px 8px; font-size: 14px; color: #6b7280; }
            .button { display: inline-block; background: #dc2626; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: 600; }
            .highlight { background: #fef2f2; padding: 15px; border-radius: 6px; border-left: 4px solid #dc2626; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Welcome to KYC Platform</h1>
              <p>Your professional verification journey starts here</p>
            </div>
            <div class="content">
              <h2>Hello ${data.firstName} ${data.lastName},</h2>
              <p>Welcome to our professional KYC platform! We're excited to have you join our community of verified real estate investment professionals.</p>
              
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
              <p>Best regards,<br>The KYC Platform Team</p>
            </div>
            <div class="footer">
              <p>© 2024 KYC Platform. All rights reserved.</p>
            </div>
          </div>
        </body>
      </html>
    `,
    text: `Welcome to KYC Platform, ${data.firstName}!\n\nWe're excited to have you join our community. Please verify your email address: ${data.verificationUrl}\n\nBest regards,\nThe KYC Platform Team`,
  }),

  emailVerification: (data: EmailData): EmailTemplate => ({
    subject: "Verify Your Email Address - KYC Platform",
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #374151; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #dc2626; color: white; padding: 30px 20px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background: #ffffff; padding: 30px 20px; border: 1px solid #e5e7eb; }
            .footer { background: #f9fafb; padding: 20px; text-align: center; border-radius: 0 0 8px 8px; font-size: 14px; color: #6b7280; }
            .button { display: inline-block; background: #dc2626; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: 600; }
          </style>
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
              <p>© 2024 KYC Platform. All rights reserved.</p>
            </div>
          </div>
        </body>
      </html>
    `,
    text: `Please verify your email address: ${data.verificationUrl}`,
  }),

  kycSubmitted: (data: EmailData): EmailTemplate => ({
    subject: "KYC Documents Submitted Successfully",
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #374151; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #f59e0b; color: white; padding: 30px 20px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background: #ffffff; padding: 30px 20px; border: 1px solid #e5e7eb; }
            .footer { background: #f9fafb; padding: 20px; text-align: center; border-radius: 0 0 8px 8px; font-size: 14px; color: #6b7280; }
            .status-box { background: #fffbeb; padding: 15px; border-radius: 6px; border-left: 4px solid #f59e0b; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Documents Under Review</h1>
            </div>
            <div class="content">
              <h2>Hello ${data.firstName},</h2>
              <p>Thank you for submitting your KYC documents. We have received your submission and our team is now reviewing your information.</p>
              
              <div class="status-box">
                <h3>What happens next?</h3>
                <ul>
                  <li>Our compliance team will review your documents within 2-3 business days</li>
                  <li>You'll receive an email notification once the review is complete</li>
                  <li>If additional information is needed, we'll contact you directly</li>
                </ul>
              </div>
              
              <p>You can check your verification status anytime by logging into your account.</p>
              <p>Thank you for your patience.</p>
              
              <p>Best regards,<br>The KYC Platform Team</p>
            </div>
            <div class="footer">
              <p>© 2024 KYC Platform. All rights reserved.</p>
            </div>
          </div>
        </body>
      </html>
    `,
    text: `Hello ${data.firstName},\n\nYour KYC documents have been submitted and are under review. We'll notify you once the review is complete.\n\nBest regards,\nThe KYC Platform Team`,
  }),

  kycApproved: (data: EmailData): EmailTemplate => ({
    subject: "Congratulations! Your KYC Verification is Complete",
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #374151; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #10b981; color: white; padding: 30px 20px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background: #ffffff; padding: 30px 20px; border: 1px solid #e5e7eb; }
            .footer { background: #f9fafb; padding: 20px; text-align: center; border-radius: 0 0 8px 8px; font-size: 14px; color: #6b7280; }
            .button { display: inline-block; background: #10b981; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: 600; }
            .success-box { background: #f0fdf4; padding: 15px; border-radius: 6px; border-left: 4px solid #10b981; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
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
                <a href="${data.dashboardUrl}" class="button">Access Your Dashboard</a>
              </p>
              
              <p>Welcome to the verified community!</p>
              
              <p>Best regards,<br>The KYC Platform Team</p>
            </div>
            <div class="footer">
              <p>© 2024 KYC Platform. All rights reserved.</p>
            </div>
          </div>
        </body>
      </html>
    `,
    text: `Congratulations ${data.firstName}! Your KYC verification is complete. Access your dashboard: ${data.dashboardUrl}`,
  }),

  kycRejected: (data: EmailData): EmailTemplate => ({
    subject: "KYC Document Review - Action Required",
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #374151; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #ef4444; color: white; padding: 30px 20px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background: #ffffff; padding: 30px 20px; border: 1px solid #e5e7eb; }
            .footer { background: #f9fafb; padding: 20px; text-align: center; border-radius: 0 0 8px 8px; font-size: 14px; color: #6b7280; }
            .button { display: inline-block; background: #dc2626; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: 600; }
            .warning-box { background: #fef2f2; padding: 15px; border-radius: 6px; border-left: 4px solid #ef4444; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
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
                <a href="${data.resubmitUrl}" class="button">Resubmit Documents</a>
              </p>
              
              <p>If you have any questions, please don't hesitate to contact our support team.</p>
              
              <p>Best regards,<br>The KYC Platform Team</p>
            </div>
            <div class="footer">
              <p>© 2024 KYC Platform. All rights reserved.</p>
            </div>
          </div>
        </body>
      </html>
    `,
    text: `Hello ${data.firstName},\n\nYour KYC documents need review. Reason: ${data.rejectionReason}\n\nPlease resubmit: ${data.resubmitUrl}`,
  }),

  propertyManagerInvitation: (data: EmailData): EmailTemplate => ({
    subject: `You've been invited to join ${data.developerName}'s team`,
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #374151; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #3b82f6; color: white; padding: 30px 20px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background: #ffffff; padding: 30px 20px; border: 1px solid #e5e7eb; }
            .footer { background: #f9fafb; padding: 20px; text-align: center; border-radius: 0 0 8px 8px; font-size: 14px; color: #6b7280; }
            .button { display: inline-block; background: #3b82f6; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: 600; }
            .invite-box { background: #eff6ff; padding: 15px; border-radius: 6px; border-left: 4px solid #3b82f6; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Team Invitation</h1>
            </div>
            <div class="content">
              <h2>Hello ${data.firstName},</h2>
              <p>You've been invited to join the KYC Platform as a Property Manager for <strong>${data.developerName}</strong>.</p>
              
              <div class="invite-box">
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
              
              <p>Best regards,<br>The KYC Platform Team</p>
            </div>
            <div class="footer">
              <p>© 2024 KYC Platform. All rights reserved.</p>
            </div>
          </div>
        </body>
      </html>
    `,
    text: `You've been invited to join ${data.developerName}'s team as a Property Manager. Accept invitation: ${data.acceptUrl}`,
  }),

  invitationAccepted: (data: EmailData): EmailTemplate => ({
    subject: `${data.managerName} has accepted your invitation`,
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #374151; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #10b981; color: white; padding: 30px 20px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background: #ffffff; padding: 30px 20px; border: 1px solid #e5e7eb; }
            .footer { background: #f9fafb; padding: 20px; text-align: center; border-radius: 0 0 8px 8px; font-size: 14px; color: #6b7280; }
            .button { display: inline-block; background: #10b981; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: 600; }
            .success-box { background: #f0fdf4; padding: 15px; border-radius: 6px; border-left: 4px solid #10b981; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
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
                <a href="${data.teamUrl}" class="button">Manage Team</a>
              </p>
              
              <p>You can now collaborate effectively on your projects!</p>
              
              <p>Best regards,<br>The KYC Platform Team</p>
            </div>
            <div class="footer">
              <p>© 2024 KYC Platform. All rights reserved.</p>
            </div>
          </div>
        </body>
      </html>
    `,
    text: `${data.managerName} has accepted your invitation to join your team. Manage team: ${data.teamUrl}`,
  }),
}
