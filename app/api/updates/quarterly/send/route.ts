import { NextRequest, NextResponse } from 'next/server'

// Email template for quarterly updates
const createQuarterlyUpdateEmailTemplate = (
  recipientName: string,
  projectName: string,
  updateData: any,
  attachments: any[]
) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
    }).format(amount)
  }

  const budgetUtilization = updateData.budgetAllocated > 0 
    ? Math.round((updateData.budgetSpent / updateData.budgetAllocated) * 100) 
    : 0

  const projectCompletion = updateData.milestonesTotal > 0 
    ? Math.round((updateData.milestonesCompleted / updateData.milestonesTotal) * 100) 
    : 0

  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${updateData.quarter} ${updateData.year} Update - ${projectName}</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
            background-color: #f9fafb;
        }
        .header {
            background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
            color: white;
            padding: 30px 20px;
            border-radius: 12px 12px 0 0;
            text-align: center;
        }
        .header h1 {
            margin: 0;
            font-size: 24px;
            font-weight: 600;
        }
        .header p {
            margin: 8px 0 0 0;
            opacity: 0.9;
            font-size: 16px;
        }
        .content {
            background: white;
            padding: 30px;
            border-radius: 0 0 12px 12px;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }
        .greeting {
            font-size: 16px;
            margin-bottom: 20px;
        }
        .summary-box {
            background: #f0f9ff;
            border: 1px solid #0ea5e9;
            padding: 20px;
            border-radius: 8px;
            margin: 20px 0;
        }
        .metrics-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px;
            margin: 25px 0;
        }
        .metric-card {
            background: #f8fafc;
            padding: 20px;
            border-radius: 8px;
            border: 1px solid #e2e8f0;
            text-align: center;
        }
        .metric-value {
            font-size: 24px;
            font-weight: 700;
            color: #059669;
            margin: 8px 0;
        }
        .metric-label {
            font-size: 14px;
            color: #6b7280;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }
        .progress-bar {
            width: 100%;
            height: 8px;
            background-color: #e5e7eb;
            border-radius: 4px;
            overflow: hidden;
            margin: 8px 0;
        }
        .progress-fill {
            height: 100%;
            transition: width 0.3s ease;
        }
        .progress-budget {
            background-color: #3b82f6;
        }
        .progress-milestones {
            background-color: #059669;
        }
        .content-section {
            margin: 25px 0;
            padding: 20px;
            background: #fefefe;
            border-left: 4px solid #3b82f6;
            border-radius: 0 8px 8px 0;
        }
        .content-section h3 {
            margin: 0 0 15px 0;
            color: #1f2937;
            font-size: 18px;
        }
        .attachments-section {
            margin: 25px 0;
            padding: 20px;
            background: #f9fafb;
            border-radius: 8px;
            border: 1px solid #e5e7eb;
        }
        .attachment-item {
            display: flex;
            align-items: center;
            padding: 12px;
            background: white;
            border-radius: 6px;
            margin: 8px 0;
            border: 1px solid #e5e7eb;
        }
        .attachment-icon {
            width: 32px;
            height: 32px;
            background: #3b82f6;
            border-radius: 6px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-weight: bold;
            margin-right: 12px;
        }
        .footer {
            text-align: center;
            padding: 30px 20px;
            color: #6b7280;
            font-size: 14px;
            border-top: 1px solid #e5e7eb;
            margin-top: 30px;
        }
        .cta-button {
            display: inline-block;
            background: #059669;
            color: white;
            padding: 12px 24px;
            text-decoration: none;
            border-radius: 6px;
            font-weight: 600;
            margin: 20px 0;
        }
        @media (max-width: 600px) {
            .metrics-grid {
                grid-template-columns: 1fr;
            }
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>${updateData.quarter} ${updateData.year} Project Update</h1>
        <p>${projectName}</p>
    </div>

    <div class="content">
        <div class="greeting">
            <strong>Dear ${recipientName},</strong>
        </div>

        <p>We're excited to share the latest progress on your investment in <strong>${projectName}</strong>. Here's your comprehensive ${updateData.quarter} ${updateData.year} quarterly update.</p>

        <div class="summary-box">
            <h3 style="margin: 0 0 12px 0; color: #0c4a6e;">Executive Summary</h3>
            <p style="margin: 0;">${updateData.summary}</p>
        </div>

        <div class="metrics-grid">
            <div class="metric-card">
                <div class="metric-label">Project Completion</div>
                <div class="metric-value">${projectCompletion}%</div>
                <div class="progress-bar">
                    <div class="progress-fill progress-milestones" style="width: ${projectCompletion}%"></div>
                </div>
                <div style="font-size: 12px; color: #6b7280; margin-top: 4px;">
                    ${updateData.milestonesCompleted || 0} of ${updateData.milestonesTotal || 0} milestones
                </div>
            </div>

            <div class="metric-card">
                <div class="metric-label">Budget Utilization</div>
                <div class="metric-value">${budgetUtilization}%</div>
                <div class="progress-bar">
                    <div class="progress-fill progress-budget" style="width: ${budgetUtilization}%"></div>
                </div>
                <div style="font-size: 12px; color: #6b7280; margin-top: 4px;">
                    ${formatCurrency(parseInt(updateData.budgetSpent) || 0)} of ${formatCurrency(parseInt(updateData.budgetAllocated) || 0)}
                </div>
            </div>
        </div>

        ${updateData.expectedCompletion ? `
        <div style="background: #fef3c7; border: 1px solid #f59e0b; padding: 16px; border-radius: 8px; margin: 20px 0;">
            <strong>📅 Expected Completion:</strong> ${new Date(updateData.expectedCompletion).toLocaleDateString('en-AU', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
            })}
        </div>
        ` : ''}

        <div class="content-section">
            <h3>Detailed Update</h3>
            <div style="white-space: pre-line;">${updateData.content}</div>
        </div>

        ${attachments.length > 0 ? `
        <div class="attachments-section">
            <h3 style="margin: 0 0 15px 0;">📎 Attached Documents</h3>
            <p style="margin: 0 0 15px 0; color: #6b7280;">The following documents are included with this update:</p>
            ${attachments.map(attachment => `
            <div class="attachment-item">
                <div class="attachment-icon">
                    ${attachment.type.startsWith('image/') ? '🖼️' : 
                      attachment.type === 'application/pdf' ? '📄' : '📁'}
                </div>
                <div>
                    <div style="font-weight: 600;">${attachment.name}</div>
                    <div style="font-size: 12px; color: #6b7280;">${formatFileSize(attachment.size)}</div>
                </div>
            </div>
            `).join('')}
        </div>
        ` : ''}

        <div style="text-align: center; margin: 30px 0;">
            <a href="https://luxivana.com/dashboard/properties/${updateData.projectId}" class="cta-button">
                View Full Dashboard
            </a>
        </div>

        <div style="background: #f0f9ff; padding: 20px; border-radius: 8px; margin: 25px 0; border: 1px solid #0ea5e9;">
            <h4 style="margin: 0 0 10px 0; color: #0c4a6e;">💡 What's This Update About?</h4>
            <p style="margin: 0; font-size: 14px; color: #1e40af;">
                As part of our commitment to transparency, we provide quarterly updates on all active projects. 
                These updates include financial metrics, progress milestones, upcoming activities, and any important 
                developments that may affect your investment.
            </p>
        </div>
    </div>

    <div class="footer">
        <p><strong>Luxivana Property Management</strong></p>
        <p>📧 Email: updates@luxivana.com | 📞 Phone: +61 2 9000 0000</p>
        <p>🌐 Visit our <a href="https://luxivana.com/dashboard" style="color: #3b82f6;">investor dashboard</a> for real-time project updates</p>
        <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;">
        <p style="font-size: 12px; color: #9ca3af;">
            This email was sent to you as an investor in ${projectName}. 
            <br>If you have any questions about this update, please contact your property manager directly.
        </p>
    </div>
</body>
</html>
  `

  function formatFileSize(bytes: number): string {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }
}

// Send quarterly update emails
export async function POST(request: NextRequest) {
  try {
    const { update, recipients } = await request.json()

    if (!update || !recipients || !Array.isArray(recipients)) {
      return NextResponse.json(
        { success: false, error: 'Invalid request data' },
        { status: 400 }
      )
    }

    // Simulate email sending process
    const emailResults = []

    for (const recipient of recipients) {
      try {
        // Create personalized email content
        const emailHtml = createQuarterlyUpdateEmailTemplate(
          recipient.name,
          update.projectName || 'Your Investment Project',
          update,
          update.attachments || []
        )

        // In a real implementation, you would use a service like:
        // - SendGrid
        // - AWS SES
        // - Mailgun
        // - Resend
        // etc.

        // Simulate email API call
        const emailData = {
          to: recipient.email,
          from: 'updates@luxivana.com',
          subject: `${update.quarter} ${update.year} Update - ${update.projectName || 'Investment Project'}`,
          html: emailHtml,
          attachments: update.attachments?.map((att: any) => ({
            filename: att.name,
            content: att.url, // In real app, this would be the file buffer or URL
            contentType: att.type
          })) || []
        }

        // Simulate processing delay
        await new Promise(resolve => setTimeout(resolve, 100))

        emailResults.push({
          recipientId: recipient.id,
          email: recipient.email,
          status: 'sent',
          sentAt: new Date().toISOString(),
          messageId: `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
        })

        console.log(`✅ Email sent to ${recipient.email}`)

      } catch (error) {
        console.error(`❌ Failed to send email to ${recipient.email}:`, error)
        emailResults.push({
          recipientId: recipient.id,
          email: recipient.email,
          status: 'failed',
          error: error instanceof Error ? error.message : 'Unknown error'
        })
      }
    }

    // Calculate summary
    const successful = emailResults.filter(r => r.status === 'sent').length
    const failed = emailResults.filter(r => r.status === 'failed').length

    // Store update in database (simulated)
    const savedUpdate = {
      ...update,
      id: update.id || `update-${Date.now()}`,
      sentAt: new Date().toISOString(),
      emailResults,
      deliveryStatus: {
        sent: successful,
        failed: failed,
        total: recipients.length
      }
    }

    console.log(`📧 Quarterly update sent: ${successful} successful, ${failed} failed`)

    return NextResponse.json({
      success: true,
      data: savedUpdate,
      summary: {
        totalRecipients: recipients.length,
        successful,
        failed,
        message: `Quarterly update sent successfully to ${successful} of ${recipients.length} investors`
      }
    })

  } catch (error) {
    console.error('Error sending quarterly update emails:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to send quarterly update emails',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

// Get email templates
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const templateType = searchParams.get('template')

    if (templateType === 'preview') {
      // Return a preview of the email template
      const sampleData = {
        quarter: 'Q3',
        year: '2025',
        title: 'Q3 2025 Progress Update - Construction Milestone Reached',
        summary: 'We are pleased to report significant progress this quarter, with construction reaching the 75% completion milestone ahead of schedule. The project remains on budget and we anticipate completion by Q2 2026.',
        content: `Dear Investors,

This quarter has been marked by exceptional progress across all areas of the project. Here are the key highlights:

🏗️ Construction Progress
- Foundation work completed (100%)
- Structural framework completed (95%)
- Roofing and weatherproofing in progress (80%)
- All major milestones achieved on or ahead of schedule

💰 Financial Update
- Budget utilization remains at 68%, well within projected parameters
- No significant cost overruns or unexpected expenses
- Strong cost control measures continue to be effective

📅 Timeline Update
- Project remains on track for Q2 2026 completion
- Pre-sales activity has exceeded expectations
- Marketing campaign launching next quarter

We appreciate your continued confidence in this project and look forward to sharing more positive updates in the coming quarter.

Best regards,
Property Management Team`,
        budgetAllocated: '2500000',
        budgetSpent: '1700000',
        milestonesCompleted: '15',
        milestonesTotal: '20',
        expectedCompletion: '2026-06-30',
        projectId: 'sample-project',
        projectName: 'Sample Development Project'
      }

      const sampleAttachments = [
        {
          id: 'att-1',
          name: 'Q3_Progress_Photos.pdf',
          size: 2450000,
          type: 'application/pdf'
        },
        {
          id: 'att-2',
          name: 'Financial_Report_Q3.xlsx',
          size: 156000,
          type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        }
      ]

      const previewHtml = createQuarterlyUpdateEmailTemplate(
        'John Investor',
        'Sample Development Project',
        sampleData,
        sampleAttachments
      )

      return new Response(previewHtml, {
        headers: { 'Content-Type': 'text/html' }
      })
    }

    return NextResponse.json({
      success: true,
      templates: [
        {
          id: 'quarterly-update',
          name: 'Quarterly Project Update',
          description: 'Comprehensive quarterly update email with metrics, progress, and attachments',
          variables: [
            'recipientName',
            'projectName',
            'quarter',
            'year',
            'title',
            'summary',
            'content',
            'budgetAllocated',
            'budgetSpent',
            'milestonesCompleted',
            'milestonesTotal',
            'expectedCompletion',
            'attachments'
          ]
        }
      ]
    })

  } catch (error) {
    console.error('Error fetching email templates:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch email templates' },
      { status: 500 }
    )
  }
}