"use client"

import React, { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Progress } from "@/components/ui/progress"
import { Users, UserCheck, Mail, Shield, AlertTriangle, Clock, CheckCircle, XCircle, Eye, Send, Filter, Download } from 'lucide-react'
import { format } from 'date-fns'
import { 
  UserProfile, 
  Developer, 
  Investor, 
  PropertyManager, 
  Admin,
  KYCVerificationSession,
  OnboardingFlow,
  Invitation,
  StripeWebhookEvent,
  EmailLog,
  UserRole,
  KYCStatus
} from '@/lib/admin-types'

interface Phase1OnboardingDashboardProps {
  users: UserProfile[]
  verificationSessions: KYCVerificationSession[]
  onboardingFlows: OnboardingFlow[]
  invitations: Invitation[]
  webhookEvents: StripeWebhookEvent[]
  emailLogs: EmailLog[]
  onApproveKYC: (userId: string) => void
  onRejectKYC: (userId: string, reason: string) => void
  onSendInvitation: (email: string, role: UserRole, invitedBy: string) => void
  onManualReview: (userId: string, notes: string) => void
  onResendVerification: (userId: string) => void
}

// Mock data for demonstration
const mockUsers: UserProfile[] = [
  {
    id: "dev_001",
    email: "michael.johnson@premiumdev.com",
    firstName: "Michael",
    lastName: "Johnson",
    phone: "+61 3 9876 5432",
    role: "developer",
    status: "active",
    emailVerified: true,
    emailVerifiedAt: new Date('2024-11-15'),
    kycStatus: "verified",
    stripeVerificationSessionId: "vs_1OvKJ92eZvKYlo2CqE8h9K2l",
    stripeVerificationStatus: "verified",
    kycCompletedAt: new Date('2024-11-16'),
    companyName: "Premium Developments Pty Ltd",
    businessRegistrationNumber: "ACN 123 456 789",
    createdAt: new Date('2024-11-15'),
    updatedAt: new Date('2024-11-16'),
    lastLoginAt: new Date('2025-01-05'),
    metadata: {}
  },
  {
    id: "inv_001",
    email: "sarah.wilson@email.com",
    firstName: "Sarah",
    lastName: "Wilson",
    phone: "+61 2 8765 4321",
    role: "investor",
    status: "active",
    emailVerified: true,
    emailVerifiedAt: new Date('2024-12-01'),
    kycStatus: "verified",
    stripeVerificationSessionId: "vs_1OvKJ92eZvKYlo2CqE8h9K3m",
    stripeVerificationStatus: "verified",
    kycCompletedAt: new Date('2024-12-02'),
    investorType: "accredited",
    createdAt: new Date('2024-12-01'),
    updatedAt: new Date('2024-12-02'),
    lastLoginAt: new Date('2025-01-05'),
    metadata: {}
  },
  {
    id: "inv_002",
    email: "james.chen@investment.com",
    firstName: "James",
    lastName: "Chen",
    phone: "+61 3 9654 3210",
    role: "investor",
    status: "pending",
    emailVerified: true,
    emailVerifiedAt: new Date('2025-01-03'),
    kycStatus: "stripe_verification_submitted",
    stripeVerificationSessionId: "vs_1OvKJ92eZvKYlo2CqE8h9K4n",
    stripeVerificationStatus: "processing",
    kycSubmittedAt: new Date('2025-01-03'),
    investorType: "individual",
    createdAt: new Date('2025-01-03'),
    updatedAt: new Date('2025-01-03'),
    metadata: {}
  },
  {
    id: "pm_001",
    email: "emma.taylor@property.com",
    firstName: "Emma",
    lastName: "Taylor",
    phone: "+61 7 3456 7890",
    role: "property_manager",
    status: "pending",
    emailVerified: true,
    emailVerifiedAt: new Date('2025-01-04'),
    kycStatus: "stripe_verification_pending",
    stripeVerificationSessionId: "vs_1OvKJ92eZvKYlo2CqE8h9K5o",
    stripeVerificationStatus: "requires_input",
    managementLicense: "RE12345",
    createdAt: new Date('2025-01-04'),
    updatedAt: new Date('2025-01-04'),
    metadata: {}
  },
  {
    id: "dev_002",
    email: "david.martinez@construction.com",
    firstName: "David",
    lastName: "Martinez",
    role: "developer",
    status: "pending",
    emailVerified: false,
    kycStatus: "email_verification_required",
    emailVerificationToken: "ev_abc123def456",
    emailVerificationSentAt: new Date('2025-01-05'),
    companyName: "Martinez Construction Ltd",
    businessRegistrationNumber: "ACN 987 654 321",
    createdAt: new Date('2025-01-05'),
    updatedAt: new Date('2025-01-05'),
    metadata: {}
  }
]

