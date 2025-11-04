import { NextRequest, NextResponse } from 'next/server'

// Types for distribution status
interface DistributionStatus {
  investorId: string
  projectId: string
  status: 'pending_choice' | 'choice_submitted' | 'processing' | 'completed' | 'failed'
  choice?: {
    type: 'cashout' | 'reinvest' | 'split'
    cashoutAmount?: number
    reinvestAmount?: number
    reinvestProjectId?: string
    splitPercentage?: number
  }
  transactions?: Array<{
    id: string
    type: 'cashout' | 'reinvestment'
    amount: number
    status: 'pending' | 'processing' | 'completed' | 'failed'
    projectId?: string
    completedAt?: string
    estimatedCompletion?: string
  }>
  submittedAt?: string
  lastUpdated: string
}

// Mock distribution status data
const mockDistributionStatuses: Record<string, DistributionStatus> = {
  'hardy-st-duplex-inv-1': {
    investorId: 'inv-1',
    projectId: 'hardy-st-duplex',
    status: 'pending_choice',
    lastUpdated: new Date().toISOString()
  },
  'hardy-st-duplex-inv-2': {
    investorId: 'inv-2',
    projectId: 'hardy-st-duplex',
    status: 'completed',
    choice: {
      type: 'split',
      cashoutAmount: 1062500,
      reinvestAmount: 1062500,
      reinvestProjectId: 'sydney-harbor-view',
      splitPercentage: 50
    },
    transactions: [
      {
        id: 'txn-cashout-1234567890',
        type: 'cashout',
        amount: 1062500,
        status: 'completed',
        completedAt: '2027-05-20T10:30:00Z'
      },
      {
        id: 'txn-reinvest-1234567891',
        type: 'reinvestment',
        amount: 1062500,
        status: 'completed',
        projectId: 'sydney-harbor-view',
        completedAt: '2027-05-20T11:15:00Z'
      }
    ],
    submittedAt: '2027-05-20T09:00:00Z',
    lastUpdated: '2027-05-20T11:15:00Z'
  }
}

// Get distribution status for a specific investor and project
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const projectId = searchParams.get('projectId')
    const investorId = searchParams.get('investorId')

    if (!projectId || !investorId) {
      return NextResponse.json(
        { success: false, error: 'Project ID and Investor ID are required' },
        { status: 400 }
      )
    }

    const statusKey = `${projectId}-${investorId}`
    const distributionStatus = mockDistributionStatuses[statusKey]

    if (!distributionStatus) {
      // Return default pending status for new distributions
      return NextResponse.json({
        success: true,
        data: {
          investorId,
          projectId,
          status: 'pending_choice',
          lastUpdated: new Date().toISOString()
        }
      })
    }

    return NextResponse.json({
      success: true,
      data: distributionStatus
    })

  } catch (error) {
    console.error('Error fetching distribution status:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch distribution status' },
      { status: 500 }
    )
  }
}

// Update distribution status (called after processing distribution choice)
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { projectId, investorId, status, choice, transactions } = body

    if (!projectId || !investorId || !status) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const statusKey = `${projectId}-${investorId}`
    
    // Update the distribution status
    mockDistributionStatuses[statusKey] = {
      investorId,
      projectId,
      status,
      choice,
      transactions,
      submittedAt: choice ? new Date().toISOString() : undefined,
      lastUpdated: new Date().toISOString()
    }

    return NextResponse.json({
      success: true,
      data: mockDistributionStatuses[statusKey]
    })

  } catch (error) {
    console.error('Error updating distribution status:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update distribution status' },
      { status: 500 }
    )
  }
}

// Get all distribution statuses for a project (admin view)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { projectId } = body

    if (!projectId) {
      return NextResponse.json(
        { success: false, error: 'Project ID is required' },
        { status: 400 }
      )
    }

    // Filter statuses by project ID
    const projectStatuses = Object.values(mockDistributionStatuses)
      .filter(status => status.projectId === projectId)

    // Calculate summary statistics
    const summary = {
      total: projectStatuses.length,
      pending: projectStatuses.filter(s => s.status === 'pending_choice').length,
      submitted: projectStatuses.filter(s => s.status === 'choice_submitted').length,
      processing: projectStatuses.filter(s => s.status === 'processing').length,
      completed: projectStatuses.filter(s => s.status === 'completed').length,
      failed: projectStatuses.filter(s => s.status === 'failed').length,
      totalCashout: projectStatuses
        .filter(s => s.choice?.cashoutAmount)
        .reduce((sum, s) => sum + (s.choice?.cashoutAmount || 0), 0),
      totalReinvestment: projectStatuses
        .filter(s => s.choice?.reinvestAmount)
        .reduce((sum, s) => sum + (s.choice?.reinvestAmount || 0), 0)
    }

    return NextResponse.json({
      success: true,
      data: {
        statuses: projectStatuses,
        summary
      }
    })

  } catch (error) {
    console.error('Error fetching project distribution statuses:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch project distribution statuses' },
      { status: 500 }
    )
  }
}