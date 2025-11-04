"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { phase6SampleData } from "@/lib/phase6-sample-data"
import { 
  Shield,
  Users,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Eye,
  Settings,
  Snowflake,
  Unlock,
  Flag,
  CheckCircle,
  XCircle,
  Clock,
  Search,
  Filter,
  Download,
  BarChart3,
  PieChart,
  DollarSign,
  Activity,
  FileText,
  Bell,
  RefreshCw,
  Zap
} from "lucide-react"

export function AdminWalletManagement() {
  const [selectedWallet, setSelectedWallet] = useState<string>("")
  const [actionType, setActionType] = useState<string>("")
  const [actionReason, setActionReason] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")

  const { 
    wallets, 
    analytics, 
    complianceAlerts, 
    auditLogs, 
    reconciliationEntries,
    transactions,
    distributionBatches
  } = phase6SampleData

  const filteredWallets = wallets.filter(wallet => {
    if (filterStatus !== "all" && wallet.status !== filterStatus) return false
    if (searchTerm && !wallet.userId.toLowerCase().includes(searchTerm.toLowerCase())) return false
    return true
  })

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-AU', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "ACTIVE": return "bg-green-100 text-green-800"
      case "FROZEN": return "bg-red-100 text-red-800"
      case "RESTRICTED": return "bg-orange-100 text-orange-800"
      case "SUSPENDED": return "bg-gray-100 text-gray-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getRiskColor = (tier: string) => {
    switch (tier) {
      case "LOW": return "bg-green-100 text-green-800"
      case "MEDIUM": return "bg-yellow-100 text-yellow-800"
      case "HIGH": return "bg-orange-100 text-orange-800"
      case "RESTRICTED": return "bg-red-100 text-red-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "LOW": return "bg-blue-100 text-blue-800"
      case "MEDIUM": return "bg-yellow-100 text-yellow-800"
      case "HIGH": return "bg-orange-100 text-orange-800"
      case "CRITICAL": return "bg-red-100 text-red-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const handleWalletAction = (walletId: string, action: string) => {
    console.log("Wallet action:", { walletId, action, reason: actionReason })
    // API call would go here
    setSelectedWallet("")
    setActionType("")
    setActionReason("")
  }

  const runDistribution = (batchId: string) => {
    console.log("Running distribution batch:", batchId)
    // API call would go here
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Admin Wallet Management</h1>
          <p className="text-muted-foreground">
            Monitor, control, and manage all user wallets and compliance
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Reconcile
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Wallets</p>
                <p className="text-2xl font-bold">{analytics.total_wallets}</p>
                <p className="text-xs text-green-600">
                  {analytics.active_wallets} active
                </p>
              </div>
              <Users className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Balance</p>
                <p className="text-2xl font-bold">{formatCurrency(analytics.total_balance)}</p>
                <p className="text-xs text-muted-foreground">
                  Across all wallets
                </p>
              </div>
              <DollarSign className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Daily Volume</p>
                <p className="text-2xl font-bold">
                  {formatCurrency(analytics.daily_volume.topups + analytics.daily_volume.withdrawals)}
                </p>
                <p className="text-xs text-blue-600">
                  +{((analytics.daily_volume.topups / (analytics.daily_volume.topups + analytics.daily_volume.withdrawals)) * 100).toFixed(1)}% inflow
                </p>
              </div>
              <Activity className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Compliance Alerts</p>
                <p className="text-2xl font-bold">{complianceAlerts.length}</p>
                <p className="text-xs text-orange-600">
                  {complianceAlerts.filter(a => a.status === 'OPEN').length} open
                </p>
              </div>
              <AlertTriangle className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="wallets">Wallet Management</TabsTrigger>
          <TabsTrigger value="compliance">Compliance Alerts</TabsTrigger>
          <TabsTrigger value="distributions">Distributions</TabsTrigger>
          <TabsTrigger value="reconciliation">Reconciliation</TabsTrigger>
          <TabsTrigger value="audit">Audit Log</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Risk Distribution */}
            <Card>
              <CardHeader>
                <CardTitle>Risk Distribution</CardTitle>
                <CardDescription>Wallet distribution by risk tier</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {analytics.risk_distribution.map((risk) => (
                    <div key={risk.tier} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Badge className={getRiskColor(risk.tier)}>{risk.tier}</Badge>
                        <span className="text-sm">{risk.count} wallets</span>
                      </div>
                      <span className="font-medium">{risk.percentage}%</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Top Activities */}
            <Card>
              <CardHeader>
                <CardTitle>Top Activities</CardTitle>
                <CardDescription>Most common transaction types</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {analytics.top_activities.map((activity) => (
                    <div key={activity.type} className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">{activity.type.replace('_', ' ')}</div>
                        <div className="text-sm text-muted-foreground">{activity.count} transactions</div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">{formatCurrency(activity.volume)}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Monthly Volume Trend */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Monthly Volume</CardTitle>
                <CardDescription>Transaction volume breakdown</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-6">
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">
                      {formatCurrency(analytics.monthly_volume.topups)}
                    </div>
                    <div className="text-sm text-muted-foreground">Top-ups</div>
                  </div>
                  <div className="text-center p-4 bg-red-50 rounded-lg">
                    <div className="text-2xl font-bold text-red-600">
                      {formatCurrency(analytics.monthly_volume.withdrawals)}
                    </div>
                    <div className="text-sm text-muted-foreground">Withdrawals</div>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">
                      {formatCurrency(analytics.monthly_volume.transfers)}
                    </div>
                    <div className="text-sm text-muted-foreground">Transfers</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Wallet Management Tab */}
        <TabsContent value="wallets">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Wallet Management</CardTitle>
                  <CardDescription>Monitor and control user wallets</CardDescription>
                </div>
                <div className="flex gap-2">
                  <div className="relative">
                    <Search className="h-4 w-4 absolute left-3 top-3 text-muted-foreground" />
                    <Input
                      placeholder="Search users..."
                      className="pl-9 w-64"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="ACTIVE">Active</SelectItem>
                      <SelectItem value="FROZEN">Frozen</SelectItem>
                      <SelectItem value="RESTRICTED">Restricted</SelectItem>
                      <SelectItem value="SUSPENDED">Suspended</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredWallets.map((wallet) => (
                  <div key={wallet.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                        <Users className="h-6 w-6 text-blue-600" />
                      </div>
                      <div>
                        <div className="font-medium">{wallet.userId}</div>
                        <div className="text-sm text-muted-foreground">
                          Created {formatDate(wallet.created_at)}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Badge className={getStatusColor(wallet.status)}>
                          {wallet.status}
                        </Badge>
                        <Badge className={getRiskColor(wallet.risk_tier)}>
                          {wallet.risk_tier}
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <div className="font-medium">{formatCurrency(wallet.balances.available)}</div>
                        <div className="text-sm text-muted-foreground">Available</div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">{formatCurrency(wallet.balances.total)}</div>
                        <div className="text-sm text-muted-foreground">Total</div>
                      </div>
                      
                      <div className="flex gap-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm" onClick={() => setSelectedWallet(wallet.id)}>
                              <Eye className="h-4 w-4 mr-1" />
                              View
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl">
                            <DialogHeader>
                              <DialogTitle>Wallet Details - {wallet.userId}</DialogTitle>
                              <DialogDescription>
                                Manage wallet settings and restrictions
                              </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <Label>Wallet Status</Label>
                                  <Select defaultValue={wallet.status}>
                                    <SelectTrigger>
                                      <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="ACTIVE">Active</SelectItem>
                                      <SelectItem value="FROZEN">Frozen</SelectItem>
                                      <SelectItem value="RESTRICTED">Restricted</SelectItem>
                                      <SelectItem value="SUSPENDED">Suspended</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>
                                <div>
                                  <Label>Risk Tier</Label>
                                  <Select defaultValue={wallet.risk_tier}>
                                    <SelectTrigger>
                                      <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="LOW">Low</SelectItem>
                                      <SelectItem value="MEDIUM">Medium</SelectItem>
                                      <SelectItem value="HIGH">High</SelectItem>
                                      <SelectItem value="RESTRICTED">Restricted</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>
                              </div>
                              
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <Label>Daily Top-up Limit</Label>
                                  <Input defaultValue={wallet.limits.daily_topup} type="number" />
                                </div>
                                <div>
                                  <Label>Daily Withdrawal Limit</Label>
                                  <Input defaultValue={wallet.limits.daily_withdrawal} type="number" />
                                </div>
                              </div>
                              
                              <div>
                                <Label>Action Reason</Label>
                                <Textarea 
                                  placeholder="Provide reason for changes..."
                                  value={actionReason}
                                  onChange={(e) => setActionReason(e.target.value)}
                                />
                              </div>
                              
                              <div className="flex gap-2 pt-4">
                                <Button onClick={() => handleWalletAction(wallet.id, 'freeze')} variant="destructive">
                                  <Snowflake className="h-4 w-4 mr-2" />
                                  Freeze Wallet
                                </Button>
                                <Button onClick={() => handleWalletAction(wallet.id, 'restrict')} variant="outline">
                                  <Flag className="h-4 w-4 mr-2" />
                                  Restrict
                                </Button>
                                <Button onClick={() => handleWalletAction(wallet.id, 'update_limits')}>
                                  <Settings className="h-4 w-4 mr-2" />
                                  Update Limits
                                </Button>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Compliance Alerts Tab */}
        <TabsContent value="compliance">
          <Card>
            <CardHeader>
              <CardTitle>Compliance Alerts</CardTitle>
              <CardDescription>Monitor and investigate suspicious activities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {complianceAlerts.map((alert) => (
                  <div key={alert.id} className="p-4 border rounded-lg">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-3">
                        <AlertTriangle className="h-5 w-5 text-orange-500" />
                        <div>
                          <div className="font-medium">{alert.type.replace('_', ' ')}</div>
                          <div className="text-sm text-muted-foreground">{alert.description}</div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Badge className={getSeverityColor(alert.severity)}>
                          {alert.severity}
                        </Badge>
                        <Badge variant={alert.status === 'OPEN' ? "destructive" : "outline"}>
                          {alert.status}
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-4 gap-4 text-sm">
                      <div>
                        <div className="text-muted-foreground">Wallet</div>
                        <div className="font-medium">{alert.wallet_id}</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Transactions</div>
                        <div className="font-medium">{alert.transaction_ids.length}</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Assigned To</div>
                        <div className="font-medium">{alert.assigned_to || 'Unassigned'}</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Created</div>
                        <div className="font-medium">{formatDate(alert.created_at)}</div>
                      </div>
                    </div>
                    
                    <div className="flex gap-2 mt-4">
                      <Button size="sm">
                        <Eye className="h-4 w-4 mr-2" />
                        Investigate
                      </Button>
                      <Button size="sm" variant="outline">
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Resolve
                      </Button>
                      <Button size="sm" variant="outline">
                        <XCircle className="h-4 w-4 mr-2" />
                        False Positive
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Distributions Tab */}
        <TabsContent value="distributions">
          <Card>
            <CardHeader>
              <CardTitle>Distribution Management</CardTitle>
              <CardDescription>Execute and monitor distribution batches</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {distributionBatches.map((batch) => (
                  <div key={batch.id} className="p-4 border rounded-lg">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className="font-medium">{batch.project_name}</h4>
                        <p className="text-sm text-muted-foreground">{batch.period}</p>
                      </div>
                      <Badge className={batch.status === 'EXECUTED' ? 'bg-green-100 text-green-800' : batch.status === 'VALIDATED' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'}>
                        {batch.status}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-4 gap-4 text-sm mb-4">
                      <div>
                        <div className="text-muted-foreground">Total Amount</div>
                        <div className="font-medium">{formatCurrency(batch.total_amount)}</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Recipients</div>
                        <div className="font-medium">{batch.items.length} investors</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Executed By</div>
                        <div className="font-medium">{batch.executed_by || 'Pending'}</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Date</div>
                        <div className="font-medium">
                          {batch.executed_at ? formatDate(batch.executed_at) : formatDate(batch.created_at)}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      {batch.status === 'VALIDATED' && (
                        <Button onClick={() => runDistribution(batch.id)}>
                          <Zap className="h-4 w-4 mr-2" />
                          Execute Distribution
                        </Button>
                      )}
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-2" />
                        View Details
                      </Button>
                      <Button variant="outline" size="sm">
                        <Download className="h-4 w-4 mr-2" />
                        Export
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Reconciliation Tab */}
        <TabsContent value="reconciliation">
          <Card>
            <CardHeader>
              <CardTitle>Transaction Reconciliation</CardTitle>
              <CardDescription>Match external transactions with internal records</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {reconciliationEntries.map((entry) => (
                  <div key={entry.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className={`w-3 h-3 rounded-full ${entry.status === 'MATCHED' ? 'bg-green-500' : entry.status === 'UNMATCHED' ? 'bg-yellow-500' : 'bg-red-500'}`} />
                      <div>
                        <div className="font-medium">{entry.external_ref}</div>
                        <div className="text-sm text-muted-foreground">
                          {entry.source} • {formatDate(entry.transaction_date)}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="font-medium">{formatCurrency(entry.amount)}</div>
                        <div className="text-sm text-muted-foreground">{entry.currency}</div>
                      </div>
                      
                      <Badge variant={entry.status === 'MATCHED' ? "default" : entry.status === 'UNMATCHED' ? "secondary" : "destructive"}>
                        {entry.status}
                      </Badge>
                      
                      {entry.status === 'UNMATCHED' && (
                        <Button size="sm">
                          <RefreshCw className="h-4 w-4 mr-2" />
                          Match
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Audit Log Tab */}
        <TabsContent value="audit">
          <Card>
            <CardHeader>
              <CardTitle>Audit Log</CardTitle>
              <CardDescription>Complete audit trail of all admin actions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {auditLogs.map((log) => (
                  <div key={log.id} className="p-4 border rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-3">
                        <Shield className="h-5 w-5 text-blue-500" />
                        <div>
                          <div className="font-medium">{log.action.replace('_', ' ')}</div>
                          <div className="text-sm text-muted-foreground">
                            by {log.actor_name} • {formatDate(log.timestamp)}
                          </div>
                        </div>
                      </div>
                      <Badge variant="outline">{log.resource_type}</Badge>
                    </div>
                    
                    <div className="text-sm">
                      <div className="mb-2">
                        <span className="font-medium">Resource:</span> {log.resource_id}
                      </div>
                      {Object.keys(log.details).length > 0 && (
                        <div className="mb-2">
                          <span className="font-medium">Details:</span> {JSON.stringify(log.details)}
                        </div>
                      )}
                      <div className="flex gap-1">
                        {log.reason_codes.map((code) => (
                          <Badge key={code} variant="outline" className="text-xs">
                            {code}
                          </Badge>
                        ))}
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