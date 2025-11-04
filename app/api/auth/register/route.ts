import { NextRequest, NextResponse } from 'next/server'
import { randomBytes, createHash } from 'crypto'

export async function POST(request: NextRequest) {
  try {
    const { email, password, userRole, firstName, lastName } = await request.json()

    if (!email || !password || !userRole || !firstName || !lastName) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      )
    }

    // Validate user role
    const validRoles = ['investor', 'developer', 'property_manager', 'admin']
    if (!validRoles.includes(userRole)) {
      return NextResponse.json(
        { error: 'Invalid user role' },
        { status: 400 }
      )
    }

    // Generate user ID and verification token
    const userId = `${userRole}_${randomBytes(8).toString('hex')}`
    const verificationToken = randomBytes(32).toString('hex')
    const passwordHash = createHash('sha256').update(password).digest('hex')

    // Create user record (in real app, save to database)
    const user = {
      userId,
      email,
      passwordHash,
      firstName,
      lastName,
      userRole,
      emailVerified: false,
      verificationToken,
      kycStatus: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    // Send verification email (simulated)
    const verificationLink = `${process.env.NEXT_PUBLIC_APP_URL}/auth/verify-email?token=${verificationToken}&userId=${userId}`
    
    console.log('User registered:', {
      userId,
      email,
      userRole,
      verificationLink
    })

    // Simulate email sending
    await sendVerificationEmail(email, firstName, verificationLink)

    return NextResponse.json({
      success: true,
      userId,
      message: 'Registration successful. Please check your email to verify your account.',
      verificationLink // For demo purposes only
    })

  } catch (error) {
    console.error('Registration error:', error)
    return NextResponse.json(
      { error: 'Registration failed' },
      { status: 500 }
    )
  }
}

async function sendVerificationEmail(email: string, firstName: string, verificationLink: string) {
  // In a real application, this would integrate with an email service like:
  // - SendGrid
  // - AWS SES
  // - Mailgun
  // - Resend
  
  const emailContent = {
    to: email,
    subject: 'Verify your Luxivana account',
    html: `
      <div style="max-width: 600px; margin: 0 auto; font-family: Arial, sans-serif;">
        <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 20px; text-align: center;">
          <h1 style="color: white; margin: 0;">Luxivana</h1>
        </div>
        
        <div style="padding: 30px; background: #f9f9f9;">
          <h2 style="color: #333;">Welcome to Luxivana, ${firstName}!</h2>
          
          <p style="color: #666; line-height: 1.6;">
            Thank you for joining our platform. To complete your registration and start your KYC verification process, 
            please verify your email address by clicking the button below.
          </p>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="${verificationLink}" 
               style="background: #667eea; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; display: inline-block;">
              Verify Email Address
            </a>
          </div>
          
          <p style="color: #666; font-size: 14px;">
            If the button doesn't work, copy and paste this link into your browser:
            <br>
            <a href="${verificationLink}" style="color: #667eea; word-break: break-all;">
              ${verificationLink}
            </a>
          </p>
          
          <div style="border-top: 1px solid #ddd; margin-top: 30px; padding-top: 20px; color: #666; font-size: 12px;">
            <p>This verification link will expire in 24 hours.</p>
            <p>If you didn't create this account, please ignore this email.</p>
          </div>
        </div>
      </div>
    `
  }

  // Simulate email sending delay
  await new Promise(resolve => setTimeout(resolve, 1000))
  
  console.log('Email sent:', emailContent)
  return true
}