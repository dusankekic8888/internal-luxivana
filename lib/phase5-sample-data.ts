import {
  Milestone,
  FundingRequest,
  MilestoneEvidence,
  Disbursement,
  MilestoneLedgerEntry,
  MilestoneReview,
  MilestoneDashboard,
  EscrowAccount,
  MilestoneNotification,
  ComplianceReminder,
  ExifData,
  GeoLocation,
  PayoutDestination,
  ChecklistItem
} from './phase5-types'

// Sample escrow accounts
export const sampleEscrowAccounts: EscrowAccount[] = [
  {
    id: "escrow-melbourne-1",
    projectId: "melbourne-cbd-dev",
    currency: "AUD",
    total_funded: 15750000,
    available_balance: 11250000,
    committed_amount: 2250000,
    disbursed_amount: 4500000,
    fees_deducted: 157500,
    retainage_held: 675000,
    last_updated: "2025-10-07T09:00:00Z",
    provider: "stripe",
    account_details: {
      account_id: "acct_melbourne_escrow",
      routing_number: "032100000",
      account_number: "****3456"
    }
  },
  {
    id: "escrow-sydney-1", 
    projectId: "sydney-debt-fund",
    currency: "AUD",
    total_funded: 25000000,
    available_balance: 18750000,
    committed_amount: 3125000,
    disbursed_amount: 6250000,
    fees_deducted: 250000,
    retainage_held: 937500,
    last_updated: "2025-10-07T09:00:00Z",
    provider: "bank",
    account_details: {
      bank_name: "Commonwealth Bank",
      account_number: "****7890",
      bsb: "062-001"
    }
  }
]

// Sample milestones
export const sampleMilestones: Milestone[] = [
  {
    id: "milestone-melb-1",
    projectId: "melbourne-cbd-dev",
    title: "Foundation & Basement Completion",
    description: "Complete excavation, foundation installation, basement waterproofing, and structural preparation for ground floor construction",
    weight_percent: 15,
    scheduled_date: "2025-09-15",
    status: "paid",
    retainage_percent: 5,
    dependencies: [],
    createdBy: "dev-melbourne-1",
    createdAt: "2025-01-15T00:00:00Z",
    updatedAt: "2025-09-20T16:00:00Z",
    completion_percentage: 100
  },
  {
    id: "milestone-melb-2",
    projectId: "melbourne-cbd-dev", 
    title: "Structural Frame - Levels 1-10",
    description: "Structural steel/concrete frame installation for levels 1-10, including core walls, lift shafts, and fire stairs",
    weight_percent: 25,
    scheduled_date: "2025-12-01",
    status: "requested",
    retainage_percent: 5,
    dependencies: ["milestone-melb-1"],
    createdBy: "dev-melbourne-1",
    createdAt: "2025-01-15T00:00:00Z",
    updatedAt: "2025-10-07T08:00:00Z",
    completion_percentage: 85
  },
  {
    id: "milestone-melb-3",
    projectId: "melbourne-cbd-dev",
    title: "Structural Frame - Levels 11-20", 
    description: "Complete upper level structural frame, roofing structure, and building envelope preparation",
    weight_percent: 20,
    scheduled_date: "2026-03-15",
    status: "draft",
    retainage_percent: 5,
    dependencies: ["milestone-melb-2"],
    createdBy: "dev-melbourne-1",
    createdAt: "2025-01-15T00:00:00Z",
    updatedAt: "2025-01-15T00:00:00Z"
  },
  {
    id: "milestone-melb-4",
    projectId: "melbourne-cbd-dev",
    title: "Mechanical & Electrical Rough-In",
    description: "HVAC, electrical, plumbing, and fire system rough-in installation throughout all levels",
    weight_percent: 15,
    scheduled_date: "2026-06-01",
    status: "draft",
    retainage_percent: 5,
    dependencies: ["milestone-melb-3"],
    createdBy: "dev-melbourne-1",
    createdAt: "2025-01-15T00:00:00Z",
    updatedAt: "2025-01-15T00:00:00Z"
  },
  {
    id: "milestone-melb-5",
    projectId: "melbourne-cbd-dev",
    title: "Interior Fit-out & Building Services",
    description: "Complete interior fit-out, building services commissioning, and final inspections",
    weight_percent: 20,
    scheduled_date: "2026-09-30",
    status: "draft",
    retainage_percent: 5,
    dependencies: ["milestone-melb-4"],
    createdBy: "dev-melbourne-1",
    createdAt: "2025-01-15T00:00:00Z",
    updatedAt: "2025-01-15T00:00:00Z"
  },
  {
    id: "milestone-melb-6",
    projectId: "melbourne-cbd-dev",
    title: "Practical Completion",
    description: "Practical completion certificate, defects rectification, and handover documentation",
    weight_percent: 5,
    scheduled_date: "2026-11-15",
    status: "draft",
    retainage_percent: 0,
    dependencies: ["milestone-melb-5"],
    createdBy: "dev-melbourne-1",
    createdAt: "2025-01-15T00:00:00Z",
    updatedAt: "2025-01-15T00:00:00Z"
  },
  // Sydney milestones
  {
    id: "milestone-syd-1",
    projectId: "sydney-debt-fund",
    title: "Portfolio Acquisition - Tranche 1",
    description: "Acquisition and due diligence completion for first 5 commercial properties in Sydney CBD",
    weight_percent: 30,
    scheduled_date: "2025-08-31",
    status: "paid",
    retainage_percent: 2,
    dependencies: [],
    createdBy: "dev-sydney-1",
    createdAt: "2025-01-20T00:00:00Z",
    updatedAt: "2025-09-05T14:00:00Z",
    completion_percentage: 100
  },
  {
    id: "milestone-syd-2",
    projectId: "sydney-debt-fund",
    title: "Portfolio Acquisition - Tranche 2",
    description: "Acquisition of remaining 7 properties and portfolio optimization strategy implementation",
    weight_percent: 25,
    scheduled_date: "2025-11-30",
    status: "under_review",
    retainage_percent: 2,
    dependencies: ["milestone-syd-1"],
    createdBy: "dev-sydney-1",
    createdAt: "2025-01-20T00:00:00Z",
    updatedAt: "2025-10-05T10:30:00Z",
    completion_percentage: 90
  },
  {
    id: "milestone-syd-3",
    projectId: "sydney-debt-fund",
    title: "Refinancing & Capital Optimization",
    description: "Complete refinancing of 8 properties with improved terms and capital structure optimization",
    weight_percent: 20,
    scheduled_date: "2026-02-28",
    status: "requested",
    retainage_percent: 2,
    dependencies: ["milestone-syd-2"],
    createdBy: "dev-sydney-1",
    createdAt: "2025-01-20T00:00:00Z",
    updatedAt: "2025-10-07T11:00:00Z",
    completion_percentage: 75
  }
]

