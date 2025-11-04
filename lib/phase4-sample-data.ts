import { 
  ProjectUpdate, 
  FinancialStatement, 
  MajorEvent, 
  ThreadMessage, 
  ProjectProjection, 
  Phase4Dashboard,
  MediaAttachment,
  VarianceAnalysis,
  StatementKPIs,
  FinancialLine,
  FinancialTotals,
  EventDetails,
  EventImpact,
  ProjectionAssumptions,
  AuditLogEntry,
  ComplianceReminder
} from './phase4-types'

// Sample media attachments
const sampleMedia: MediaAttachment[] = [
  {
    id: "media-1",
    type: "image",
    url: "/placeholder.jpg",
    thumbnail: "/placeholder.jpg",
    title: "Construction Progress - Foundation Complete",
    description: "Foundation work completed ahead of schedule",
    uploadedAt: "2025-09-15T09:00:00Z"
  },
  {
    id: "media-2", 
    type: "image",
    url: "/placeholder.jpg",
    thumbnail: "/placeholder.jpg",
    title: "Occupancy Update - Level 3 Tenanted",
    description: "New commercial tenant moved in",
    uploadedAt: "2025-09-20T14:30:00Z"
  },
  {
    id: "media-3",
    type: "document",
    url: "/placeholder.pdf",
    title: "Q3 Financial Statement",
    description: "Detailed quarterly financial breakdown",
    uploadedAt: "2025-10-01T10:00:00Z"
  }
]

// Sample project updates
export const sampleProjectUpdates: ProjectUpdate[] = [
  {
    id: "update-1",
    projectId: "melbourne-cbd-dev",
    type: "construction",
    title: "Foundation Work Completed - Ahead of Schedule",
    body: "Excellent progress on the Melbourne CBD Development project. Foundation work has been completed 2 weeks ahead of schedule despite challenging weather conditions. The team worked through extended hours to maintain our timeline. Next phase: structural steel installation beginning next week.\n\nKey achievements:\n• All 47 foundation piles installed\n• Basement waterproofing completed\n• Site preparation for structural phase underway\n• Zero safety incidents during foundation phase",
    kpis: {
      "completion_percentage": 15,
      "budget_spent_percentage": 12,
      "timeline_variance_days": -14,
      "safety_incidents": 0
    },
    period_start: "2025-08-01",
    period_end: "2025-09-15",
    media: [sampleMedia[0]],
    createdBy: "dev-melbourne-1",
    createdByRole: "developer",
    status: "published",
    publishedAt: "2025-09-15T16:00:00Z",
    milestone: "Foundation Complete"
  },
  {
    id: "update-2", 
    projectId: "melbourne-cbd-dev",
    type: "operations",
    title: "September Leasing Update - Strong Demand",
    body: "We're pleased to report exceptional leasing activity for September. Current occupancy has reached 78%, exceeding our projections by 8%. Three new commercial tenants have signed leases, including a premium law firm taking the entire 14th floor.\n\nLeasing highlights:\n• Pre-leasing now at 78% (vs 70% projected)\n• Average rent achieved: $850/sqm (vs $820 projected)\n• Two more LOIs under negotiation\n• Tenant mix diversification on track",
    kpis: {
      "occupancy_percentage": 78,
      "average_rent_psm": 850,
      "lease_renewals": 2,
      "new_leases_signed": 3
    },
    period_start: "2025-09-01",
    period_end: "2025-09-30",
    media: [sampleMedia[1]],
    createdBy: "pm-melbourne-1",
    createdByRole: "property_manager",
    status: "published", 
    publishedAt: "2025-10-02T09:00:00Z"
  },
  {
    id: "update-3",
    projectId: "sydney-debt-fund", 
    type: "financial",
    title: "Q3 Performance - Exceeding Income Targets",
    body: "The Sydney Debt Fund has delivered another strong quarter, with net rental income exceeding projections by 12%. Collection rates remain at 99.2%, and we've successfully refinanced two properties at improved terms.\n\nQ3 Financial highlights:\n• Net rental income: $2.85M (vs $2.54M projected)\n• Collection rate: 99.2%\n• Two successful refinancings completed\n• Weighted average LVR reduced to 68%\n• DSCR improved to 1.45x",
    kpis: {
      "net_rental_income": 2850000,
      "collection_rate": 99.2,
      "average_lvr": 68,
      "dscr": 1.45
    },
    period_start: "2025-07-01",
    period_end: "2025-09-30", 
    media: [sampleMedia[2]],
    createdBy: "dev-sydney-1",
    createdByRole: "developer",
    status: "published",
    publishedAt: "2025-10-05T11:30:00Z"
  }
]

