import { NextRequest, NextResponse } from 'next/server'

// Mock database for quarterly updates
const quarterlyUpdates: any[] = [
  {
    id: 'update-hardy-st-q3-2025',
    projectId: 'hardy-st-duplex',
    projectName: '25 Hardy St Duplex',
    quarter: 'Q3',
    year: 2025,
    title: 'Q3 2025 Progress Update - Construction Milestone Reached',
    summary: 'Excellent progress this quarter with foundation work completed and framing 80% complete. Project remains on schedule and within budget.',
    content: `Dear Investors,

We are pleased to provide you with the Q3 2025 update for the 25 Hardy St Duplex project. This quarter has shown remarkable progress across all construction phases.

🏗️ Construction Highlights:
- Foundation and slab work: 100% complete
- Framing and structural work: 80% complete
- Plumbing rough-in: 60% complete
- Electrical rough-in: 65% complete

💰 Financial Performance:
- Total budget: $2,950,000
- Spent to date: $1,770,000 (60% utilization)
- Remaining budget: $1,180,000
- No cost overruns or unexpected expenses

📅 Timeline Update:
- Project completion: On track for Q2 2026
- Pre-sales: 2 inquiries, 1 conditional offer
- Marketing launch: Planned for Q4 2025

🔍 Upcoming Milestones (Q4 2025):
- Complete framing and roofing
- Install windows and doors
- Begin internal fit-out work
- Obtain pre-sale agreements

The project continues to meet all quality standards and regulatory requirements. Weather conditions have been favorable, allowing construction to proceed ahead of schedule in some areas.

We thank you for your continued confidence and look forward to sharing more positive updates next quarter.

Best regards,
Hardy St Project Management Team`,
    budgetAllocated: '2950000',
    budgetSpent: '1770000',
    milestonesCompleted: '12',
    milestonesTotal: '20',
    expectedCompletion: '2026-06-30',
    attachments: [
      {
        id: 'att-1',
        name: 'Q3_Construction_Photos.pdf',
        size: 3200000,
        type: 'application/pdf',
        url: '/uploads/hardy-st/Q3_Construction_Photos.pdf'
      },
      {
        id: 'att-2',
        name: 'Financial_Summary_Q3.xlsx',
        size: 245000,
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        url: '/uploads/hardy-st/Financial_Summary_Q3.xlsx'
      }
    ],
    createdAt: '2025-10-15T09:00:00Z',
    sentAt: '2025-10-15T10:30:00Z',
    recipientCount: 2,
    status: 'sent',
    createdBy: {
      id: 'pm-1',
      name: 'Sarah Wilson',
      role: 'property_manager'
    },
    deliveryStatus: {
      sent: 2,
      failed: 0,
      total: 2
    }
  }
]

// GET - Retrieve quarterly updates
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const projectId = searchParams.get('projectId')
    const investorId = searchParams.get('investorId')
    const quarter = searchParams.get('quarter')
    const year = searchParams.get('year')
    const status = searchParams.get('status')
    const limit = parseInt(searchParams.get('limit') || '10')
    const offset = parseInt(searchParams.get('offset') || '0')

    let filteredUpdates = [...quarterlyUpdates]

    // Apply filters
    if (projectId) {
      filteredUpdates = filteredUpdates.filter(update => update.projectId === projectId)
    }

    if (quarter) {
      filteredUpdates = filteredUpdates.filter(update => update.quarter === quarter)
    }

    if (year) {
      filteredUpdates = filteredUpdates.filter(update => update.year === parseInt(year))
    }

    if (status) {
      filteredUpdates = filteredUpdates.filter(update => update.status === status)
    }

    // Sort by creation date (newest first)
    filteredUpdates.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

    // Apply pagination
    const total = filteredUpdates.length
    const paginatedUpdates = filteredUpdates.slice(offset, offset + limit)

    // If investorId is provided, filter the view for investor-specific data
    const responseUpdates = investorId 
      ? paginatedUpdates.map(update => ({
          ...update,
          // Remove sensitive data for investor view
          deliveryStatus: undefined,
          createdBy: undefined
        }))
      : paginatedUpdates

    return NextResponse.json({
      success: true,
      data: {
        updates: responseUpdates,
        pagination: {
          total,
          limit,
          offset,
          hasMore: offset + limit < total
        }
      }
    })

  } catch (error) {
    console.error('Error fetching quarterly updates:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch quarterly updates' },
      { status: 500 }
    )
  }
}

