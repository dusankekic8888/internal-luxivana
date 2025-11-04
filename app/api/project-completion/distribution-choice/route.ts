import { NextRequest, NextResponse } from 'next/server'
import { headers } from 'next/headers'

// Types for distribution choice
interface DistributionChoice {
  type: 'cashout' | 'reinvest' | 'split'
  cashoutAmount?: number
  reinvestAmount?: number
  reinvestProjectId?: string
  splitPercentage?: number
}

interface ProcessDistributionRequest {
  projectId: string
  investorId: string
  choice: DistributionChoice
}

// Mock data for available projects (would come from database in real app)
const mockAvailableProjects = [
  {
    id: 'sydney-harbor-view',
    name: 'Sydney Harbor View Apartments',
    type: 'residential' as const,
    minInvestment: 50000,
    expectedROI: 18.5,
    duration: '24 months',
    status: 'open' as const,
    fundingGoal: 3500000,
    currentFunding: 1200000
  },
  {
    id: 'melbourne-commercial-tower',
    name: 'Melbourne CBD Commercial Tower',
    type: 'commercial' as const,
    minInvestment: 100000,
    expectedROI: 22.0,
    duration: '30 months',
    status: 'funding' as const,
    fundingGoal: 8500000,
    currentFunding: 6200000
  },
  {
    id: 'brisbane-mixed-development',
    name: 'Brisbane South Bank Mixed Development',
    type: 'mixed' as const,
    minInvestment: 75000,
    expectedROI: 20.2,
    duration: '36 months',
    status: 'open' as const,
    fundingGoal: 5200000,
    currentFunding: 800000
  }
]

// Process distribution choice
export async function POST(request: NextRequest) {
  try {
    const body: ProcessDistributionRequest = await request.json()
    const { projectId, investorId, choice } = body

    // Validate request
    if (!projectId || !investorId || !choice) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Validate distribution choice
    const validationError = validateDistributionChoice(choice)
    if (validationError) {
      return NextResponse.json(
        { success: false, error: validationError },
        { status: 400 }
      )
    }

    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Process the distribution choice
    const result = await processDistributionChoice(projectId, investorId, choice)

    if (result.success) {
      return NextResponse.json({
        success: true,
        data: result,
        message: getSuccessMessage(choice)
      })
    } else {
      return NextResponse.json(
        { success: false, error: result.error },
        { status: 500 }
      )
    }

  } catch (error) {
    console.error('Error processing distribution choice:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// Get available projects for reinvestment
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const minAmount = searchParams.get('minAmount')
    const projectType = searchParams.get('type')

    let availableProjects = [...mockAvailableProjects]

    // Filter by minimum investment amount
    if (minAmount) {
      const minAmountNum = parseInt(minAmount)
      availableProjects = availableProjects.filter(
        project => project.minInvestment <= minAmountNum
      )
    }

    // Filter by project type
    if (projectType && projectType !== 'all') {
      availableProjects = availableProjects.filter(
        project => project.type === projectType
      )
    }

    // Only return projects that are open or in funding phase
    availableProjects = availableProjects.filter(
      project => project.status === 'open' || project.status === 'funding'
    )

    return NextResponse.json({
      success: true,
      data: availableProjects
    })

  } catch (error) {
    console.error('Error fetching available projects:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch available projects' },
      { status: 500 }
    )
  }
}

// Validate distribution choice
function validateDistributionChoice(choice: DistributionChoice): string | null {
  const { type, cashoutAmount, reinvestAmount, reinvestProjectId, splitPercentage } = choice

  // Validate distribution type
  if (!['cashout', 'reinvest', 'split'].includes(type)) {
    return 'Invalid distribution type'
  }

  // Validate reinvestment selections
  if ((type === 'reinvest' || type === 'split') && !reinvestProjectId) {
    return 'Project selection is required for reinvestment'
  }

  // Validate split percentage
  if (type === 'split') {
    if (splitPercentage === undefined || splitPercentage < 0 || splitPercentage > 100) {
      return 'Split percentage must be between 0 and 100'
    }
  }

  // Validate amounts are positive
  if (cashoutAmount !== undefined && cashoutAmount < 0) {
    return 'Cashout amount cannot be negative'
  }

  if (reinvestAmount !== undefined && reinvestAmount < 0) {
    return 'Reinvestment amount cannot be negative'
  }

  // Validate minimum investment requirements
  if (reinvestAmount && reinvestProjectId) {
    const project = mockAvailableProjects.find(p => p.id === reinvestProjectId)
    if (project && reinvestAmount < project.minInvestment) {
      return `Reinvestment amount must be at least ${formatCurrency(project.minInvestment)} for ${project.name}`
    }
  }

  return null
}

// Process distribution choice (would integrate with payment system and database)
async function processDistributionChoice(
  projectId: string, 
  investorId: string, 
  choice: DistributionChoice
) {
  try {
    // In real implementation, this would:
    // 1. Update investor distribution status in database
    // 2. Process cashout payments via payment gateway
    // 3. Create new investment records for reinvestments
    // 4. Send confirmation emails
    // 5. Update project funding status

    const transactions = []

    // Process cashout transaction
    if (choice.cashoutAmount && choice.cashoutAmount > 0) {
      transactions.push({
        id: `txn-cashout-${Date.now()}`,
        type: 'cashout',
        amount: choice.cashoutAmount,
        status: 'pending',
        estimatedCompletion: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000) // 3 days
      })
    }

    // Process reinvestment transaction
    if (choice.reinvestAmount && choice.reinvestAmount > 0 && choice.reinvestProjectId) {
      transactions.push({
        id: `txn-reinvest-${Date.now()}`,
        type: 'reinvestment',
        amount: choice.reinvestAmount,
        projectId: choice.reinvestProjectId,
        status: 'processing',
        estimatedCompletion: new Date(Date.now() + 24 * 60 * 60 * 1000) // 1 day
      })
    }

    return {
      success: true,
      transactionId: `dist-${projectId}-${investorId}-${Date.now()}`,
      transactions,
      choice,
      processedAt: new Date().toISOString(),
      estimatedCompletion: {
        cashout: choice.cashoutAmount ? '1-3 business days' : null,
        reinvestment: choice.reinvestAmount ? '24 hours' : null
      }
    }

  } catch (error) {
    return {
      success: false,
      error: 'Failed to process distribution choice'
    }
  }
}

// Generate success message based on choice type
function getSuccessMessage(choice: DistributionChoice): string {
  switch (choice.type) {
    case 'cashout':
      return `✅ Cashout request submitted successfully! Your payment of ${formatCurrency(choice.cashoutAmount || 0)} will be processed within 1-3 business days.`
    
    case 'reinvest':
      return `✅ Reinvestment request submitted successfully! Your investment of ${formatCurrency(choice.reinvestAmount || 0)} will be allocated to the selected project within 24 hours.`
    
    case 'split':
      return `✅ Split distribution request submitted successfully! Your cashout of ${formatCurrency(choice.cashoutAmount || 0)} will be processed within 1-3 business days, and your reinvestment of ${formatCurrency(choice.reinvestAmount || 0)} will be allocated within 24 hours.`
    
    default:
      return '✅ Distribution request submitted successfully!'
  }
}

// Helper function to format currency
function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-AU', {
    style: 'currency',
    currency: 'AUD',
    minimumFractionDigits: 0,
  }).format(amount)
}