// Sample financial statements
export const sampleFinancialStatements: FinancialStatement[] = [
  {
    id: "stmt-melb-q3-2025",
    projectId: "melbourne-cbd-dev", 
    period: "2025-Q3",
    period_start: "2025-07-01",
    period_end: "2025-09-30",
    type: "quarterly",
    lines: [
      {
        category: "Income",
        item: "Rental Income",
        budgeted: 1200000,
        actual: 1285000,
        variance: 85000,
        variance_percent: 7.08,
        notes: "Higher occupancy and rent renewals"
      },
      {
        category: "Income", 
        item: "Parking Income",
        budgeted: 45000,
        actual: 48500,
        variance: 3500,
        variance_percent: 7.78
      },
      {
        category: "Expenses",
        item: "Property Management",
        budgeted: 60000,
        actual: 58500,
        variance: -1500,
        variance_percent: -2.50
      },
      {
        category: "Expenses",
        item: "Maintenance & Repairs", 
        budgeted: 85000,
        actual: 92000,
        variance: 7000,
        variance_percent: 8.24,
        notes: "Lift maintenance and facade cleaning"
      },
      {
        category: "Expenses",
        item: "Insurance",
        budgeted: 35000,
        actual: 35000,
        variance: 0,
        variance_percent: 0
      },
      {
        category: "Expenses",
        item: "Utilities",
        budgeted: 125000,
        actual: 118000,
        variance: -7000,
        variance_percent: -5.60,
        notes: "Energy efficiency improvements"
      }
    ],
    totals: {
      gross_income: 1333500,
      operating_expenses: 303500,
      noi: 1030000,
      debt_service: 685000,
      cash_flow: 345000,
      dscr: 1.50
    },
    kpis: {
      occupancy_percent: 78,
      rent_collected_percent: 99.1,
      noi: 1030000,
      dscr: 1.50,
      gross_yield: 6.8,
      operating_margin: 77.2
    },
    variance: {
      occupancy: {
        projected: 70,
        actual: 78, 
        variance: 8,
        variance_percent: 11.43,
        status: "green",
        threshold: 5
      },
      rent_collection: {
        projected: 98,
        actual: 99.1,
        variance: 1.1,
        variance_percent: 1.12,
        status: "green", 
        threshold: 2
      },
      noi: {
        projected: 945000,
        actual: 1030000,
        variance: 85000,
        variance_percent: 8.99,
        status: "green",
        threshold: 5
      },
      dscr: {
        projected: 1.38,
        actual: 1.50,
        variance: 0.12,
        variance_percent: 8.70,
        status: "green",
        threshold: 0.1
      },
      gross_income: {
        projected: 1245000,
        actual: 1333500,
        variance: 88500,
        variance_percent: 7.11,
        status: "green",
        threshold: 5
      },
      operating_expenses: {
        projected: 300000,
        actual: 303500,
        variance: 3500,
        variance_percent: 1.17,
        status: "green",
        threshold: 10
      }
    },
    attachments: [sampleMedia[2]],
    status: "published",
    publishedAt: "2025-10-05T14:00:00Z",
    createdBy: "dev-melbourne-1",
    notes: "Strong quarter with occupancy exceeding projections. Maintenance costs slightly higher due to scheduled lift servicing."
  },
  {
    id: "stmt-sydney-q3-2025",
    projectId: "sydney-debt-fund",
    period: "2025-Q3", 
    period_start: "2025-07-01",
    period_end: "2025-09-30",
    type: "quarterly",
    lines: [
      {
        category: "Income",
        item: "Interest Income",
        budgeted: 2540000,
        actual: 2850000,
        variance: 310000,
        variance_percent: 12.20,
        notes: "Higher than expected loan drawdowns"
      },
      {
        category: "Income",
        item: "Fee Income", 
        budgeted: 125000,
        actual: 145000,
        variance: 20000,
        variance_percent: 16.00
      },
      {
        category: "Expenses",
        item: "Fund Management",
        budgeted: 180000,
        actual: 185000,
        variance: 5000,
        variance_percent: 2.78
      },
      {
        category: "Expenses",
        item: "Legal & Compliance",
        budgeted: 45000,
        actual: 52000,
        variance: 7000,
        variance_percent: 15.56,
        notes: "Additional due diligence on new loans"
      }
    ],
    totals: {
      gross_income: 2995000,
      operating_expenses: 237000,
      noi: 2758000,
      debt_service: 0,
      cash_flow: 2758000,
      dscr: 0 // Not applicable for debt fund
    },
    kpis: {
      occupancy_percent: 95, // Loan book utilization
      rent_collected_percent: 99.2, // Collection rate
      noi: 2758000,
      dscr: 0,
      gross_yield: 11.2,
      operating_margin: 92.1
    },
    variance: {
      occupancy: {
        projected: 90,
        actual: 95,
        variance: 5,
        variance_percent: 5.56,
        status: "green",
        threshold: 5
      },
      rent_collection: {
        projected: 98.5,
        actual: 99.2,
        variance: 0.7,
        variance_percent: 0.71,
        status: "green",
        threshold: 2
      },
      noi: {
        projected: 2458000,
        actual: 2758000,
        variance: 300000,
        variance_percent: 12.21,
        status: "green",
        threshold: 10
      },
      dscr: {
        projected: 0,
        actual: 0,
        variance: 0,
        variance_percent: 0,
        status: "green",
        threshold: 0
      },
      gross_income: {
        projected: 2665000,
        actual: 2995000,
        variance: 330000,
        variance_percent: 12.38,
        status: "green", 
        threshold: 10
      },
      operating_expenses: {
        projected: 225000,
        actual: 237000,
        variance: 12000,
        variance_percent: 5.33,
        status: "green",
        threshold: 15
      }
    },
    attachments: [],
    status: "published",
    publishedAt: "2025-10-05T15:30:00Z",
    createdBy: "dev-sydney-1"
  }
]