const mockVerificationSessions: KYCVerificationSession[] = [
  {
    id: "session_001",
    userId: "inv_002",
    stripeSessionId: "vs_1OvKJ92eZvKYlo2CqE8h9K4n",
    sessionType: "document_and_selfie",
    status: "processing",
    verificationUrl: "https://verify.stripe.com/start/test_vs_1OvKJ92eZvKYlo2CqE8h9K4n",
    returnUrl: "https://luxivana.com/kyc/complete",
    documentTypes: ["passport", "drivers_license"],
    requiredDocuments: ["government_id", "selfie"],
    submittedDocuments: [
      {
        id: "doc_001",
        type: "passport",
        status: "verified",
        stripeFileId: "file_1OvKJ92eZvKYlo2CqE8h9K5o",
        submittedAt: new Date('2025-01-03')
      }
    ],
    expiresAt: new Date('2025-01-10'),
    createdAt: new Date('2025-01-03'),
    updatedAt: new Date('2025-01-03')
  }
]

const mockOnboardingFlows: OnboardingFlow[] = [
  {
    id: "flow_001",
    userId: "inv_002",
    role: "investor",
    currentStep: 3,
    totalSteps: 4,
    steps: [
      { stepNumber: 1, stepName: "Email Verification", stepType: "email_verification", status: "completed", completedAt: new Date('2025-01-03') },
      { stepNumber: 2, stepName: "Basic Information", stepType: "basic_info", status: "completed", completedAt: new Date('2025-01-03') },
      { stepNumber: 3, stepName: "KYC Verification", stepType: "kyc_verification", status: "in_progress" },
      { stepNumber: 4, stepName: "Investment Preferences", stepType: "investment_preferences", status: "pending" }
    ],
    status: "in_progress",
    startedAt: new Date('2025-01-03')
  }
]

const mockInvitations: Invitation[] = [
  {
    id: "inv_001",
    email: "emma.taylor@property.com",
    role: "property_manager",
    invitedBy: "dev_001",
    invitedByName: "Michael Johnson",
    token: "inv_token_abc123",
    expiresAt: new Date('2025-01-11'),
    acceptedAt: new Date('2025-01-04'),
    acceptedBy: "pm_001",
    status: "accepted",
    scope: ["property_management", "tenant_communication"],
    metadata: {},
    createdAt: new Date('2025-01-04')
  }
]

const mockWebhookEvents: StripeWebhookEvent[] = [
  {
    id: "wh_001",
    eventId: "evt_1OvKJ92eZvKYlo2CqE8h9K6p",
    eventType: "identity.verification_session.verified",
    userId: "inv_001",
    verificationSessionId: "vs_1OvKJ92eZvKYlo2CqE8h9K3m",
    status: "processed",
    payload: { id: "vs_1OvKJ92eZvKYlo2CqE8h9K3m", status: "verified" },
    signature: "t=1672531200,v1=abc123def456",
    processedAt: new Date('2024-12-02'),
    retryCount: 0,
    createdAt: new Date('2024-12-02')
  }
]

