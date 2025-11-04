"use client"

import React, { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { 
  AlertTriangle, 
  DollarSign, 
  Clock, 
  CheckCircle, 
  XCircle,
  CreditCard,
  FileText,
  Calendar,
  Shield,
  Banknote,
  Receipt,
  AlertCircle,
  Plus,
  Eye,
  Download,
  Bell,
  Lock
} from 'lucide-react'
import type { 
  DeveloperPaybackObligation, 
  DeveloperPayment, 
  PaybackSummary,
  PaybackType,
  PaybackStatus,
  PaybackPriority 
} from '@/lib/developer-payback-types'

// Mock data for demonstration - Updated for 25 Hardy St Duplex ($10M project)
const mockPaybackData: PaybackSummary = {
  projectId: "proj-004",
  project_name: "25 Hardy St Duplex",
  developerId: "dev-004", // Hardy Builders Pty Ltd
  total_obligations: 875000, // Scaled for $10M project
  total_outstanding: 320000, // Platform fees + advance repayments
  total_paid: 555000, // Majority already paid
  total_overdue: 180000, // Q3 platform fee overdue
  high_priority_count: 2,
  blocking_distributions_count: 1,
  next_due_date: "2024-11-15",
  days_until_next_due: 32,
  can_proceed_with_distributions: false,
  blocking_obligations: [
    {
      id: "payback-001",
      projectId: "proj-004",
      developerId: "dev-004", 
      project_name: "25 Hardy St Duplex",
      type: "PLATFORM_FEE",
      description: "Q3 2024 Platform Management Fee (1.8% annual rate)",
      original_amount: 180000, // Quarterly fee: 1.8% of $10M / 4 = $45K, accumulated for Q3
      outstanding_amount: 180000,
      paid_amount: 0,
      due_date: "2024-10-31",
      status: "OVERDUE",
      priority: "HIGH",
      is_blocking_distributions: true,
      blocks_until_paid: true,
      created_at: "2024-09-01",
      notes: "Critical quarterly platform fee payment required before Q4 distributions"
    }
  ],
  recent_payments: [
    {
      id: "payment-001",
      payback_obligation_id: "payback-002",
      projectId: "proj-004",
      developerId: "dev-004",
      amount: 250000, // Recent advance repayment
      payment_method: "BANK_TRANSFER",
      reference_number: "TXN-20241001-HB001",
      status: "CONFIRMED",
      verified_by: "admin@luxivana.com",
      verified_at: "2024-10-02T10:30:00Z",
      initiated_at: "2024-10-01T14:00:00Z",
      processed_at: "2024-10-01T16:45:00Z"
    }
  ],
  last_updated: "2024-10-14T09:00:00Z"
}

const mockObligations: DeveloperPaybackObligation[] = [
  {
    id: "payback-001",
    projectId: "proj-004",
    developerId: "dev-004", // Hardy Builders Pty Ltd
    project_name: "25 Hardy St Duplex", 
    type: "PLATFORM_FEE",
    description: "Q3 2024 Platform Management Fee (1.8% annual rate)",
    original_amount: 180000, // Accumulated quarterly fee for $10M project
    outstanding_amount: 180000,
    paid_amount: 0,
    due_date: "2024-10-31",
    status: "OVERDUE",
    priority: "HIGH",
    is_blocking_distributions: true,
    blocks_until_paid: true,
    created_at: "2024-09-01"
  },
  {
    id: "payback-002",
    projectId: "proj-004",
    developerId: "dev-004",
    project_name: "25 Hardy St Duplex",
    type: "ADVANCE_REPAYMENT",
    description: "Construction Advance Repayment - Phase 3",
    original_amount: 500000, // Scaled for $10M project
    outstanding_amount: 140000,
    paid_amount: 360000,
    due_date: "2024-11-15",
    status: "PARTIALLY_PAID",
    priority: "MEDIUM",
    is_blocking_distributions: false,
    blocks_until_paid: false,
    created_at: "2024-06-01"
  },
  {
    id: "payback-003",
    projectId: "proj-004",
    developerId: "dev-004",
    project_name: "25 Hardy St Duplex",
    type: "DEVELOPMENT_FEE",
    description: "Development Management Fee - Completion Bonus",
    original_amount: 195000, // 18% performance fee calculation partial
    outstanding_amount: 0,
    paid_amount: 195000,
    due_date: "2024-09-30",
    status: "PAID",
    priority: "LOW",
    is_blocking_distributions: false,
    blocks_until_paid: false,
    created_at: "2024-08-01"
  }
]

interface DeveloperPaybackDashboardProps {
  projectId?: string
  developerId?: string
}

export function DeveloperPaybackDashboard({ projectId, developerId }: DeveloperPaybackDashboardProps) {
  const [activeTab, setActiveTab] = useState('overview')
  const [showPaymentDialog, setShowPaymentDialog] = useState(false)
  const [showCreateObligationDialog, setShowCreateObligationDialog] = useState(false)
  const [selectedObligation, setSelectedObligation] = useState<DeveloperPaybackObligation | null>(null)
  const [paymentAmount, setPaymentAmount] = useState('')
  const [paymentMethod, setPaymentMethod] = useState('')
  const [paymentReference, setPaymentReference] = useState('')
  const [paymentNotes, setPaymentNotes] = useState('')

  // New obligation form state
  const [newObligation, setNewObligation] = useState({
    type: 'PLATFORM_FEE' as PaybackType,
    description: '',
    amount: '',
    due_date: '',
    priority: 'MEDIUM' as PaybackPriority,
    blocks_distributions: false,
    notes: ''
  })

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-AU', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const getStatusBadge = (status: PaybackStatus) => {
    const colors = {
      'PENDING': 'bg-yellow-100 text-yellow-800',
      'PARTIALLY_PAID': 'bg-blue-100 text-blue-800',
      'PAID': 'bg-green-100 text-green-800',
      'OVERDUE': 'bg-red-100 text-red-800',
      'WAIVED': 'bg-gray-100 text-gray-800'
    }
    return <Badge className={colors[status]}>{status.replace('_', ' ')}</Badge>
  }

  const getPriorityBadge = (priority: PaybackPriority) => {
    const colors = {
      'HIGH': 'bg-red-100 text-red-800',
      'MEDIUM': 'bg-yellow-100 text-yellow-800',
      'LOW': 'bg-green-100 text-green-800'
    }
    return <Badge className={colors[priority]}>{priority}</Badge>
  }

  const handleProcessPayment = () => {
    // Process payment logic here
    console.log('Processing payment:', {
      obligation: selectedObligation?.id,
      amount: paymentAmount,
      method: paymentMethod,
      reference: paymentReference,
      notes: paymentNotes
    })
    setShowPaymentDialog(false)
    // Reset form
    setPaymentAmount('')
    setPaymentMethod('')
    setPaymentReference('')
    setPaymentNotes('')
  }

  const handleCreateObligation = () => {
    // Create new obligation logic here
    console.log('Creating obligation:', newObligation)
    setShowCreateObligationDialog(false)
    // Reset form
    setNewObligation({
      type: 'PLATFORM_FEE',
      description: '',
      amount: '',
      due_date: '',
      priority: 'MEDIUM',
      blocks_distributions: false,
      notes: ''
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Developer Payback Management</h1>
          <p className="text-muted-foreground">
            Manage developer obligations before investor distributions
          </p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => setShowCreateObligationDialog(true)}>
            <Plus className="h-4 w-4 mr-2" />
            New Obligation
          </Button>
        </div>
      </div>

      {/* Distribution Status Alert */}
      {!mockPaybackData.can_proceed_with_distributions && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="pt-6">
            <div className="flex items-start gap-4">
              <div className="p-2 bg-red-100 rounded-lg">
                <Lock className="h-6 w-6 text-red-600" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-red-900 mb-2">
                  Distributions Blocked - Payback Required
                </h4>
                <p className="text-red-800 text-sm mb-4">
                  {mockPaybackData.blocking_distributions_count} outstanding obligation(s) must be resolved 
                  before investor distributions can proceed.
                </p>
                <div className="space-y-2">
                  {mockPaybackData.blocking_obligations.map(obligation => (
                    <div key={obligation.id} className="flex items-center justify-between p-3 bg-white rounded-lg">
                      <div>
                        <p className="font-medium">{obligation.description}</p>
                        <p className="text-sm text-gray-600">Due: {formatDate(obligation.due_date)}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-red-600">{formatCurrency(obligation.outstanding_amount)}</p>
                        <Button 
                          size="sm" 
                          onClick={() => {
                            setSelectedObligation(obligation)
                            setShowPaymentDialog(true)
                          }}
                        >
                          Pay Now
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Outstanding</p>
                <h3 className="text-2xl font-bold text-red-600">
                  {formatCurrency(mockPaybackData.total_outstanding)}
                </h3>
                <p className="text-xs text-red-600 flex items-center mt-1">
                  <AlertTriangle className="h-3 w-3 mr-1" />
                  {mockPaybackData.high_priority_count} high priority
                </p>
              </div>
              <div className="h-12 w-12 bg-red-100 rounded-lg flex items-center justify-center">
                <DollarSign className="h-6 w-6 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Paid</p>
                <h3 className="text-2xl font-bold text-green-600">
                  {formatCurrency(mockPaybackData.total_paid)}
                </h3>
                <p className="text-xs text-gray-600 mt-1">
                  {((mockPaybackData.total_paid / mockPaybackData.total_obligations) * 100).toFixed(1)}% complete
                </p>
              </div>
              <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Overdue Amount</p>
                <h3 className="text-2xl font-bold text-orange-600">
                  {formatCurrency(mockPaybackData.total_overdue)}
                </h3>
                <p className="text-xs text-orange-600 mt-1">
                  Immediate attention required
                </p>
              </div>
              <div className="h-12 w-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <Clock className="h-6 w-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Next Due</p>
                <h3 className="text-lg font-bold">
                  {mockPaybackData.days_until_next_due} days
                </h3>
                <p className="text-xs text-gray-600 mt-1">
                  {formatDate(mockPaybackData.next_due_date || '')}
                </p>
              </div>
              <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Calendar className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="obligations">All Obligations</TabsTrigger>
          <TabsTrigger value="payments">Payment History</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          {/* Payment Progress */}
          <Card>
            <CardHeader>
              <CardTitle>Payment Progress</CardTitle>
              <CardDescription>Overall progress on developer obligations</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Completion Progress</span>
                  <span>{((mockPaybackData.total_paid / mockPaybackData.total_obligations) * 100).toFixed(1)}%</span>
                </div>
                <Progress 
                  value={(mockPaybackData.total_paid / mockPaybackData.total_obligations) * 100} 
                  className="h-2"
                />
              </div>
              
              <div className="grid grid-cols-3 gap-4 mt-4">
                <div className="text-center p-3 bg-green-50 rounded-lg">
                  <div className="text-lg font-bold text-green-600">
                    {formatCurrency(mockPaybackData.total_paid)}
                  </div>
                  <div className="text-sm text-green-700">Paid</div>
                </div>
                <div className="text-center p-3 bg-yellow-50 rounded-lg">
                  <div className="text-lg font-bold text-yellow-600">
                    {formatCurrency(mockPaybackData.total_outstanding - mockPaybackData.total_overdue)}
                  </div>
                  <div className="text-sm text-yellow-700">Pending</div>
                </div>
                <div className="text-center p-3 bg-red-50 rounded-lg">
                  <div className="text-lg font-bold text-red-600">
                    {formatCurrency(mockPaybackData.total_overdue)}
                  </div>
                  <div className="text-sm text-red-700">Overdue</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Urgent Actions Required */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-orange-500" />
                Urgent Actions Required
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockObligations.filter(o => o.status === 'OVERDUE' || o.is_blocking_distributions).map(obligation => (
                  <div key={obligation.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-medium">{obligation.description}</h4>
                        {getStatusBadge(obligation.status)}
                        {getPriorityBadge(obligation.priority)}
                      </div>
                      <p className="text-sm text-gray-600">Due: {formatDate(obligation.due_date)}</p>
                      {obligation.is_blocking_distributions && (
                        <p className="text-xs text-red-600 mt-1">
                          🚫 Blocking distributions
                        </p>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold">{formatCurrency(obligation.outstanding_amount)}</p>
                      <Button 
                        size="sm" 
                        onClick={() => {
                          setSelectedObligation(obligation)
                          setShowPaymentDialog(true)
                        }}
                      >
                        Process Payment
                      </Button>
                    </div>
                  </div>
                ))}
                {mockObligations.filter(o => o.status === 'OVERDUE' || o.is_blocking_distributions).length === 0 && (
                  <p className="text-center text-gray-500 py-8">No urgent actions required</p>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="obligations" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>All Payment Obligations</CardTitle>
              <CardDescription>Complete list of developer payment obligations</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Type</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Original Amount</TableHead>
                    <TableHead>Outstanding</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockObligations.map(obligation => (
                    <TableRow key={obligation.id}>
                      <TableCell className="font-medium">{obligation.type}</TableCell>
                      <TableCell>{obligation.description}</TableCell>
                      <TableCell>{formatCurrency(obligation.original_amount)}</TableCell>
                      <TableCell className="font-medium">
                        {formatCurrency(obligation.outstanding_amount)}
                      </TableCell>
                      <TableCell>{formatDate(obligation.due_date)}</TableCell>
                      <TableCell>{getStatusBadge(obligation.status)}</TableCell>
                      <TableCell>{getPriorityBadge(obligation.priority)}</TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          {obligation.outstanding_amount > 0 && (
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => {
                                setSelectedObligation(obligation)
                                setShowPaymentDialog(true)
                              }}
                            >
                              Pay
                            </Button>
                          )}
                          <Button size="sm" variant="ghost">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payments" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Payments</CardTitle>
              <CardDescription>Payment history and confirmations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockPaybackData.recent_payments.map(payment => (
                  <div key={payment.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-green-100 rounded-lg">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                      </div>
                      <div>
                        <p className="font-medium">{formatCurrency(payment.amount)}</p>
                        <p className="text-sm text-gray-600">
                          {payment.payment_method} • {payment.reference_number}
                        </p>
                        <p className="text-xs text-gray-500">
                          Processed: {formatDate(payment.processed_at || payment.initiated_at)}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge className="bg-green-100 text-green-800">{payment.status}</Badge>
                      {payment.verified_by && (
                        <p className="text-xs text-gray-500 mt-1">
                          Verified by {payment.verified_by}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Payback Configuration</CardTitle>
              <CardDescription>Configure how paybacks affect distributions</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Require Payback Before Distributions</Label>
                  <Select defaultValue="yes">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="yes">Yes - Block distributions</SelectItem>
                      <SelectItem value="no">No - Allow distributions</SelectItem>
                      <SelectItem value="partial">Partial - Allow with clearance %</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Minimum Clearance Percentage</Label>
                  <Input type="number" placeholder="80" />
                </div>
                <div className="space-y-2">
                  <Label>Grace Period (Days)</Label>
                  <Input type="number" placeholder="5" />
                </div>
                <div className="space-y-2">
                  <Label>Auto-Block Distributions</Label>
                  <Select defaultValue="yes">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="yes">Yes</SelectItem>
                      <SelectItem value="no">No</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Payment Dialog */}
      <Dialog open={showPaymentDialog} onOpenChange={setShowPaymentDialog}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Process Payment</DialogTitle>
            <DialogDescription>
              Process payment for: {selectedObligation?.description}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="flex justify-between mb-2">
                <span>Outstanding Amount:</span>
                <span className="font-bold">{formatCurrency(selectedObligation?.outstanding_amount || 0)}</span>
              </div>
              <div className="flex justify-between">
                <span>Due Date:</span>
                <span>{selectedObligation ? formatDate(selectedObligation.due_date) : ''}</span>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="payment-amount">Payment Amount</Label>
              <Input
                id="payment-amount"
                type="number"
                placeholder="Enter amount"
                value={paymentAmount}
                onChange={(e) => setPaymentAmount(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="payment-method">Payment Method</Label>
              <Select value={paymentMethod} onValueChange={setPaymentMethod}>
                <SelectTrigger>
                  <SelectValue placeholder="Select payment method" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="BANK_TRANSFER">Bank Transfer</SelectItem>
                  <SelectItem value="WIRE">Wire Transfer</SelectItem>
                  <SelectItem value="CHECK">Check</SelectItem>
                  <SelectItem value="WALLET_DEBIT">Wallet Debit</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="payment-reference">Reference Number</Label>
              <Input
                id="payment-reference"
                placeholder="Transaction reference"
                value={paymentReference}
                onChange={(e) => setPaymentReference(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="payment-notes">Notes (Optional)</Label>
              <Textarea
                id="payment-notes"
                placeholder="Additional notes"
                value={paymentNotes}
                onChange={(e) => setPaymentNotes(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowPaymentDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleProcessPayment}>
              Process Payment
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Create Obligation Dialog */}
      <Dialog open={showCreateObligationDialog} onOpenChange={setShowCreateObligationDialog}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Create New Obligation</DialogTitle>
            <DialogDescription>
              Add a new payment obligation for the developer
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="obligation-type">Obligation Type</Label>
              <Select 
                value={newObligation.type} 
                onValueChange={(value: PaybackType) => setNewObligation({...newObligation, type: value})}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="PLATFORM_FEE">Platform Fee</SelectItem>
                  <SelectItem value="ADVANCE_REPAYMENT">Advance Repayment</SelectItem>
                  <SelectItem value="MANAGEMENT_FEE">Management Fee</SelectItem>
                  <SelectItem value="DEVELOPMENT_FEE">Development Fee</SelectItem>
                  <SelectItem value="INTEREST">Interest</SelectItem>
                  <SelectItem value="OTHER">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="obligation-description">Description</Label>
              <Input
                id="obligation-description"
                placeholder="Brief description of the obligation"
                value={newObligation.description}
                onChange={(e) => setNewObligation({...newObligation, description: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="obligation-amount">Amount</Label>
              <Input
                id="obligation-amount"
                type="number"
                placeholder="0"
                value={newObligation.amount}
                onChange={(e) => setNewObligation({...newObligation, amount: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="obligation-due-date">Due Date</Label>
              <Input
                id="obligation-due-date"
                type="date"
                value={newObligation.due_date}
                onChange={(e) => setNewObligation({...newObligation, due_date: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="obligation-priority">Priority</Label>
              <Select 
                value={newObligation.priority} 
                onValueChange={(value: PaybackPriority) => setNewObligation({...newObligation, priority: value})}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="HIGH">High</SelectItem>
                  <SelectItem value="MEDIUM">Medium</SelectItem>
                  <SelectItem value="LOW">Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="blocks-distributions"
                checked={newObligation.blocks_distributions}
                onChange={(e) => setNewObligation({...newObligation, blocks_distributions: e.target.checked})}
              />
              <Label htmlFor="blocks-distributions">Block distributions until paid</Label>
            </div>
            <div className="space-y-2">
              <Label htmlFor="obligation-notes">Notes (Optional)</Label>
              <Textarea
                id="obligation-notes"
                placeholder="Additional notes or terms"
                value={newObligation.notes}
                onChange={(e) => setNewObligation({...newObligation, notes: e.target.value})}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCreateObligationDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreateObligation}>
              Create Obligation
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}