// Sample major events
export const sampleMajorEvents: MajorEvent[] = [
  {
    id: "event-hardy-1",
    projectId: "proj-004",
    category: "repair",
    severity: "medium",
    title: "25 Hardy St Duplex - Plumbing Emergency Unit A",
    description: "Major plumbing leak discovered in Unit A bathroom during routine inspection. Water damage contained to bathroom area. Emergency plumbing contractor responded within 2 hours.",
    details: {
      affected_units: [1], // Unit A
      estimated_cost: 12500,
      contractor: "Elite Plumbing Solutions",
      eta_completion: "2025-10-12"
    },
    attachments: [],
    publishedAt: "2025-10-08T14:30:00Z",
    createdBy: "pm-hardy-st",
    impact: {
      financial_impact: 12500,
      timeline_impact_days: 3,
      description: "Plumbing repair and bathroom restoration. Tenant temporarily relocated to alternative accommodation. Insurance claim submitted."
    },
    status: "ongoing"
  },
  {
    id: "event-hardy-2",
    projectId: "proj-004",
    category: "general",
    severity: "low",
    title: "25 Hardy St Duplex - Garden Landscaping Completion",
    description: "Front garden landscaping project completed ahead of schedule. New drought-resistant plants installed with automated irrigation system.",
    details: {
      estimated_cost: 8500,
      contractor: "Melbourne Garden Masters",
      eta_completion: "2025-10-05"
    },
    attachments: [],
    publishedAt: "2025-10-05T10:00:00Z",
    createdBy: "pm-hardy-st",
    impact: {
      financial_impact: 8500,
      timeline_impact_days: -2, // Completed early
      description: "Enhanced property appeal and value. Automated irrigation system reduces ongoing maintenance costs."
    },
    status: "resolved"
  },
  {
    id: "event-hardy-3",
    projectId: "proj-004",
    category: "insurance",
    severity: "low",
    title: "25 Hardy St Duplex - Property Insurance Renewal Secured",
    description: "Successfully renewed comprehensive property insurance with improved coverage and reduced premium through competitive market review.",
    details: {
      estimated_cost: 0,
      eta_completion: "2025-09-30"
    },
    attachments: [],
    publishedAt: "2025-09-28T16:00:00Z",
    createdBy: "pm-hardy-st",
    impact: {
      financial_impact: -2400, // Annual savings
      description: "Annual insurance premium reduced by $2,400 while increasing coverage limits. Enhanced protection for property and tenants."
    },
    status: "resolved"
  },
  {
    id: "event-hardy-4",
    projectId: "proj-004",
    category: "vacancy",
    severity: "medium",
    title: "25 Hardy St Duplex - Unit B Tenant Lease Renewal",
    description: "Current tenant in Unit B has confirmed lease renewal for additional 12 months with 4% rental increase effective November 1st.",
    details: {
      affected_units: [2], // Unit B
      estimated_cost: 0
    },
    attachments: [],
    publishedAt: "2025-09-25T11:30:00Z",
    createdBy: "pm-hardy-st",
    impact: {
      financial_impact: -18720, // Additional annual income ($390 x 12 x 4%)
      description: "Secured stable tenancy for another year with market-rate rental increase. Avoids vacancy period and re-letting costs."
    },
    status: "resolved"
  },
  {
    id: "event-hardy-5",
    projectId: "proj-004",
    category: "general",
    severity: "low",
    title: "25 Hardy St Duplex - Council Final Inspection Approval",
    description: "Final building approval received with commendations from South Yarra Council. All construction phases approved for continuation.",
    details: {
      estimated_cost: 0,
      eta_completion: "2025-09-28"
    },
    attachments: [],
    publishedAt: "2025-09-28T14:00:00Z",
    createdBy: "pm-hardy-st",
    impact: {
      financial_impact: 0,
      description: "Removes regulatory risk and confirms premium construction quality. Clear path to project completion."
    },
    status: "resolved"
  },
  {
    id: "event-hardy-6",
    projectId: "proj-004",
    category: "general",
    severity: "low",
    title: "25 Hardy St Duplex - Kitchen Installation Progress",
    description: "Premium European kitchen appliances installed in both units. Final cabinetry and countertop installation scheduled for completion next week.",
    details: {
      estimated_cost: 45000,
      contractor: "Premium Kitchen Solutions",
      eta_completion: "2025-10-15"
    },
    attachments: [],
    publishedAt: "2025-10-08T11:30:00Z",
    createdBy: "pm-hardy-st",
    impact: {
      financial_impact: 45000,
      description: "High-end kitchen installations add significant value to both duplex units. Expected to increase sale price by $25,000 per unit."
    },
    status: "ongoing"
  }]