const mockEmailLogs: EmailLog[] = [
  {
    id: "email_001",
    recipient: "sarah.wilson@email.com",
    template: "kyc_approved",
    subject: "KYC Verification Approved - Welcome to Luxivana",
    status: "sent",
    sentAt: new Date('2024-12-02'),
    metadata: { userId: "inv_001" },
    createdAt: new Date('2024-12-02')
  }
]

export default function Phase1OnboardingDashboard({
  users = mockUsers,
  verificationSessions = mockVerificationSessions,
  onboardingFlows = mockOnboardingFlows,
  invitations = mockInvitations,
  webhookEvents = mockWebhookEvents,
  emailLogs = mockEmailLogs,
  onApproveKYC,
  onRejectKYC,
  onSendInvitation,
  onManualReview,
  onResendVerification
}: Phase1OnboardingDashboardProps) {
  const [selectedUser, setSelectedUser] = useState<UserProfile | null>(null)
  const [filterRole, setFilterRole] = useState<string>("all")
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [filterKYCStatus, setFilterKYCStatus] = useState<string>("all")

  const filteredUsers = users.filter(user => {
    const matchesRole = filterRole === "all" || user.role === filterRole
    const matchesStatus = filterStatus === "all" || user.status === filterStatus
    const matchesKYC = filterKYCStatus === "all" || user.kycStatus === filterKYCStatus
    return matchesRole && matchesStatus && matchesKYC
  })

  const getKYCStatusColor = (status: KYCStatus) => {
    switch (status) {
      case "verified": return "default"
      case "pending": return "secondary"
      case "email_verification_required": return "destructive"
      case "stripe_verification_pending": return "secondary"
      case "stripe_verification_submitted": return "default"
      case "rejected": return "destructive"
      case "manual_review": return "default"
      case "expired": return "destructive"
      default: return "secondary"
    }
  }

  const getKYCStatusIcon = (status: KYCStatus) => {
    switch (status) {
      case "verified": return CheckCircle
      case "pending": return Clock
      case "email_verification_required": return Mail
      case "stripe_verification_pending": return Shield
      case "stripe_verification_submitted": return Clock
      case "rejected": return XCircle
      case "manual_review": return AlertTriangle
      case "expired": return XCircle
      default: return Clock
    }
  }

  const getUserRoleIcon = (role: UserRole) => {
    return Users // Simplified for now
  }

  const aggregateMetrics = {
    totalUsers: users.length,
    verifiedUsers: users.filter(u => u.kycStatus === "verified").length,
    pendingKYC: users.filter(u => u.kycStatus.includes("pending") || u.kycStatus.includes("submitted")).length,
    rejectedKYC: users.filter(u => u.kycStatus === "rejected").length,
    emailVerificationPending: users.filter(u => !u.emailVerified).length,
    manualReviewRequired: users.filter(u => u.kycStatus === "manual_review").length
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Phase 1: Onboarding & KYC Management</h2>
        <p className="text-muted-foreground">Stripe Identity integration for all user roles</p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{aggregateMetrics.totalUsers}</div>
            <p className="text-xs text-muted-foreground">All roles</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Verified</CardTitle>
            <UserCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{aggregateMetrics.verifiedUsers}</div>
            <p className="text-xs text-muted-foreground">KYC completed</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending KYC</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{aggregateMetrics.pendingKYC}</div>
            <p className="text-xs text-muted-foreground">In verification</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Email Pending</CardTitle>
            <Mail className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{aggregateMetrics.emailVerificationPending}</div>
            <p className="text-xs text-muted-foreground">Email verification</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Manual Review</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{aggregateMetrics.manualReviewRequired}</div>
            <p className="text-xs text-muted-foreground">Requires attention</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Rejected</CardTitle>
            <XCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{aggregateMetrics.rejectedKYC}</div>
            <p className="text-xs text-muted-foreground">KYC failed</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="users" className="w-full">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="verification">Verification Sessions</TabsTrigger>
          <TabsTrigger value="onboarding">Onboarding Flows</TabsTrigger>
          <TabsTrigger value="invitations">Invitations</TabsTrigger>
          <TabsTrigger value="webhooks">Webhook Events</TabsTrigger>
          <TabsTrigger value="emails">Email Logs</TabsTrigger>
        </TabsList>

        <TabsContent value="users" className="space-y-4">
          {/* Filters */}
          <Card>
            <CardHeader>
              <CardTitle>Filters</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-4 gap-4">
                <div className="space-y-2">
                  <Label>Role</Label>
                  <Select value={filterRole} onValueChange={setFilterRole}>
                    <SelectTrigger>
                      <SelectValue placeholder="All roles" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Roles</SelectItem>
                      <SelectItem value="developer">Developer</SelectItem>
                      <SelectItem value="investor">Investor</SelectItem>
                      <SelectItem value="property_manager">Property Manager</SelectItem>
                      <SelectItem value="admin">Admin</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Status</Label>
                  <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger>
                      <SelectValue placeholder="All statuses" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Statuses</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                      <SelectItem value="suspended">Suspended</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>KYC Status</Label>
                  <Select value={filterKYCStatus} onValueChange={setFilterKYCStatus}>
                    <SelectTrigger>
                      <SelectValue placeholder="All KYC" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All KYC Status</SelectItem>
                      <SelectItem value="verified">Verified</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="stripe_verification_submitted">Submitted</SelectItem>
                      <SelectItem value="rejected">Rejected</SelectItem>
                      <SelectItem value="manual_review">Manual Review</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Actions</Label>
                  <Button variant="outline" className="w-full">
                    <Download className="mr-2 h-4 w-4" />
                    Export Users
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Users List */}
          <Card>
            <CardHeader>
              <CardTitle>User Management</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredUsers.map((user) => {
                  const KYCIcon = getKYCStatusIcon(user.kycStatus)
                  const RoleIcon = getUserRoleIcon(user.role)
                  
                  return (
                    <div key={user.id} className="border rounded-lg p-4">
                      <div className="flex items-start justify-between">
                        <div className="space-y-3 flex-1">
                          <div className="flex items-center space-x-2">
                            <RoleIcon className="h-4 w-4" />
                            <h3 className="font-semibold">{user.firstName} {user.lastName}</h3>
                            <Badge variant="outline">{user.role.replace('_', ' ')}</Badge>
                            <Badge variant={user.status === "active" ? "default" : "secondary"}>
                              {user.status}
                            </Badge>
                            <Badge variant={getKYCStatusColor(user.kycStatus)}>
                              <KYCIcon className="mr-1 h-3 w-3" />
                              {user.kycStatus.replace('_', ' ')}
                            </Badge>
                            {!user.emailVerified && (
                              <Badge variant="destructive">
                                <Mail className="mr-1 h-3 w-3" />
                                Email unverified
                              </Badge>
                            )}
                          </div>

                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                            <div>
                              <span className="text-muted-foreground">Email:</span>
                              <div className="font-medium">{user.email}</div>
                            </div>
                            {user.phone && (
                              <div>
                                <span className="text-muted-foreground">Phone:</span>
                                <div className="font-medium">{user.phone}</div>
                              </div>
                            )}
                            {user.companyName && (
                              <div>
                                <span className="text-muted-foreground">Company:</span>
                                <div className="font-medium">{user.companyName}</div>
                              </div>
                            )}
                            {user.investorType && (
                              <div>
                                <span className="text-muted-foreground">Investor Type:</span>
                                <div className="font-medium">{user.investorType}</div>
                              </div>
                            )}
                          </div>

                          <div className="text-xs text-muted-foreground">
                            Created: {format(user.createdAt, 'MMM dd, yyyy')}
                            {user.lastLoginAt && (
                              <span> • Last login: {format(user.lastLoginAt, 'MMM dd, yyyy')}</span>
                            )}
                            {user.kycCompletedAt && (
                              <span> • KYC completed: {format(user.kycCompletedAt, 'MMM dd, yyyy')}</span>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center space-x-2 ml-4">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="outline" size="sm" onClick={() => setSelectedUser(user)}>
                                <Eye className="mr-1 h-3 w-3" />
                                View Details
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                              <UserDetailsDialog 
                                user={user}
                                onApproveKYC={onApproveKYC}
                                onRejectKYC={onRejectKYC}
                                onManualReview={onManualReview}
                                onResendVerification={onResendVerification}
                              />
                            </DialogContent>
                          </Dialog>

                          {user.kycStatus === "manual_review" && (
                            <Button size="sm" onClick={() => onApproveKYC(user.id)}>
                              Approve KYC
                            </Button>
                          )}

                          {!user.emailVerified && (
                            <Button variant="outline" size="sm" onClick={() => onResendVerification(user.id)}>
                              <Send className="mr-1 h-3 w-3" />
                              Resend
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}

                {filteredUsers.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    <Users className="mx-auto h-12 w-12 mb-4" />
                    <p>No users found</p>
                    <p className="text-sm">Users will appear here as they register and complete onboarding</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="verification" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Stripe Verification Sessions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {verificationSessions.map((session) => (
                  <div key={session.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between">
                      <div className="space-y-2 flex-1">
                        <div className="flex items-center space-x-2">
                          <h3 className="font-semibold">Session {session.id}</h3>
                          <Badge variant={session.status === "verified" ? "default" : "secondary"}>
                            {session.status}
                          </Badge>
                          <Badge variant="outline">{session.sessionType.replace('_', ' ')}</Badge>
                        </div>
                        <div className="grid grid-cols-3 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">User ID:</span>
                            <div className="font-mono">{session.userId}</div>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Stripe ID:</span>
                            <div className="font-mono text-xs">{session.stripeSessionId}</div>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Created:</span>
                            <div>{format(session.createdAt, 'MMM dd, yyyy HH:mm')}</div>
                          </div>
                        </div>
                        <div className="text-sm">
                          <span className="text-muted-foreground">Documents:</span>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {session.submittedDocuments.map((doc, index) => (
                              <Badge key={index} variant={doc.status === "verified" ? "default" : "secondary"}>
                                {doc.type}: {doc.status}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="onboarding" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Onboarding Flows</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {onboardingFlows.map((flow) => (
                  <div key={flow.id} className="border rounded-lg p-4">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <h3 className="font-semibold">User {flow.userId}</h3>
                          <Badge variant="outline">{flow.role.replace('_', ' ')}</Badge>
                          <Badge variant={flow.status === "completed" ? "default" : "secondary"}>
                            {flow.status.replace('_', ' ')}
                          </Badge>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Step {flow.currentStep} of {flow.totalSteps}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Progress</span>
                          <span>{Math.round((flow.currentStep / flow.totalSteps) * 100)}%</span>
                        </div>
                        <Progress value={(flow.currentStep / flow.totalSteps) * 100} className="w-full" />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        {flow.steps.map((step) => (
                          <div key={step.stepNumber} className="flex items-center space-x-2 text-sm">
                            <div className={`w-2 h-2 rounded-full ${
                              step.status === "completed" ? "bg-green-500" : 
                              step.status === "in_progress" ? "bg-blue-500" : 
                              step.status === "failed" ? "bg-red-500" : "bg-gray-300"
                            }`} />
                            <span className="flex-1">{step.stepName}</span>
                            <Badge variant={
                              step.status === "completed" ? "default" : 
                              step.status === "in_progress" ? "secondary" : "outline"
                            }>
                              {step.status.replace('_', ' ')}
                            </Badge>
                          </div>
                        ))}
                      </div>

                      <div className="text-xs text-muted-foreground">
                        Started: {format(flow.startedAt, 'MMM dd, yyyy HH:mm')}
                        {flow.completedAt && (
                          <span> • Completed: {format(flow.completedAt, 'MMM dd, yyyy HH:mm')}</span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="invitations" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Invitations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {invitations.map((invitation) => (
                  <div key={invitation.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between">
                      <div className="space-y-2 flex-1">
                        <div className="flex items-center space-x-2">
                          <h3 className="font-semibold">{invitation.email}</h3>
                          <Badge variant="outline">{invitation.role.replace('_', ' ')}</Badge>
                          <Badge variant={invitation.status === "accepted" ? "default" : "secondary"}>
                            {invitation.status}
                          </Badge>
                        </div>
                        <div className="grid grid-cols-3 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">Invited by:</span>
                            <div className="font-medium">{invitation.invitedByName}</div>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Expires:</span>
                            <div>{format(invitation.expiresAt, 'MMM dd, yyyy')}</div>
                          </div>
                          {invitation.acceptedAt && (
                            <div>
                              <span className="text-muted-foreground">Accepted:</span>
                              <div>{format(invitation.acceptedAt, 'MMM dd, yyyy')}</div>
                            </div>
                          )}
                        </div>
                        {invitation.scope && invitation.scope.length > 0 && (
                          <div className="text-sm">
                            <span className="text-muted-foreground">Scope:</span>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {invitation.scope.map((scope, index) => (
                                <Badge key={index} variant="outline">{scope.replace('_', ' ')}</Badge>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="webhooks" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Stripe Webhook Events</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {webhookEvents.map((event) => (
                  <div key={event.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between">
                      <div className="space-y-2 flex-1">
                        <div className="flex items-center space-x-2">
                          <h3 className="font-semibold font-mono text-sm">{event.eventType}</h3>
                          <Badge variant={event.status === "processed" ? "default" : "destructive"}>
                            {event.status}
                          </Badge>
                        </div>
                        <div className="grid grid-cols-4 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">Event ID:</span>
                            <div className="font-mono text-xs">{event.eventId}</div>
                          </div>
                          <div>
                            <span className="text-muted-foreground">User ID:</span>
                            <div className="font-mono text-xs">{event.userId || 'N/A'}</div>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Session ID:</span>
                            <div className="font-mono text-xs">{event.verificationSessionId || 'N/A'}</div>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Retry Count:</span>
                            <div>{event.retryCount}</div>
                          </div>
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Received: {format(event.createdAt, 'MMM dd, yyyy HH:mm')}
                          {event.processedAt && (
                            <span> • Processed: {format(event.processedAt, 'MMM dd, yyyy HH:mm')}</span>
                          )}
                        </div>
                        {event.errorMessage && (
                          <div className="text-sm text-red-600 bg-red-50 p-2 rounded">
                            Error: {event.errorMessage}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="emails" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Email Logs</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {emailLogs.map((email) => (
                  <div key={email.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between">
                      <div className="space-y-2 flex-1">
                        <div className="flex items-center space-x-2">
                          <h3 className="font-semibold">{email.recipient}</h3>
                          <Badge variant="outline">{email.template.replace('_', ' ')}</Badge>
                          <Badge variant={email.status === "sent" ? "default" : "destructive"}>
                            {email.status}
                          </Badge>
                        </div>
                        <div className="text-sm">
                          <span className="text-muted-foreground">Subject:</span>
                          <div className="font-medium">{email.subject}</div>
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Created: {format(email.createdAt, 'MMM dd, yyyy HH:mm')}
                          {email.sentAt && (
                            <span> • Sent: {format(email.sentAt, 'MMM dd, yyyy HH:mm')}</span>
                          )}
                        </div>
                        {email.failureReason && (
                          <div className="text-sm text-red-600 bg-red-50 p-2 rounded">
                            Failed: {email.failureReason}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

function UserDetailsDialog({
  user,
  onApproveKYC,
  onRejectKYC,
  onManualReview,
  onResendVerification
}: {
  user: UserProfile
  onApproveKYC: (userId: string) => void
  onRejectKYC: (userId: string, reason: string) => void
  onManualReview: (userId: string, notes: string) => void
  onResendVerification: (userId: string) => void
}) {
  return (
    <>
      <DialogHeader>
        <DialogTitle>{user.firstName} {user.lastName}</DialogTitle>
        <DialogDescription>
          {user.role.replace('_', ' ')} • {user.email}
        </DialogDescription>
      </DialogHeader>

      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <h4 className="font-medium mb-2">Profile Information</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Email:</span>
                  <span>{user.email}</span>
                </div>
                {user.phone && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Phone:</span>
                    <span>{user.phone}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Role:</span>
                  <Badge variant="outline">{user.role.replace('_', ' ')}</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Status:</span>
                  <Badge variant={user.status === "active" ? "default" : "secondary"}>
                    {user.status}
                  </Badge>
                </div>
              </div>
            </div>

            {user.companyName && (
              <div>
                <h4 className="font-medium mb-2">Company Information</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Company:</span>
                    <span>{user.companyName}</span>
                  </div>
                  {user.businessRegistrationNumber && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Registration:</span>
                      <span className="font-mono text-xs">{user.businessRegistrationNumber}</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {user.investorType && (
              <div>
                <h4 className="font-medium mb-2">Investor Information</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Type:</span>
                    <span>{user.investorType}</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-4">
            <div>
              <h4 className="font-medium mb-2">Verification Status</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Email Verified:</span>
                  <Badge variant={user.emailVerified ? "default" : "destructive"}>
                    {user.emailVerified ? "Yes" : "No"}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">KYC Status:</span>
                  <Badge variant={user.kycStatus === "verified" ? "default" : "secondary"}>
                    {user.kycStatus.replace('_', ' ')}
                  </Badge>
                </div>
                {user.stripeVerificationSessionId && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Stripe Session:</span>
                    <span className="font-mono text-xs">{user.stripeVerificationSessionId}</span>
                  </div>
                )}
                {user.stripeVerificationStatus && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Stripe Status:</span>
                    <Badge variant="outline">{user.stripeVerificationStatus}</Badge>
                  </div>
                )}
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-2">Timeline</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Created:</span>
                  <span>{format(user.createdAt, 'MMM dd, yyyy HH:mm')}</span>
                </div>
                {user.emailVerifiedAt && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Email Verified:</span>
                    <span>{format(user.emailVerifiedAt, 'MMM dd, yyyy HH:mm')}</span>
                  </div>
                )}
                {user.kycSubmittedAt && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">KYC Submitted:</span>
                    <span>{format(user.kycSubmittedAt, 'MMM dd, yyyy HH:mm')}</span>
                  </div>
                )}
                {user.kycCompletedAt && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">KYC Completed:</span>
                    <span>{format(user.kycCompletedAt, 'MMM dd, yyyy HH:mm')}</span>
                  </div>
                )}
                {user.lastLoginAt && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Last Login:</span>
                    <span>{format(user.lastLoginAt, 'MMM dd, yyyy HH:mm')}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {(user.kycRejectionReason || user.manualReviewNotes) && (
          <div className="space-y-2">
            {user.kycRejectionReason && (
              <div>
                <h4 className="font-medium mb-2 text-red-600">Rejection Reason</h4>
                <div className="text-sm bg-red-50 p-3 rounded border border-red-200">
                  {user.kycRejectionReason}
                </div>
              </div>
            )}
            {user.manualReviewNotes && (
              <div>
                <h4 className="font-medium mb-2">Manual Review Notes</h4>
                <div className="text-sm bg-gray-50 p-3 rounded border">
                  {user.manualReviewNotes}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <DialogFooter className="flex justify-between">
        <div className="flex space-x-2">
          {!user.emailVerified && (
            <Button variant="outline" onClick={() => onResendVerification(user.id)}>
              <Send className="mr-2 h-4 w-4" />
              Resend Email
            </Button>
          )}
        </div>
        <div className="flex space-x-2">
          {user.kycStatus === "manual_review" && (
            <>
              <Button variant="outline" onClick={() => onRejectKYC(user.id, "Manual review failed")}>
                Reject KYC
              </Button>
              <Button onClick={() => onApproveKYC(user.id)}>
                Approve KYC
              </Button>
            </>
          )}
        </div>
      </DialogFooter>
    </>
  )
}