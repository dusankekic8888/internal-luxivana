// Phase 4 - During Investment (Regular Updates) Types

export interface ProjectUpdate {
  id: string
  projectId: string
  type: 'construction' | 'operations' | 'financial' | 'general'
  title: string
  body: string
  kpis?: Record<string, number>
  period_start?: string
  period_end?: string
  media: MediaAttachment[]
  createdBy: string
  createdByRole: 'developer' | 'property_manager'
  status: 'draft' | 'pending' | 'approved' | 'published'
  publishedAt?: string
  milestone?: string
  severity?: 'low' | 'medium' | 'high'
}

export interface MediaAttachment {
  id: string
  type: 'image' | 'video' | 'document'
  url: string
  thumbnail?: string
  title: string
  description?: string
  uploadedAt: string
}

export interface FinancialStatement {
  id: string
  projectId: string
  period: string // "2025-Q3" or "2025-10"
  period_start: string
  period_end: string
  type: 'monthly' | 'quarterly'
  lines: FinancialLine[]
  totals: FinancialTotals
  kpis: StatementKPIs
  variance: VarianceAnalysis
  attachments: MediaAttachment[]
  status: 'draft' | 'pending' | 'approved' | 'published'
  publishedAt?: string
  createdBy: string
  notes?: string
}

export interface FinancialLine {
  category: string
  item: string
  budgeted: number
  actual: number
  variance: number
  variance_percent: number
  notes?: string
}

export interface FinancialTotals {
  gross_income: number
  operating_expenses: number
  noi: number // Net Operating Income
  debt_service: number
  cash_flow: number
  dscr: number // Debt Service Coverage Ratio
}

export interface StatementKPIs {
  occupancy_percent: number
  rent_collected_percent: number
  noi: number
  dscr: number
  gross_yield: number
  operating_margin: number
}

export interface VarianceAnalysis {
  occupancy: VarianceItem
  rent_collection: VarianceItem
  noi: VarianceItem
  dscr: VarianceItem
  gross_income: VarianceItem
  operating_expenses: VarianceItem
}

export interface VarianceItem {
  projected: number
  actual: number
  variance: number
  variance_percent: number
  status: 'green' | 'amber' | 'red'
  threshold: number
}

export interface MajorEvent {
  id: string
  projectId: string
  category: 'vacancy' | 'repair' | 'insurance' | 'refinancing' | 'sale' | 'general'
  severity: 'low' | 'medium' | 'high' | 'critical'
  title: string
  description: string
  details: EventDetails
  attachments: MediaAttachment[]
  publishedAt: string
  createdBy: string
  acknowledgedByAdminAt?: string
  impact: EventImpact
  status: 'ongoing' | 'resolved' | 'monitoring'
  estimated_resolution?: string
}

export interface EventDetails {
  affected_units?: number[]
  estimated_cost?: number
  contractor?: string
  claim_number?: string
  eta_completion?: string
  lender_name?: string
  sale_price?: number
  buyer_details?: string
}

export interface EventImpact {
  financial_impact: number
  occupancy_impact?: number
  timeline_impact_days?: number
  description: string
}

export interface ThreadMessage {
  id: string
  projectId: string
  updateId?: string
  eventId?: string
  authorId: string
  authorName: string
  authorRole: 'investor' | 'developer' | 'property_manager' | 'admin'
  body: string
  createdAt: string
  pinned: boolean
  replies: ThreadMessage[]
  helpful_count: number
}

export interface ProjectProjection {
  id: string
  projectId: string
  period: string
  type: 'baseline' | 'updated' | 'best_case' | 'worst_case'
  kpis: StatementKPIs
  assumptions: ProjectionAssumptions
  created_at: string
  created_by: string
}

export interface ProjectionAssumptions {
  occupancy_rate: number
  average_rent_psf: number
  rent_growth_annual: number
  operating_expense_ratio: number
  capex_annual: number
  exit_cap_rate: number
  hold_period_years: number
}

export interface ComplianceReminder {
  id: string
  projectId: string
  type: 'statement_due' | 'update_overdue' | 'event_follow_up'
  due_date: string
  grace_period_days: number
  sent_reminders: ReminderNotification[]
  status: 'pending' | 'completed' | 'escalated'
}

export interface ReminderNotification {
  sent_at: string
  recipient: string
  type: 'initial' | 'reminder' | 'escalation'
  acknowledged: boolean
}

export interface NotificationPreference {
  userId: string
  projectId?: string
  email_updates: boolean
  push_updates: boolean
  sms_major_events: boolean
  frequency: 'immediate' | 'daily_digest' | 'weekly_digest'
  event_types: string[]
}

export interface AuditLogEntry {
  id: string
  timestamp: string
  actorId: string
  actorRole: string
  action: string
  resourceType: 'update' | 'statement' | 'event' | 'thread' | 'approval'
  resourceId: string
  before?: any
  after?: any
  ip_address: string
  user_agent: string
  notes?: string
}

// Dashboard aggregation types
export interface Phase4Dashboard {
  project_summary: ProjectSummary
  recent_updates: ProjectUpdate[]
  latest_statement: FinancialStatement
  active_events: MajorEvent[]
  kpi_trends: KPITrend[]
  compliance_status: ComplianceStatus
  communication_summary: CommunicationSummary
}

export interface ProjectSummary {
  total_projects: number
  projects_on_track: number
  projects_at_risk: number
  total_noi_current: number
  total_noi_projected: number
  average_occupancy: number
  average_dscr: number
}

export interface KPITrend {
  metric: string
  periods: string[]
  values: number[]
  projections: number[]
  trend: 'up' | 'down' | 'stable'
  variance_current: number
}

export interface ComplianceStatus {
  statements_due: number
  statements_overdue: number
  updates_overdue: number
  events_pending_resolution: number
  last_compliance_check: string
}

export interface CommunicationSummary {
  total_messages: number
  unread_messages: number
  active_threads: number
  avg_response_time_hours: number
  investor_satisfaction: number
}

// Notification templates
export interface NotificationTemplate {
  type: string
  subject: string
  body: string
  variables: string[]
  channels: ('email' | 'push' | 'sms')[]
}