// Sample thread messages
export const sampleThreadMessages: ThreadMessage[] = [
  {
    id: "msg-1",
    projectId: "melbourne-cbd-dev",
    updateId: "update-1",
    authorId: "investor-123",
    authorName: "Sarah Chen",
    authorRole: "investor",
    body: "Great to see the foundation work completed ahead of schedule! Can you provide more details about the safety protocols that contributed to zero incidents?",
    createdAt: "2025-09-16T09:15:00Z",
    pinned: false,
    replies: [
      {
        id: "msg-1-reply-1",
        projectId: "melbourne-cbd-dev",
        updateId: "update-1", 
        authorId: "dev-melbourne-1",
        authorName: "Michael Rodriguez",
        authorRole: "developer",
        body: "Thanks for the question, Sarah. We implemented a comprehensive safety program including daily toolbox talks, mandatory safety inductions for all subcontractors, and real-time safety monitoring with IoT sensors. Our safety officer conducted hourly site inspections during high-risk activities.",
        createdAt: "2025-09-16T14:30:00Z",
        pinned: true,
        replies: [],
        helpful_count: 8
      }
    ],
    helpful_count: 3
  },
  {
    id: "msg-2",
    projectId: "melbourne-cbd-dev",
    updateId: "update-2",
    authorId: "investor-456",
    authorName: "David Kim",
    authorRole: "investor",
    body: "The 78% occupancy rate is impressive! How does this compare to similar buildings in the CBD area?",
    createdAt: "2025-10-02T11:45:00Z",
    pinned: false,
    replies: [
      {
        id: "msg-2-reply-1",
        projectId: "melbourne-cbd-dev",
        updateId: "update-2",
        authorId: "pm-melbourne-1", 
        authorName: "Jessica Liu",
        authorRole: "property_manager",
        body: "Great question, David. The Melbourne CBD average occupancy is currently 72% according to JLL's latest report. Our 78% occupancy places us in the top quartile for premium grade buildings in the precinct. The quality of our fitouts and building amenities are key differentiators.",
        createdAt: "2025-10-02T16:20:00Z",
        pinned: false,
        replies: [],
        helpful_count: 5
      }
    ],
    helpful_count: 2
  }
]

