"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { phase6SampleData } from "@/lib/phase6-sample-data"
import { useAuth } from "@/contexts/auth-context"
import { 
  Wallet,
  CreditCard,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownLeft,
  RefreshCw,
  Eye,
  EyeOff,
  Download,
  Plus,
  Minus,
  ArrowRightLeft,
  MapPin,
  Calendar,
  AlertTriangle,
  CheckCircle,
  Clock,
  DollarSign,
  PieChart,
  BarChart3,
  Filter,
  Search,
  Settings,
  Shield,
  Building2
} from "lucide-react"

export function Phase6WalletDashboard() {
  const { user } = useAuth()
  const userRole = user?.role || "investor"
  const [selectedWallet, setSelectedWallet] = useState(phase6SampleData.wallets[0].id)
  const [showBalance, setShowBalance] = useState(true)
  const [transactionFilter, setTransactionFilter] = useState("all")

  const { 
    wallets, 
    transactions, 
    fundingSources, 
    distributionBatches, 
    analytics,
    userWalletSummary 
  } = phase6SampleData

  const currentWallet = wallets.find(w => w.id === selectedWallet) || wallets[0]
  const walletTransactions = transactions.filter(t => t.walletId === selectedWallet)
  const walletFundingSources = fundingSources.filter(fs => fs.userId === currentWallet.userId)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 2,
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
      case "COMPLETED": return "bg-green-100 text-green-800"
      case "PENDING": return "bg-yellow-100 text-yellow-800"
      case "UNDER_REVIEW": return "bg-orange-100 text-orange-800"
      case "FAILED": return "bg-red-100 text-red-800"
      case "CANCELLED": return "bg-gray-100 text-gray-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getWalletStatusColor = (status: string) => {
    switch (status) {
      case "ACTIVE": return "bg-green-100 text-green-800"
      case "FROZEN": return "bg-red-100 text-red-800"
      case "RESTRICTED": return "bg-orange-100 text-orange-800"
      case "SUSPENDED": return "bg-gray-100 text-gray-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case "TOPUP": return <ArrowUpRight className="h-4 w-4 text-green-500" />
      case "WITHDRAWAL": return <ArrowDownLeft className="h-4 w-4 text-red-500" />
      case "TRANSFER_IN": return <ArrowRightLeft className="h-4 w-4 text-blue-500" />
      case "TRANSFER_OUT": return <ArrowRightLeft className="h-4 w-4 text-blue-500" />
      case "DISTRIBUTION_INCOME": return <TrendingUp className="h-4 w-4 text-green-500" />
      case "FEE": return <Minus className="h-4 w-4 text-orange-500" />
      case "REVERSAL": return <RefreshCw className="h-4 w-4 text-red-500" />
      default: return <DollarSign className="h-4 w-4 text-gray-500" />
    }
  }

  const getBalanceUtilization = () => {
    const total = currentWallet.balances.total
    const used = total - currentWallet.balances.available
    return total > 0 ? (used / total) * 100 : 0
  }

  const getRoleBasedContent = () => {
    switch (userRole) {
      case 'luxivana_admin':
        return {
          title: 'Platform Wallet Management',
          description: 'Monitor and manage all platform wallets, transactions, and financial operations',
          buttonLabel: 'Admin Functions'
        }
      case 'developer':
        return {
          title: 'Developer Financial Hub',
          description: 'Track development profits, project earnings, and manage financial transactions',
          buttonLabel: 'Manage Earnings'
        }
      case 'property_manager':
        return {
          title: 'Property Management Wallet',
          description: 'Manage contract payments, track management fees, and handle property transactions',
          buttonLabel: 'Fee Management'
        }
      default: // investor
        return {
          title: 'Investment Wallet',
          description: 'Manage investment funds, view distributions, and track your property investments',
          buttonLabel: 'Investment Funds'
        }
    }
  }

  const roleContent = getRoleBasedContent()

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
            {userRole === 'luxivana_admin' && <Shield className="w-8 h-8 text-blue-600" />}
            {userRole === 'developer' && <Building2 className="w-8 h-8 text-purple-600" />}
            {userRole === 'property_manager' && <Settings className="w-8 h-8 text-green-600" />}
            {userRole === 'investor' && <Wallet className="w-8 h-8 text-blue-600" />}
            {roleContent.title}
          </h1>
          <p className="text-muted-foreground">
            {roleContent.description}
          </p>
        </div>
        <div className="flex gap-2">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Top Up
          </Button>
          <Button variant="outline">
            <ArrowDownLeft className="h-4 w-4 mr-2" />
            {userRole === 'developer' && 'Withdraw Profits'}
            {userRole === 'property_manager' && 'Withdraw Fees'}
            {userRole === 'luxivana_admin' && 'Manage Funds'}
            {userRole === 'investor' && 'Withdraw'}
          </Button>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Statement
          </Button>
        </div>
      </div>

      {/* Wallet Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Available Balance</p>
                <div className="flex items-center gap-2">
                  <p className="text-2xl font-bold">
                    {showBalance ? formatCurrency(currentWallet.balances.available) : '****'}
                  </p>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowBalance(!showBalance)}
                  >
                    {showBalance ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
              <Wallet className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Pending</p>
                <p className="text-2xl font-bold">
                  {showBalance ? formatCurrency(currentWallet.balances.pending) : '****'}
                </p>
              </div>
              <Clock className="h-8 w-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Withheld</p>
                <p className="text-2xl font-bold">
                  {showBalance ? formatCurrency(currentWallet.balances.withheld) : '****'}
                </p>
              </div>
              <Shield className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Balance</p>
                <p className="text-2xl font-bold">
                  {showBalance ? formatCurrency(currentWallet.balances.total) : '****'}
                </p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="transactions">Transactions</TabsTrigger>
          <TabsTrigger value="funding">Funding Sources</TabsTrigger>
          <TabsTrigger value="distributions">Distributions</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              {/* Recent Transactions */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                  <CardDescription>Your latest wallet transactions</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {walletTransactions.slice(0, 5).map((transaction) => (
                      <div key={transaction.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          {getTransactionIcon(transaction.type)}
                          <div>
                            <div className="font-medium">{transaction.description}</div>
                            <div className="text-sm text-muted-foreground">
                              {formatDate(transaction.created_at)}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className={`font-medium ${transaction.amount >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {transaction.amount >= 0 ? '+' : ''}{formatCurrency(transaction.amount)}
                          </div>
                          <Badge className={getStatusColor(transaction.status)}>
                            {transaction.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full mt-4">
                    View All Transactions
                  </Button>
                </CardContent>
              </Card>

              {/* Monthly Activity Chart */}
              <Card>
                <CardHeader>
                  <CardTitle>Monthly Activity</CardTitle>
                  <CardDescription>Your wallet activity breakdown</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div className="bg-green-50 p-4 rounded-lg">
                        <div className="text-2xl font-bold text-green-600">
                          {formatCurrency(userWalletSummary.monthly_activity.topups)}
                        </div>
                        <div className="text-sm text-muted-foreground">Top-ups</div>
                      </div>
                      <div className="bg-red-50 p-4 rounded-lg">
                        <div className="text-2xl font-bold text-red-600">
                          {formatCurrency(userWalletSummary.monthly_activity.withdrawals)}
                        </div>
                        <div className="text-sm text-muted-foreground">Withdrawals</div>
                      </div>
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <div className="text-2xl font-bold text-blue-600">
                          {formatCurrency(userWalletSummary.monthly_activity.distributions)}
                        </div>
                        <div className="text-sm text-muted-foreground">Distributions</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              {/* Wallet Status */}
              <Card>
                <CardHeader>
                  <CardTitle>Wallet Status</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span>Status</span>
                    <Badge className={getWalletStatusColor(currentWallet.status)}>
                      {currentWallet.status}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Risk Tier</span>
                    <Badge variant="outline">{currentWallet.risk_tier}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Balance Utilization</span>
                    <span>{getBalanceUtilization().toFixed(1)}%</span>
                  </div>
                  <Progress value={getBalanceUtilization()} className="h-2" />
                </CardContent>
              </Card>

              {/* Limits */}
              <Card>
                <CardHeader>
                  <CardTitle>Transaction Limits</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span>Daily Top-up</span>
                    <span>{formatCurrency(currentWallet.limits.daily_topup)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Daily Withdrawal</span>
                    <span>{formatCurrency(currentWallet.limits.daily_withdrawal)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Per Transaction</span>
                    <span>{formatCurrency(currentWallet.limits.per_transaction)}</span>
                  </div>
                  <Button variant="outline" size="sm" className="w-full mt-3">
                    <Settings className="h-4 w-4 mr-2" />
                    Manage Limits
                  </Button>
                </CardContent>
              </Card>

              {/* Virtual Account */}
              {currentWallet.virtual_account && (
                <Card>
                  <CardHeader>
                    <CardTitle>Deposit Details</CardTitle>
                    <CardDescription>Bank transfer information</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <div className="text-sm text-muted-foreground">Bank</div>
                      <div className="font-medium">{currentWallet.virtual_account.bank_name}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Account Number</div>
                      <div className="font-mono">{currentWallet.virtual_account.account_number}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Reference</div>
                      <div className="font-mono">{currentWallet.virtual_account.reference}</div>
                    </div>
                    <Button variant="outline" size="sm" className="w-full">
                      Copy Details
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </TabsContent>

        {/* Transactions Tab */}
        <TabsContent value="transactions">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Transaction History</CardTitle>
                  <CardDescription>Complete transaction ledger with running balance</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Filter className="h-4 w-4 mr-2" />
                    Filter
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Filter Buttons */}
                <div className="flex gap-2">
                  <Button
                    variant={transactionFilter === "all" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setTransactionFilter("all")}
                  >
                    All
                  </Button>
                  <Button
                    variant={transactionFilter === "TOPUP" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setTransactionFilter("TOPUP")}
                  >
                    Top-ups
                  </Button>
                  <Button
                    variant={transactionFilter === "WITHDRAWAL" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setTransactionFilter("WITHDRAWAL")}
                  >
                    Withdrawals
                  </Button>
                  <Button
                    variant={transactionFilter === "DISTRIBUTION_INCOME" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setTransactionFilter("DISTRIBUTION_INCOME")}
                  >
                    Distributions
                  </Button>
                </div>

                {/* Transaction List */}
                <div className="border rounded-lg">
                  <div className="grid grid-cols-6 gap-4 p-4 border-b bg-gray-50 font-medium text-sm">
                    <div>Date</div>
                    <div>Description</div>
                    <div>Type</div>
                    <div className="text-right">Amount</div>
                    <div className="text-right">Balance</div>
                    <div>Status</div>
                  </div>
                  
                  {walletTransactions
                    .filter(t => transactionFilter === "all" || t.type === transactionFilter)
                    .map((transaction) => (
                      <div key={transaction.id} className="grid grid-cols-6 gap-4 p-4 border-b hover:bg-gray-50">
                        <div className="text-sm">
                          {formatDate(transaction.created_at)}
                        </div>
                        <div className="font-medium">
                          {transaction.description}
                          {transaction.memo && (
                            <div className="text-sm text-muted-foreground">{transaction.memo}</div>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          {getTransactionIcon(transaction.type)}
                          <span className="text-sm">{transaction.type.replace('_', ' ')}</span>
                        </div>
                        <div className={`text-right font-medium ${transaction.amount >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {transaction.amount >= 0 ? '+' : ''}{formatCurrency(transaction.amount)}
                        </div>
                        <div className="text-right font-mono">
                          {formatCurrency(transaction.running_balance)}
                        </div>
                        <div>
                          <Badge className={getStatusColor(transaction.status)}>
                            {transaction.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Funding Sources Tab */}
        <TabsContent value="funding">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>Funding Sources</CardTitle>
                    <CardDescription>Manage your payment methods</CardDescription>
                  </div>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Method
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {walletFundingSources.map((source) => (
                    <div key={source.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-3">
                        {source.type === 'CARD' && <CreditCard className="h-5 w-5 text-blue-500" />}
                        {source.type === 'BANK' && <Building2 className="h-5 w-5 text-green-500" />}
                        {source.type === 'CHAIN' && <RefreshCw className="h-5 w-5 text-purple-500" />}
                        <div>
                          <div className="font-medium">
                            {source.type === 'CARD' && `**** **** **** ${source.card_details?.last4}`}
                            {source.type === 'BANK' && `${source.bank_details?.bank_name} ****${source.bank_details?.last4}`}
                            {source.type === 'CHAIN' && `${source.chain_details?.asset} Wallet`}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {source.type === 'CARD' && `Expires ${source.card_details?.exp_month}/${source.card_details?.exp_year}`}
                            {source.type === 'BANK' && source.bank_details?.account_type}
                            {source.type === 'CHAIN' && source.chain_details?.network}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={source.status === 'VERIFIED' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}>
                          {source.status}
                        </Badge>
                        <Button variant="outline" size="sm">
                          Manage
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Distributions Tab */}
        <TabsContent value="distributions">
          <Card>
            <CardHeader>
              <CardTitle>Distribution History</CardTitle>
              <CardDescription>Income distributions from your investments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {distributionBatches.map((batch) => (
                  <div key={batch.id} className="p-4 border rounded-lg">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-medium">{batch.project_name}</h4>
                        <p className="text-sm text-muted-foreground">{batch.period}</p>
                      </div>
                      <Badge className={batch.status === 'EXECUTED' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}>
                        {batch.status}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <div className="text-muted-foreground">Total Amount</div>
                        <div className="font-medium">{formatCurrency(batch.total_amount)}</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Recipients</div>
                        <div className="font-medium">{batch.items.length} investors</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Date</div>
                        <div className="font-medium">
                          {batch.executed_at ? formatDate(batch.executed_at) : 'Pending'}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent value="settings">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Wallet Settings</CardTitle>
                <CardDescription>Configure your wallet preferences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-medium">Auto-sweep to bank</div>
                    <div className="text-sm text-muted-foreground">Automatically withdraw distributions</div>
                  </div>
                  <Badge variant={currentWallet.features.auto_sweep_enabled ? "default" : "outline"}>
                    {currentWallet.features.auto_sweep_enabled ? "Enabled" : "Disabled"}
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-medium">Instant payouts</div>
                    <div className="text-sm text-muted-foreground">Enable fast withdrawals</div>
                  </div>
                  <Badge variant={currentWallet.features.allow_instant_payout ? "default" : "outline"}>
                    {currentWallet.features.allow_instant_payout ? "Enabled" : "Disabled"}
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-medium">On-chain deposits</div>
                    <div className="text-sm text-muted-foreground">Accept cryptocurrency</div>
                  </div>
                  <Badge variant={currentWallet.features.allow_onchain ? "default" : "outline"}>
                    {currentWallet.features.allow_onchain ? "Enabled" : "Disabled"}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Security & Compliance</CardTitle>
                <CardDescription>Your verification status</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <div>
                    <div className="font-medium">Email Verified</div>
                    <div className="text-sm text-muted-foreground">Your email is confirmed</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <div>
                    <div className="font-medium">KYC Verified</div>
                    <div className="text-sm text-muted-foreground">Identity verification complete</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <div>
                    <div className="font-medium">Sanctions Clear</div>
                    <div className="text-sm text-muted-foreground">Background check passed</div>
                  </div>
                </div>
                <div className="pt-3 border-t">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Risk Tier</span>
                    <Badge variant="outline">{currentWallet.risk_tier}</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}