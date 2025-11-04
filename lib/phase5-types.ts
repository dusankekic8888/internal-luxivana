// Phase 5 - Milestone Completion Types

export interface Milestone {
  id: string
  projectId: string
  title: string
  description: string
  weight_percent: number
  scheduled_date: string
  status: 'draft' | 'requested' | 'under_review' | 'approved' | 'partial' | 'rejected' | 'paid'
  retainage_percent: number
  dependencies: string[]
  createdBy: string
  createdAt: string
  updatedAt: string
  completion_percentage?: number
  policy_profile_id?: string
}

export interface FundingRequest {
  id: string
  milestoneId: string
  requested_amount: number
  eligible_amount: number
  approved_amount?: number
  currency: string
  payout_destination: PayoutDestination
  status: 'pending' | 'approved' | 'partial' | 'rejected' | 'disbursed' | 'failed'
  reason_codes: string[]
  decision_notes?: string
  reviewer_id?: string
  reviewed_at?: string
  created_at: string
  updated_at: string
}

export interface PayoutDestination {
  type: 'stripe_connect' | 'bank_account'
  account_id?: string
  bank_name?: string
  account_number?: string
  routing_number?: string
  account_holder?: string
}

export interface MilestoneEvidence {
  id: string
  milestoneId: string
  type: 'photo' | 'video' | 'document' | 'certificate' | 'invoice'
  title: string
  description?: string
  file_url: string
  thumbnail_url?: string
  file_size: number
  mime_type: string
  exif_data?: ExifData
  geo_location?: GeoLocation
  uploaded_at: string
  uploaded_by: string
  verification_status: 'pending' | 'verified' | 'failed'
  verification_notes?: string
}

export interface ExifData {
  camera_make?: string
  camera_model?: string
  datetime_original: string
  gps_latitude?: number
  gps_longitude?: number
  image_width: number
  image_height: number
}

export interface GeoLocation {
  latitude: number
  longitude: number
  address?: string
  within_project_boundary: boolean
}

export interface Disbursement {
  id: string
  fundingRequestId: string
  method: 'stripe_connect' | 'bank_transfer'
  transfer_id?: string
  payout_id?: string
  amount: number
  currency: string
  fees: number
  net_amount: number
  status: 'pending' | 'processing' | 'succeeded' | 'failed' | 'cancelled'
  failure_reason?: string
  processed_at?: string
  settled_at?: string
  created_at: string
}

export interface MilestoneLedgerEntry {
  id: string
  milestoneId: string
  disbursementId?: string
  type: 'escrow_release' | 'platform_fee' | 'retainage_hold' | 'retainage_release' | 'reversal'
  amount: number
  currency: string
  balance_before: number
  balance_after: number
  reference_ids: Record<string, string>
  description: string
  created_at: string
  created_by: string
}

export interface MilestonePolicy {
  id: string
  name: string
  asset_type: 'residential' | 'commercial' | 'mixed_use' | 'infrastructure'
  required_evidence: RequiredEvidence[]
  approval_workflow: ApprovalWorkflow
  validation_rules: ValidationRule[]
  retainage_rules: RetainageRule
}

export interface RequiredEvidence {
  type: string
  mandatory: boolean
  description: string
  file_types: string[]
  max_age_days?: number
  requires_geotag?: boolean
  requires_timestamp?: boolean
}

export interface ApprovalWorkflow {
  auto_approve_threshold?: number
  requires_dual_approval_above?: number
  escalation_threshold?: number
  sla_hours: number
}

export interface ValidationRule {
  rule_type: 'duplicate_check' | 'geofence' | 'timestamp_validation' | 'cost_variance'
  parameters: Record<string, any>
  severity: 'warning' | 'error'
}

export interface RetainageRule {
  default_percentage: number
  release_trigger: 'practical_completion' | 'defects_liability_end' | 'manual'
  hold_period_days?: number
}

export interface MilestoneReview {
  id: string
  milestoneId: string
  reviewer_id: string
  reviewer_name: string
  status: 'in_progress' | 'completed'
  decision: 'approve' | 'partial' | 'reject' | 'rfi'
  completion_percentage?: number
  approved_amount?: number
  reason_codes: string[]
  comments: string
  checklist_items: ChecklistItem[]
  reviewed_at: string
}

export interface ChecklistItem {
  id: string
  description: string
  status: 'pending' | 'pass' | 'fail' | 'na'
  notes?: string
  evidence_ids: string[]
}

export interface MilestoneDashboard {
  project_summary: {
    total_milestones: number
    completed_milestones: number
    pending_approval: number
    total_disbursed: number
    total_committed: number
    retainage_held: number
  }
  recent_requests: FundingRequest[]
  upcoming_milestones: Milestone[]
  disbursement_history: Disbursement[]
  compliance_status: {
    overdue_milestones: number
    pending_reviews: number
    avg_approval_time_hours: number
    sla_breaches: number
  }
}

export interface EscrowAccount {
  id: string
  projectId: string
  currency: string
  total_funded: number
  available_balance: number
  committed_amount: number
  disbursed_amount: number
  fees_deducted: number
  retainage_held: number
  last_updated: string
  provider: 'stripe' | 'bank' | 'trust_account'
  account_details: Record<string, any>
}

// Notification and communication types
export interface MilestoneNotification {
  id: string
  type: 'request_submitted' | 'approval_granted' | 'payment_disbursed' | 'milestone_overdue' | 'rfi_requested'
  milestoneId: string
  recipient_type: 'developer' | 'admin' | 'investor' | 'finance'
  recipient_id: string
  title: string
  message: string
  action_url?: string
  read: boolean
  sent_at: string
}

export interface ComplianceReminder {
  id: string
  projectId: string
  milestoneId: string
  type: 'upcoming_deadline' | 'overdue' | 'evidence_missing'
  severity: 'info' | 'warning' | 'critical'
  days_overdue?: number
  sent_reminders: number
  last_sent: string
  next_escalation?: string
  status: 'active' | 'resolved' | 'dismissed'
}