// Sample funding requests
export const sampleFundingRequests: FundingRequest[] = [
  {
    id: "request-melb-2",
    milestoneId: "milestone-melb-2",
    requested_amount: 3937500, // 25% of 15.75M
    eligible_amount: 3937500,
    approved_amount: 3343750, // 85% completion
    currency: "AUD",
    payout_destination: {
      type: "stripe_connect",
      account_id: "acct_melbourne_dev_main"
    },
    status: "pending",
    reason_codes: [],
    created_at: "2025-10-07T08:00:00Z",
    updated_at: "2025-10-07T08:00:00Z"
  },
  {
    id: "request-syd-2",
    milestoneId: "milestone-syd-2",
    requested_amount: 6250000, // 25% of 25M
    eligible_amount: 6250000,
    approved_amount: 5625000, // 90% completion
    currency: "AUD",
    payout_destination: {
      type: "bank_account",
      bank_name: "ANZ Bank",
      account_number: "****1234",
      routing_number: "012003",
      account_holder: "Sydney Development Pty Ltd"
    },
    status: "approved",
    reason_codes: [],
    reviewer_id: "admin-1",
    reviewed_at: "2025-10-06T15:30:00Z",
    created_at: "2025-10-05T10:30:00Z",
    updated_at: "2025-10-06T15:30:00Z"
  },
  {
    id: "request-syd-3",
    milestoneId: "milestone-syd-3",
    requested_amount: 5000000, // 20% of 25M
    eligible_amount: 5000000,
    currency: "AUD",
    payout_destination: {
      type: "bank_account",
      bank_name: "ANZ Bank",
      account_number: "****1234",
      routing_number: "012003",
      account_holder: "Sydney Development Pty Ltd"
    },
    status: "pending",
    reason_codes: [],
    created_at: "2025-10-07T11:00:00Z",
    updated_at: "2025-10-07T11:00:00Z"
  }
]