// Sample projections
export const sampleProjectProjections: ProjectProjection[] = [
  {
    id: "proj-melb-baseline",
    projectId: "melbourne-cbd-dev",
    period: "2025-2030",
    type: "baseline",
    kpis: {
      occupancy_percent: 85,
      rent_collected_percent: 98,
      noi: 4200000,
      dscr: 1.42,
      gross_yield: 7.2,
      operating_margin: 78
    },
    assumptions: {
      occupancy_rate: 85,
      average_rent_psf: 65,
      rent_growth_annual: 3.5,
      operating_expense_ratio: 22,
      capex_annual: 180000,
      exit_cap_rate: 6.25,
      hold_period_years: 5
    },
    created_at: "2025-01-15T00:00:00Z",
    created_by: "dev-melbourne-1"
  },
  {
    id: "proj-sydney-baseline",
    projectId: "sydney-debt-fund",
    period: "2025-2027",
    type: "baseline",
    kpis: {
      occupancy_percent: 92,
      rent_collected_percent: 98.5,
      noi: 11200000,
      dscr: 0,
      gross_yield: 10.8,
      operating_margin: 91
    },
    assumptions: {
      occupancy_rate: 92,
      average_rent_psf: 0, // Not applicable
      rent_growth_annual: 0,
      operating_expense_ratio: 9,
      capex_annual: 0,
      exit_cap_rate: 0,
      hold_period_years: 3
    },
    created_at: "2025-01-20T00:00:00Z",
    created_by: "dev-sydney-1"
  }
]

// Sample Phase 4 dashboard data
export const samplePhase4Dashboard: Phase4Dashboard = {
  project_summary: {
    total_projects: 12,
    projects_on_track: 9,
    projects_at_risk: 3,
    total_noi_current: 15750000,
    total_noi_projected: 14200000,
    average_occupancy: 81.5,
    average_dscr: 1.38
  },
  recent_updates: sampleProjectUpdates.slice(0, 3),
  latest_statement: sampleFinancialStatements[0],
  active_events: sampleMajorEvents.filter(e => e.status === 'ongoing'),
  kpi_trends: [
    {
      metric: "Occupancy %",
      periods: ["2025-Q1", "2025-Q2", "2025-Q3"],
      values: [76, 79, 82],
      projections: [75, 78, 80],
      trend: "up",
      variance_current: 2.5
    },
    {
      metric: "NOI ($M)",
      periods: ["2025-Q1", "2025-Q2", "2025-Q3"],
      values: [3.8, 4.1, 4.2],
      projections: [3.6, 3.9, 4.0],
      trend: "up", 
      variance_current: 5.0
    },
    {
      metric: "DSCR",
      periods: ["2025-Q1", "2025-Q2", "2025-Q3"],
      values: [1.32, 1.41, 1.45],
      projections: [1.28, 1.35, 1.38],
      trend: "up",
      variance_current: 5.1
    }
  ],
  compliance_status: {
    statements_due: 2,
    statements_overdue: 0,
    updates_overdue: 1,
    events_pending_resolution: 3,
    last_compliance_check: "2025-10-07T06:00:00Z"
  },
  communication_summary: {
    total_messages: 247,
    unread_messages: 12,
    active_threads: 18,
    avg_response_time_hours: 4.2,
    investor_satisfaction: 4.7
  }
}

// Sample audit log entries
export const sampleAuditLog: AuditLogEntry[] = [
  {
    id: "audit-1",
    timestamp: "2025-10-07T08:30:00Z",
    actorId: "pm-melbourne-1",
    actorRole: "property_manager",
    action: "CREATE_EVENT",
    resourceType: "event",
    resourceId: "event-1",
    before: null,
    after: {
      title: "Lift #2 Emergency Repair Required",
      severity: "medium"
    },
    ip_address: "192.168.1.100",
    user_agent: "Mozilla/5.0...",
    notes: "Emergency event created during building inspection"
  },
  {
    id: "audit-2",
    timestamp: "2025-10-05T15:30:00Z",
    actorId: "admin-1",
    actorRole: "admin",
    action: "APPROVE_STATEMENT",
    resourceType: "statement",
    resourceId: "stmt-sydney-q3-2025",
    before: { status: "pending" },
    after: { status: "published" },
    ip_address: "10.0.1.50",
    user_agent: "Mozilla/5.0...",
    notes: "Statement approved after compliance review"
  }
]

// Sample compliance reminders
export const sampleComplianceReminders: ComplianceReminder[] = [
  {
    id: "reminder-1",
    projectId: "brisbane-resort",
    type: "statement_due",
    due_date: "2025-10-15T00:00:00Z",
    grace_period_days: 7,
    sent_reminders: [
      {
        sent_at: "2025-10-08T09:00:00Z",
        recipient: "dev-brisbane-1",
        type: "initial",
        acknowledged: false
      }
    ],
    status: "pending"
  }
]

// Export all sample data
export const phase4SampleData = {
  updates: sampleProjectUpdates,
  statements: sampleFinancialStatements,
  events: sampleMajorEvents,
  messages: sampleThreadMessages,
  projections: sampleProjectProjections,
  dashboard: samplePhase4Dashboard,
  auditLog: sampleAuditLog,
  reminders: sampleComplianceReminders
}