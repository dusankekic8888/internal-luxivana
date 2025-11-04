"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { 
  Wallet, 
  DollarSign, 
  TrendingUp, 
  ArrowUpRight,
  ArrowDownLeft,
  Clock,
  CheckCircle,
  Building2,
  Banknote,
  RefreshCw
} from "lucide-react"

interface WalletTransaction {
  id: string
  type: "deposit" | "withdrawal" | "investment" | "return" | "reinvestment"
  amount: number
  description: string
  projectName?: string
  status: "completed" | "pending" | "processing"
  date: string
  fee?: number
}

interface WalletBalance {
  total: number
  available: number
  pending: number
  invested: number
}

interface WalletManagementProps {
  userId: string
  balance: WalletBalance
  transactions: WalletTransaction[]
  onDeposit: (amount: number) => void
  onWithdraw: (amount: number, method: string) => void
  onReinvest: (amount: number, investmentId: string) => void
}

export function WalletManagement({ 
  userId, 
  balance, 
  transactions,
  onDeposit,
  onWithdraw,
  onReinvest
}: WalletManagementProps) {
  const [selectedTab, setSelectedTab] = useState("overview")
  const [isRefreshing, setIsRefreshing] = useState(false)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-AU", {
      style: "currency",
      currency: "AUD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-AU", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    })
  }

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case "deposit":
      case "return":
        return <ArrowDownLeft className="w-4 h-4 text-green-600" />
      case "withdrawal":
      case "investment":
        return <ArrowUpRight className="w-4 h-4 text-red-600" />
      case "reinvestment":
        return <RefreshCw className="w-4 h-4 text-blue-600" />
      default:
        return <DollarSign className="w-4 h-4 text-gray-600" />
    }
  }

  const getTransactionColor = (type: string) => {
    switch (type) {
      case "deposit":
      case "return":
        return "text-green-600"
      case "withdrawal":
      case "investment":
        return "text-red-600"
      case "reinvestment":
        return "text-blue-600"
      default:
        return "text-gray-600"
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-100 text-green-800">Completed</Badge>
      case "pending":
        return <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>
      case "processing":
        return <Badge className="bg-blue-100 text-blue-800">Processing</Badge>
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  const handleRefresh = async () => {
    setIsRefreshing(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsRefreshing(false)
  }

  const recentTransactions = transactions.slice(0, 5)
  const pendingTransactions = transactions.filter(t => t.status === "pending" || t.status === "processing")

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Wallet Overview */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Wallet className="w-6 h-6" />
                Your Luxivana Wallet
              </CardTitle>
              <CardDescription>Manage your investment funds and returns</CardDescription>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleRefresh}
              disabled={isRefreshing}
            >
              <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`} />
              Refresh
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">{formatCurrency(balance.total)}</div>
              <div className="text-sm text-gray-600">Total Balance</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">{formatCurrency(balance.available)}</div>
              <div className="text-sm text-gray-600">Available</div>
            </div>
            <div className="text-center p-4 bg-yellow-50 rounded-lg">
              <div className="text-2xl font-bold text-yellow-600">{formatCurrency(balance.pending)}</div>
              <div className="text-sm text-gray-600">Pending</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">{formatCurrency(balance.invested)}</div>
              <div className="text-sm text-gray-600">Invested</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Pending Transactions Alert */}
      {pendingTransactions.length > 0 && (
        <Alert>
          <Clock className="h-4 w-4" />
          <AlertTitle>Pending Transactions</AlertTitle>
          <AlertDescription>
            You have {pendingTransactions.length} transaction(s) being processed. 
            Funds will be available once processing is complete.
          </AlertDescription>
        </Alert>
      )}

      {/* Main Content Tabs */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="transactions">Transactions</TabsTrigger>
          <TabsTrigger value="investments">Investments</TabsTrigger>
          <TabsTrigger value="actions">Actions</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentTransactions.map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      {getTransactionIcon(transaction.type)}
                      <div>
                        <p className="font-medium">{transaction.description}</p>
                        <p className="text-sm text-gray-600">{formatDate(transaction.date)}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`font-medium ${getTransactionColor(transaction.type)}`}>
                        {transaction.type === "deposit" || transaction.type === "return" ? "+" : "-"}
                        {formatCurrency(transaction.amount)}
                      </p>
                      {getStatusBadge(transaction.status)}
                    </div>
                  </div>
                ))}
              </div>
              {transactions.length > 5 && (
                <Button 
                  variant="outline" 
                  className="w-full mt-4"
                  onClick={() => setSelectedTab("transactions")}
                >
                  View All Transactions
                </Button>
              )}
            </CardContent>
          </Card>

          {/* Investment Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Investment Portfolio Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span>Total Invested</span>
                  <span className="font-bold text-purple-600">{formatCurrency(balance.invested)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Active Investments</span>
                  <span className="font-medium">
                    {transactions.filter(t => t.type === "investment" && t.status === "completed").length}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Total Returns Received</span>
                  <span className="font-medium text-green-600">
                    {formatCurrency(
                      transactions
                        .filter(t => t.type === "return" && t.status === "completed")
                        .reduce((sum, t) => sum + t.amount, 0)
                    )}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="transactions" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Transaction History</CardTitle>
              <CardDescription>All your wallet transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {transactions.map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      {getTransactionIcon(transaction.type)}
                      <div>
                        <p className="font-medium">{transaction.description}</p>
                        {transaction.projectName && (
                          <p className="text-sm text-gray-600">Project: {transaction.projectName}</p>
                        )}
                        <div className="flex items-center gap-2 mt-1">
                          <p className="text-sm text-gray-500">{formatDate(transaction.date)}</p>
                          {getStatusBadge(transaction.status)}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`font-medium ${getTransactionColor(transaction.type)}`}>
                        {transaction.type === "deposit" || transaction.type === "return" ? "+" : "-"}
                        {formatCurrency(transaction.amount)}
                      </p>
                      {transaction.fee && (
                        <p className="text-sm text-gray-500">Fee: {formatCurrency(transaction.fee)}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="investments" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Investment Tracking</CardTitle>
              <CardDescription>Track your active and completed investments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {transactions
                  .filter(t => t.type === "investment" || t.type === "return")
                  .reduce((projects: any[], transaction) => {
                    const projectName = transaction.projectName || "Unknown Project"
                    const existing = projects.find(p => p.name === projectName)
                    
                    if (existing) {
                      if (transaction.type === "investment") {
                        existing.invested += transaction.amount
                      } else if (transaction.type === "return") {
                        existing.returned += transaction.amount
                      }
                    } else {
                      projects.push({
                        name: projectName,
                        invested: transaction.type === "investment" ? transaction.amount : 0,
                        returned: transaction.type === "return" ? transaction.amount : 0,
                        status: transaction.status
                      })
                    }
                    
                    return projects
                  }, [])
                  .map((project, index) => (
                    <div key={index} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold">{project.name}</h3>
                        <Building2 className="w-4 h-4 text-gray-600" />
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <p className="text-gray-600">Invested</p>
                          <p className="font-medium text-purple-600">{formatCurrency(project.invested)}</p>
                        </div>
                        <div>
                          <p className="text-gray-600">Returned</p>
                          <p className="font-medium text-green-600">{formatCurrency(project.returned)}</p>
                        </div>
                        <div>
                          <p className="text-gray-600">Net Gain</p>
                          <p className={`font-medium ${project.returned > project.invested ? "text-green-600" : "text-gray-600"}`}>
                            {formatCurrency(project.returned - project.invested)}
                          </p>
                        </div>
                      </div>
                      {project.returned > 0 && (
                        <div className="mt-2">
                          <p className="text-sm text-gray-600">
                            ROI: {((project.returned / project.invested - 1) * 100).toFixed(1)}%
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="actions" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ArrowDownLeft className="w-5 h-5 text-green-600" />
                  Add Funds
                </CardTitle>
                <CardDescription>Deposit money to your wallet</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button 
                  onClick={() => onDeposit(1000)}
                  className="w-full bg-green-600 hover:bg-green-700"
                >
                  <Banknote className="w-4 h-4 mr-2" />
                  Deposit Funds
                </Button>
                <p className="text-xs text-gray-500">
                  Minimum deposit: $500. Funds available instantly via bank transfer.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ArrowUpRight className="w-5 h-5 text-red-600" />
                  Withdraw Funds
                </CardTitle>
                <CardDescription>Transfer money to your bank account</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button 
                  onClick={() => onWithdraw(balance.available, "bank")}
                  disabled={balance.available <= 0}
                  variant="outline"
                  className="w-full"
                >
                  <Banknote className="w-4 h-4 mr-2" />
                  Withdraw Available
                </Button>
                <p className="text-xs text-gray-500">
                  Available: {formatCurrency(balance.available)}. 1-2 business days processing.
                </p>
              </CardContent>
            </Card>

            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                  Quick Reinvest
                </CardTitle>
                <CardDescription>Invest your available balance in new opportunities</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <p className="font-medium">Available to Invest: {formatCurrency(balance.available)}</p>
                  <p className="text-sm text-gray-600 mt-1">
                    Reinvesting helps compound your returns and grow your portfolio faster.
                  </p>
                </div>
                <Button 
                  onClick={() => window.location.href = "/marketplace"}
                  disabled={balance.available <= 0}
                  className="w-full bg-blue-600 hover:bg-blue-700"
                >
                  <Building2 className="w-4 h-4 mr-2" />
                  Browse Investment Opportunities
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}