// Sample evidence
export const sampleMilestoneEvidence: MilestoneEvidence[] = [
  {
    id: "evidence-1",
    milestoneId: "milestone-melb-2",
    type: "photo",
    title: "Structural Frame Progress - Level 8",
    description: "Structural steel installation complete to level 8, concrete pour in progress",
    file_url: "/placeholder.jpg",
    thumbnail_url: "/placeholder.jpg",
    file_size: 2457600,
    mime_type: "image/jpeg",
    exif_data: {
      camera_make: "Apple",
      camera_model: "iPhone 14 Pro",
      datetime_original: "2025-10-06T14:30:00Z",
      gps_latitude: -37.8136,
      gps_longitude: 144.9631,
      image_width: 4032,
      image_height: 3024
    },
    geo_location: {
      latitude: -37.8136,
      longitude: 144.9631,
      address: "123 Collins Street, Melbourne VIC 3000",
      within_project_boundary: true
    },
    uploaded_at: "2025-10-07T08:15:00Z",
    uploaded_by: "pm-melbourne-1",
    verification_status: "verified"
  },
  {
    id: "evidence-2",
    milestoneId: "milestone-melb-2",
    type: "certificate",
    title: "Structural Engineer Certification - Level 1-8",
    description: "Professional engineer certification for structural completion levels 1-8",
    file_url: "/structural-cert-l1-8.pdf",
    file_size: 856432,
    mime_type: "application/pdf",
    uploaded_at: "2025-10-07T08:20:00Z",
    uploaded_by: "dev-melbourne-1",
    verification_status: "verified"
  },
  {
    id: "evidence-3",
    milestoneId: "milestone-melb-2",
    type: "invoice",
    title: "Steel Fabrication Invoice - Levels 7-10",
    description: "Invoice from structural steel contractor for levels 7-10 fabrication and installation",
    file_url: "/steel-invoice-sept-2025.pdf",
    file_size: 245760,
    mime_type: "application/pdf",
    uploaded_at: "2025-10-07T08:25:00Z",
    uploaded_by: "dev-melbourne-1",
    verification_status: "verified"
  },
  {
    id: "evidence-4",
    milestoneId: "milestone-syd-2",
    type: "document",
    title: "Property Acquisition - 45 Circular Quay",
    description: "Settlement statement and title transfer for 45 Circular Quay acquisition",
    file_url: "/acquisition-45-circular-quay.pdf",
    file_size: 1234567,
    mime_type: "application/pdf",
    uploaded_at: "2025-10-05T16:45:00Z",
    uploaded_by: "dev-sydney-1",
    verification_status: "verified"
  }
]

// Sample disbursements
export const sampleDisbursements: Disbursement[] = [
  {
    id: "disbursement-1",
    fundingRequestId: "request-melb-1",
    method: "stripe_connect",
    transfer_id: "tr_melbourne_foundation_001",
    payout_id: "po_melbourne_foundation_001",
    amount: 2362500, // 15% of 15.75M
    currency: "AUD",
    fees: 7087.50, // 0.3% platform fee
    net_amount: 2355412.50,
    status: "succeeded",
    processed_at: "2025-09-20T16:30:00Z",
    settled_at: "2025-09-22T09:00:00Z",
    created_at: "2025-09-20T16:00:00Z"
  },
  {
    id: "disbursement-2",
    fundingRequestId: "request-syd-1",
    method: "bank_transfer",
    amount: 7500000, // 30% of 25M
    currency: "AUD",
    fees: 15000, // Fixed fee for bank transfer
    net_amount: 7485000,
    status: "succeeded",
    processed_at: "2025-09-05T14:30:00Z",
    settled_at: "2025-09-07T10:00:00Z",
    created_at: "2025-09-05T14:00:00Z"
  }
]

// Sample milestone reviews
export const sampleMilestoneReviews: MilestoneReview[] = [
  {
    id: "review-melb-2",
    milestoneId: "milestone-melb-2",
    reviewer_id: "admin-compliance-1",
    reviewer_name: "Emma Thompson",
    status: "in_progress",
    decision: "partial",
    completion_percentage: 85,
    approved_amount: 3343750,
    reason_codes: ["PARTIAL_COMPLETION"],
    comments: "Structural work is 85% complete. Levels 1-8 certified by structural engineer. Recommend partial release based on verified completion. Levels 9-10 steelwork to be completed before final release.",
    checklist_items: [
      {
        id: "check-1",
        description: "Structural engineer certification provided",
        status: "pass",
        notes: "Valid certification from licensed structural engineer",
        evidence_ids: ["evidence-2"]
      },
      {
        id: "check-2", 
        description: "Progress photos with EXIF data",
        status: "pass",
        notes: "Recent photos with verified location and timestamp",
        evidence_ids: ["evidence-1"]
      },
      {
        id: "check-3",
        description: "Contractor invoices and payment records",
        status: "pass",
        notes: "Valid invoices matching work scope",
        evidence_ids: ["evidence-3"]
      },
      {
        id: "check-4",
        description: "Schedule compliance check",
        status: "pass",
        notes: "Milestone on schedule despite weather delays",
        evidence_ids: []
      }
    ],
    reviewed_at: "2025-10-07T10:30:00Z"
  }
]