// POST - Create a new quarterly update
export async function POST(request: NextRequest) {
  try {
    const updateData = await request.json()

    // Validate required fields
    const requiredFields = ['projectId', 'quarter', 'year', 'title', 'summary', 'content']
    const missingFields = requiredFields.filter(field => !updateData[field])
    
    if (missingFields.length > 0) {
      return NextResponse.json(
        { 
          success: false, 
          error: `Missing required fields: ${missingFields.join(', ')}` 
        },
        { status: 400 }
      )
    }

    // Create the update object
    const newUpdate = {
      id: updateData.id || `update-${Date.now()}`,
      projectId: updateData.projectId,
      projectName: updateData.projectName || 'Unknown Project',
      quarter: updateData.quarter,
      year: parseInt(updateData.year),
      title: updateData.title,
      summary: updateData.summary,
      content: updateData.content,
      budgetAllocated: updateData.budgetAllocated || '0',
      budgetSpent: updateData.budgetSpent || '0',
      milestonesCompleted: updateData.milestonesCompleted || '0',
      milestonesTotal: updateData.milestonesTotal || '0',
      expectedCompletion: updateData.expectedCompletion || null,
      attachments: updateData.attachments || [],
      createdAt: new Date().toISOString(),
      sentAt: updateData.status === 'sent' ? new Date().toISOString() : null,
      recipientCount: updateData.recipientCount || 0,
      status: updateData.status || 'draft',
      createdBy: {
        id: 'current-user', // In real app, get from auth context
        name: 'Property Manager',
        role: 'property_manager'
      },
      deliveryStatus: updateData.deliveryStatus || null
    }

    // Check for duplicate updates (same project, quarter, year)
    const existingUpdate = quarterlyUpdates.find(update => 
      update.projectId === newUpdate.projectId &&
      update.quarter === newUpdate.quarter &&
      update.year === newUpdate.year &&
      update.id !== newUpdate.id
    )

    if (existingUpdate) {
      return NextResponse.json(
        { 
          success: false, 
          error: `A ${newUpdate.quarter} ${newUpdate.year} update already exists for this project` 
        },
        { status: 409 }
      )
    }

    // Save the update
    quarterlyUpdates.push(newUpdate)

    console.log(`✅ Quarterly update created: ${newUpdate.id}`)

    return NextResponse.json({
      success: true,
      data: newUpdate,
      message: 'Quarterly update created successfully'
    })

  } catch (error) {
    console.error('Error creating quarterly update:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to create quarterly update',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

// PUT - Update an existing quarterly update
export async function PUT(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const updateId = searchParams.get('id')
    const updateData = await request.json()

    if (!updateId) {
      return NextResponse.json(
        { success: false, error: 'Update ID is required' },
        { status: 400 }
      )
    }

    const updateIndex = quarterlyUpdates.findIndex(update => update.id === updateId)
    
    if (updateIndex === -1) {
      return NextResponse.json(
        { success: false, error: 'Update not found' },
        { status: 404 }
      )
    }

    // Update the record
    const existingUpdate = quarterlyUpdates[updateIndex]
    const updatedUpdate = {
      ...existingUpdate,
      ...updateData,
      id: existingUpdate.id, // Preserve the original ID
      createdAt: existingUpdate.createdAt, // Preserve creation time
      updatedAt: new Date().toISOString()
    }

    quarterlyUpdates[updateIndex] = updatedUpdate

    console.log(`✅ Quarterly update updated: ${updateId}`)

    return NextResponse.json({
      success: true,
      data: updatedUpdate,
      message: 'Quarterly update updated successfully'
    })

  } catch (error) {
    console.error('Error updating quarterly update:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update quarterly update' },
      { status: 500 }
    )
  }
}

// DELETE - Delete a quarterly update
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const updateId = searchParams.get('id')

    if (!updateId) {
      return NextResponse.json(
        { success: false, error: 'Update ID is required' },
        { status: 400 }
      )
    }

    const updateIndex = quarterlyUpdates.findIndex(update => update.id === updateId)
    
    if (updateIndex === -1) {
      return NextResponse.json(
        { success: false, error: 'Update not found' },
        { status: 404 }
      )
    }

    // Check if update has been sent (optional business rule)
    const update = quarterlyUpdates[updateIndex]
    if (update.status === 'sent') {
      return NextResponse.json(
        { success: false, error: 'Cannot delete updates that have been sent to investors' },
        { status: 400 }
      )
    }

    // Remove the update
    quarterlyUpdates.splice(updateIndex, 1)

    console.log(`🗑️ Quarterly update deleted: ${updateId}`)

    return NextResponse.json({
      success: true,
      message: 'Quarterly update deleted successfully'
    })

  } catch (error) {
    console.error('Error deleting quarterly update:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to delete quarterly update' },
      { status: 500 }
    )
  }
}