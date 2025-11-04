import { NextRequest, NextResponse } from 'next/server'
import type { 
  FundingShortfall, 
  FundingShortfallAction, 
  FundingActionExecution 
} from '@/lib/funding-shortfall-types'

// In a real application, this would connect to your database
let mockShortfalls: FundingShortfall[] = []

// Mock execution tracking
let executionHistory: FundingActionExecution[] = []

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const priority = searchParams.get('priority')

    let filteredShortfalls = mockShortfalls

    if (status) {
      filteredShortfalls = filteredShortfalls.filter(s => s.status === status)
    }

    if (priority) {
      filteredShortfalls = filteredShortfalls.filter(s => s.priority === priority)
    }

    return NextResponse.json({
      success: true,
      data: filteredShortfalls,
      total: filteredShortfalls.length,
      filters: { status, priority }
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch funding shortfalls' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { shortfallId, action, details, adminId } = body

    // Validate required fields
    if (!shortfallId || !action || !adminId) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Find the shortfall
    const shortfallIndex = mockShortfalls.findIndex(s => s.id === shortfallId)
    if (shortfallIndex === -1) {
      return NextResponse.json(
        { success: false, error: 'Funding shortfall not found' },
        { status: 404 }
      )
    }

    const shortfall = mockShortfalls[shortfallIndex]

    // Execute the action based on type
    const execution = await executeAction(shortfall, action, details, adminId)

    // Update shortfall status
    mockShortfalls[shortfallIndex] = {
      ...shortfall,
      selectedAction: action,
      decisionStatus: 'executed',
      decisionMadeAt: new Date(),
      decisionMadeBy: adminId,
      actionDetails: details,
      status: getNewStatus(action),
      updatedAt: new Date()
    }

    // Save execution record
    executionHistory.push(execution)

    return NextResponse.json({
      success: true,
      data: mockShortfalls[shortfallIndex],
      execution: execution
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to execute action' },
      { status: 500 }
    )
  }
}

async function executeAction(
  shortfall: FundingShortfall, 
  action: FundingShortfallAction, 
  details: any, 
  adminId: string
): Promise<FundingActionExecution> {
  const execution: FundingActionExecution = {
    id: `exec-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    shortfallId: shortfall.id,
    action,
    executedBy: adminId,
    executedAt: new Date(),
    parameters: details,
    result: {
      success: true,
      affectedInvestors: shortfall.impact.investorCount,
      totalAmount: 0,
      completedAt: new Date()
    },
    auditTrail: [{
      timestamp: new Date(),
      action: 'execution_started',
      details: `Started ${action} for project ${shortfall.project.projectName}`,
      actor: adminId
    }]
  }

  // Simulate different execution processes based on action type
  switch (action) {
    case 'return_funds':
      execution.result.totalAmount = shortfall.currentAmount
      execution.auditTrail.push({
        timestamp: new Date(),
        action: 'refund_initiated',
        details: `Initiated refunds totaling ${shortfall.currentAmount} with ${details.processingFee || 2.5}% processing fee`,
        actor: adminId
      })
      // In real implementation: Process refunds through payment system
      break

    case 'cover_gap':
      execution.result.totalAmount = details.coverageAmount || shortfall.shortfallAmount
      execution.auditTrail.push({
        timestamp: new Date(),
        action: 'gap_coverage_allocated',
        details: `Allocated ${execution.result.totalAmount} from ${details.coverageSource}`,
        actor: adminId
      })
      // In real implementation: Allocate funds from specified source
      break

    case 'extend_marketing':
      execution.result.totalAmount = details.marketingBudget || 15000
      execution.auditTrail.push({
        timestamp: new Date(),
        action: 'marketing_extension_approved',
        details: `Extended deadline by ${details.extensionDays || 30} days with ${execution.result.totalAmount} marketing budget`,
        actor: adminId
      })
      // In real implementation: Update project timeline and allocate marketing budget
      break

    case 'scale_project':
      execution.result.totalAmount = shortfall.currentAmount
      execution.auditTrail.push({
        timestamp: new Date(),
        action: 'project_scaled',
        details: `Scaled project to ${details.scalingFactor || 80}% of original scope`,
        actor: adminId
      })
      // In real implementation: Update project scope and investor agreements
      break
  }

  execution.auditTrail.push({
    timestamp: new Date(),
    action: 'execution_completed',
    details: `Successfully completed ${action} execution`,
    actor: adminId
  })

  return execution
}

function getNewStatus(action: FundingShortfallAction) {
  switch (action) {
    case 'return_funds': return 'funds_returned'
    case 'cover_gap': return 'gap_covered'
    case 'extend_marketing': return 'extended'
    case 'scale_project': return 'extended'
    default: return 'decision_pending'
  }
}

// Helper endpoint to get execution history
export async function getExecutionHistory(shortfallId?: string) {
  if (shortfallId) {
    return executionHistory.filter(e => e.shortfallId === shortfallId)
  }
  return executionHistory
}

// Helper to initialize mock data for testing
export function initializeMockData() {
  mockShortfalls = [
    {
      id: "shortfall-hardy-st-001",
      projectId: "proj-hardy-st-004",
      project: {
        projectId: "proj-hardy-st-004",
        projectName: "Hardy Street Development",
        projectType: "residential",
        totalInvestors: 18,
        leadDeveloper: "Meridian Development Group",
        complianceStatus: "compliant"
      },
      targetAmount: 2850000,
      currentAmount: 2280000,
      shortfallAmount: 570000,
      shortfallPercentage: 20,
      minimumViableAmount: 2280000,
      originalDeadline: new Date("2024-11-15"),
      currentDeadline: new Date("2024-11-15"),
      detectedAt: new Date("2024-11-13"),
      recommendedAction: "extend_marketing",
      decisionStatus: "pending",
      impact: {
        investorCount: 18,
        developmentTimeline: 14,
        returnAdjustment: -2.5,
        riskLevelChange: "increased",
        complianceImpact: "minor"
      },
      notifications: [],
      status: "decision_pending",
      priority: "high",
      assignedTo: "admin-finance-1",
      createdAt: new Date("2024-11-13"),
      updatedAt: new Date("2024-11-13")
    }
    // Add more mock data as needed
  ]
}