// Sample ledger entries
export const sampleMilestoneLedgerEntries: MilestoneLedgerEntry[] = [
  {
    id: "ledger-1",
    milestoneId: "milestone-melb-1",
    disbursementId: "disbursement-1",
    type: "escrow_release",
    amount: 2362500,
    currency: "AUD",
    balance_before: 15750000,
    balance_after: 13387500,
    reference_ids: {
      transfer_id: "tr_melbourne_foundation_001",
      payout_id: "po_melbourne_foundation_001"
    },
    description: "Foundation & Basement Completion milestone disbursement",
    created_at: "2025-09-20T16:30:00Z",
    created_by: "system"
  },
  {
    id: "ledger-2",
    milestoneId: "milestone-melb-1",
    type: "platform_fee",
    amount: 7087.50,
    currency: "AUD",
    balance_before: 13387500,
    balance_after: 13380412.50,
    reference_ids: {
      disbursement_id: "disbursement-1"
    },
    description: "Platform fee for milestone disbursement (0.3%)",
    created_at: "2025-09-20T16:30:00Z",
    created_by: "system"
  },
  {
    id: "ledger-3",
    milestoneId: "milestone-melb-1",
    type: "retainage_hold",
    amount: 118125, // 5% of disbursed amount
    currency: "AUD",
    balance_before: 13380412.50,
    balance_after: 13262287.50,
    reference_ids: {
      disbursement_id: "disbursement-1"
    },
    description: "Retainage hold (5%) for defects liability period",
    created_at: "2025-09-20T16:30:00Z",
    created_by: "system"
  }
]

// Sample dashboard data
export const sampleMilestoneDashboard: MilestoneDashboard = {
  project_summary: {
    total_milestones: 9,
    completed_milestones: 2,
    pending_approval: 3,
    total_disbursed: 9862500,
    total_committed: 40750000,
    retainage_held: 1612500
  },
  recent_requests: sampleFundingRequests,
  upcoming_milestones: sampleMilestones.filter(m => 
    ['draft', 'requested'].includes(m.status) && 
    new Date(m.scheduled_date) <= new Date('2026-03-01')
  ),
  disbursement_history: sampleDisbursements,
  compliance_status: {
    overdue_milestones: 0,
    pending_reviews: 3,
    avg_approval_time_hours: 18.5,
    sla_breaches: 0
  }
}

// Sample notifications
export const sampleMilestoneNotifications: MilestoneNotification[] = [
  {
    id: "notif-1",
    type: "request_submitted",
    milestoneId: "milestone-melb-2",
    recipient_type: "admin",
    recipient_id: "admin-compliance-1",
    title: "New Milestone Completion Request",
    message: "Melbourne CBD Development - Structural Frame Levels 1-10 milestone completion request submitted for review",
    action_url: "/milestones/milestone-melb-2/review",
    read: false,
    sent_at: "2025-10-07T08:00:00Z"
  },
  {
    id: "notif-2",
    type: "payment_disbursed",
    milestoneId: "milestone-melb-1",
    recipient_type: "developer",
    recipient_id: "dev-melbourne-1",
    title: "Milestone Payment Disbursed",
    message: "Foundation & Basement Completion milestone payment of $2,355,412.50 has been successfully disbursed",
    read: true,
    sent_at: "2025-09-20T16:35:00Z"
  }
]

// Sample compliance reminders
export const sampleComplianceReminders: ComplianceReminder[] = [
  {
    id: "reminder-1",
    projectId: "melbourne-cbd-dev",
    milestoneId: "milestone-melb-3",
    type: "upcoming_deadline",
    severity: "info",
    sent_reminders: 0,
    last_sent: "2025-10-07T09:00:00Z",
    next_escalation: "2025-10-21T09:00:00Z",
    status: "active"
  }
]

// Export all sample data
export const phase5SampleData = {
  milestones: sampleMilestones,
  fundingRequests: sampleFundingRequests,
  evidence: sampleMilestoneEvidence,
  disbursements: sampleDisbursements,
  reviews: sampleMilestoneReviews,
  ledgerEntries: sampleMilestoneLedgerEntries,
  dashboard: sampleMilestoneDashboard,
  escrowAccounts: sampleEscrowAccounts,
  notifications: sampleMilestoneNotifications,
  reminders: sampleComplianceReminders
}