"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { 
  Wallet,
  ArrowUpRight,
  ArrowDownLeft,
  CreditCard,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Download,
  Eye,
  Banknote
} from "lucide-react"
import { UserWallet, WalletTransaction, CashOutRequest, BankDetails } from "@/lib/admin-types"
import { format } from "date-fns"

interface UserWalletComponentProps {
  wallet: UserWallet
  cashOutRequests: CashOutRequest[]
  onCashOut: (request: Partial<CashOutRequest>) => void
  onDeposit: (amount: number, method: string) => void
  onTransfer: (toUserId: string, amount: number, description: string) => void
}

export function UserWalletComponent({ 
  wallet, 
  cashOutRequests, 
  onCashOut, 
  onDeposit, 
  onTransfer 
}: UserWalletComponentProps) {
  const [isCashOutDialogOpen, setIsCashOutDialogOpen] = useState(false)
  const [isDepositDialogOpen, setIsDepositDialogOpen] = useState(false)
  const [cashOutType, setCashOutType] = useState<"bank_transfer" | "reinvestment">("bank_transfer")
  const [cashOutAmount, setCashOutAmount] = useState("")
  const [bankDetails, setBankDetails] = useState<Partial<BankDetails>>({
    accountName: "",
    accountNumber: "",
    bsb: "",
    bankName: ""
  })
  const [depositAmount, setDepositAmount] = useState("")
  const [depositMethod, setDepositMethod] = useState("bank_transfer")

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case "deposit": return <ArrowDownLeft className="h-4 w-4 text-green-600" />
      case "withdrawal": return <ArrowUpRight className="h-4 w-4 text-red-600" />
      case "investment": return <TrendingUp className="h-4 w-4 text-blue-600" />
      case "distribution": return <DollarSign className="h-4 w-4 text-purple-600" />
      case "fee": return <CreditCard className="h-4 w-4 text-orange-600" />
      case "cashout": return <Banknote className="h-4 w-4 text-green-600" />
      default: return <DollarSign className="h-4 w-4 text-gray-600" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-green-100 text-green-800"
      case "pending": return "bg-yellow-100 text-yellow-800"
      case "processing": return "bg-blue-100 text-blue-800"
      case "failed": return "bg-red-100 text-red-800"
      case "cancelled": return "bg-gray-100 text-gray-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed": return <CheckCircle className="h-4 w-4 text-green-600" />
      case "pending": return <Clock className="h-4 w-4 text-yellow-600" />
      case "processing": return <Clock className="h-4 w-4 text-blue-600" />
      case "failed": return <XCircle className="h-4 w-4 text-red-600" />
      case "cancelled": return <XCircle className="h-4 w-4 text-gray-600" />
      default: return <Clock className="h-4 w-4 text-gray-600" />
    }
  }

  const handleCashOut = () => {
    const amount = parseFloat(cashOutAmount)
    if (amount <= 0 || amount > wallet.availableBalance) return

    const platformFee = amount * 0.02 // 2% platform fee
    const bankingFee = cashOutType === "bank_transfer" ? 5 : 0 // $5 banking fee
    const totalFees = platformFee + bankingFee

    onCashOut({
      amount,
      currency: "AUD",
      type: cashOutType,
      bankDetails: cashOutType === "bank_transfer" ? bankDetails as BankDetails : undefined,
      fees: {
        platformFee,
        bankingFee,
        totalFees
      }
    })

    setIsCashOutDialogOpen(false)
    setCashOutAmount("")
    setBankDetails({
      accountName: "",
      accountNumber: "",
      bsb: "",
      bankName: ""
    })
  }

  const handleDeposit = () => {
    const amount = parseFloat(depositAmount)
    if (amount <= 0) return

    onDeposit(amount, depositMethod)
    setIsDepositDialogOpen(false)
    setDepositAmount("")
  }

  // Calculate recent transaction summary
  const recentTransactions = wallet.transactions
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 10)

  const totalInflow = wallet.transactions
    .filter(t => ["deposit", "distribution", "investment"].includes(t.type) && t.status === "completed")
    .reduce((sum, t) => sum + t.amount, 0)

  const totalOutflow = wallet.transactions
    .filter(t => ["withdrawal", "fee", "cashout"].includes(t.type) && t.status === "completed")
    .reduce((sum, t) => sum + t.amount, 0)

  const pendingCashOuts = cashOutRequests.filter(r => ["pending", "approved", "processing"].includes(r.status))

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Wallet className="h-5 w-5" />
            Wallet & Account Balance
          </h3>
          <p className="text-sm text-muted-foreground">
            Manage your funds, view transaction history, and process withdrawals
          </p>
        </div>
        <div className="flex gap-2">
          <Dialog open={isDepositDialogOpen} onOpenChange={setIsDepositDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <ArrowDownLeft className="h-4 w-4 mr-1" />
                Deposit Funds
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Deposit Funds</DialogTitle>
                <DialogDescription>
                  Add funds to your Luxivana wallet
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="deposit-amount">Amount (AUD)</Label>
                  <Input
                    id="deposit-amount"
                    type="number"
                    value={depositAmount}
                    onChange={(e) => setDepositAmount(e.target.value)}
                    placeholder="0.00"
                    min="1"
                    step="0.01"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="deposit-method">Deposit Method</Label>
                  <Select value={depositMethod} onValueChange={setDepositMethod}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="bank_transfer">Bank Transfer</SelectItem>
                      <SelectItem value="bpay">BPAY</SelectItem>
                      <SelectItem value="card">Credit/Debit Card</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsDepositDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleDeposit} disabled={!depositAmount || parseFloat(depositAmount) <= 0}>
                  Deposit ${depositAmount || "0.00"}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Dialog open={isCashOutDialogOpen} onOpenChange={setIsCashOutDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <ArrowUpRight className="h-4 w-4 mr-1" />
                Cash Out
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Cash Out Funds</DialogTitle>
                <DialogDescription>
                  Withdraw your available balance or reinvest in another project
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="cashout-type">Cash Out Type</Label>
                    <Select value={cashOutType} onValueChange={(value: any) => setCashOutType(value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="bank_transfer">Bank Transfer</SelectItem>
                        <SelectItem value="reinvestment">Reinvest in New Project</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cashout-amount">Amount (AUD)</Label>
                    <Input
                      id="cashout-amount"
                      type="number"
                      value={cashOutAmount}
                      onChange={(e) => setCashOutAmount(e.target.value)}
                      placeholder="0.00"
                      min="1"
                      max={wallet.availableBalance}
                      step="0.01"
                    />
                    <p className="text-xs text-muted-foreground">
                      Available: ${wallet.availableBalance.toLocaleString()}
                    </p>
                  </div>
                </div>

                {cashOutType === "bank_transfer" && (
                  <div className="space-y-4 p-4 border rounded">
                    <h4 className="font-semibold">Bank Account Details</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="account-name">Account Name</Label>
                        <Input
                          id="account-name"
                          value={bankDetails.accountName}
                          onChange={(e) => setBankDetails(prev => ({ ...prev, accountName: e.target.value }))}
                          placeholder="Full name on account"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="bank-name">Bank Name</Label>
                        <Input
                          id="bank-name"
                          value={bankDetails.bankName}
                          onChange={(e) => setBankDetails(prev => ({ ...prev, bankName: e.target.value }))}
                          placeholder="e.g., Commonwealth Bank"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="bsb">BSB</Label>
                        <Input
                          id="bsb"
                          value={bankDetails.bsb}
                          onChange={(e) => setBankDetails(prev => ({ ...prev, bsb: e.target.value }))}
                          placeholder="123-456"
                          maxLength={7}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="account-number">Account Number</Label>
                        <Input
                          id="account-number"
                          value={bankDetails.accountNumber}
                          onChange={(e) => setBankDetails(prev => ({ ...prev, accountNumber: e.target.value }))}
                          placeholder="123456789"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {cashOutAmount && parseFloat(cashOutAmount) > 0 && (
                  <div className="p-4 bg-muted/50 rounded">
                    <h4 className="font-semibold mb-2">Fee Breakdown</h4>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span>Amount to withdraw:</span>
                        <span>${parseFloat(cashOutAmount).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Platform fee (2%):</span>
                        <span>-${(parseFloat(cashOutAmount) * 0.02).toLocaleString()}</span>
                      </div>
                      {cashOutType === "bank_transfer" && (
                        <div className="flex justify-between">
                          <span>Banking fee:</span>
                          <span>-$5.00</span>
                        </div>
                      )}
                      <hr className="my-2" />
                      <div className="flex justify-between font-semibold">
                        <span>Net amount:</span>
                        <span>${(parseFloat(cashOutAmount) - (parseFloat(cashOutAmount) * 0.02) - (cashOutType === "bank_transfer" ? 5 : 0)).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsCashOutDialogOpen(false)}>
                  Cancel
                </Button>
                <Button 
                  onClick={handleCashOut} 
                  disabled={
                    !cashOutAmount || 
                    parseFloat(cashOutAmount) <= 0 || 
                    parseFloat(cashOutAmount) > wallet.availableBalance ||
                    (cashOutType === "bank_transfer" && (!bankDetails.accountName || !bankDetails.accountNumber || !bankDetails.bsb || !bankDetails.bankName))
                  }
                >
                  Process Cash Out
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Wallet Balance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Balance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              ${wallet.balance.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">AUD</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Available Balance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              ${wallet.availableBalance.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">Ready to withdraw</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Locked Balance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">
              ${wallet.lockedBalance.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">In active investments</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Pending Cash Outs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">
              {pendingCashOuts.length}
            </div>
            <p className="text-xs text-muted-foreground">
              ${pendingCashOuts.reduce((sum, r) => sum + r.amount, 0).toLocaleString()} total
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="transactions" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="transactions">Transaction History</TabsTrigger>
          <TabsTrigger value="cashouts">Cash Out Requests ({pendingCashOuts.length})</TabsTrigger>
          <TabsTrigger value="summary">Account Summary</TabsTrigger>
        </TabsList>

        <TabsContent value="transactions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Transactions</CardTitle>
              <CardDescription>
                Your latest wallet activity and fund movements
              </CardDescription>
            </CardHeader>
            <CardContent>
              {recentTransactions.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  No transactions yet
                </div>
              ) : (
                <div className="space-y-4">
                  {recentTransactions.map((transaction) => (
                    <div key={transaction.id} className="flex items-center justify-between p-4 border rounded">
                      <div className="flex items-center gap-3">
                        {getTransactionIcon(transaction.type)}
                        <div>
                          <div className="font-medium">{transaction.description}</div>
                          <div className="text-sm text-muted-foreground">
                            {format(transaction.createdAt, "MMM dd, yyyy 'at' h:mm a")}
                            {transaction.projectId && ` • Project: ${transaction.projectId}`}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className={`font-semibold ${
                          ["deposit", "distribution"].includes(transaction.type) ? "text-green-600" : "text-red-600"
                        }`}>
                          {["deposit", "distribution"].includes(transaction.type) ? "+" : "-"}
                          ${transaction.amount.toLocaleString()}
                        </div>
                        <div className="flex items-center gap-1">
                          {getStatusIcon(transaction.status)}
                          <Badge className={getStatusColor(transaction.status)}>
                            {transaction.status}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="cashouts" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Cash Out Requests</CardTitle>
              <CardDescription>
                Track your withdrawal and cash out requests
              </CardDescription>
            </CardHeader>
            <CardContent>
              {cashOutRequests.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  No cash out requests
                </div>
              ) : (
                <div className="space-y-4">
                  {cashOutRequests.map((request) => (
                    <div key={request.id} className="p-4 border rounded">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <div className="font-medium">
                            {request.type === "bank_transfer" ? "Bank Transfer" : "Reinvestment"}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Requested: {format(request.requestedAt, "MMM dd, yyyy")}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold text-lg">
                            ${request.amount.toLocaleString()}
                          </div>
                          <Badge className={getStatusColor(request.status)}>
                            {request.status.replace("_", " ")}
                          </Badge>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Platform Fee:</span>
                          <div className="font-medium">${request.fees.platformFee.toLocaleString()}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Banking Fee:</span>
                          <div className="font-medium">${request.fees.bankingFee.toLocaleString()}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Net Amount:</span>
                          <div className="font-medium text-green-600">
                            ${(request.amount - request.fees.totalFees).toLocaleString()}
                          </div>
                        </div>
                      </div>

                      {request.bankDetails && (
                        <div className="mt-3 p-3 bg-muted/50 rounded text-sm">
                          <div className="font-medium mb-1">Bank Details:</div>
                          <div>{request.bankDetails.accountName}</div>
                          <div>{request.bankDetails.bankName} • {request.bankDetails.bsb} • {request.bankDetails.accountNumber}</div>
                        </div>
                      )}

                      {request.estimatedCompletionDate && (
                        <div className="mt-2 text-sm text-muted-foreground">
                          Estimated completion: {format(request.estimatedCompletionDate, "MMM dd, yyyy")}
                        </div>
                      )}

                      {request.rejectionReason && (
                        <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded text-sm text-red-800">
                          <strong>Rejection Reason:</strong> {request.rejectionReason}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="summary" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Account Activity Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>Total Inflow:</span>
                  <span className="font-semibold text-green-600">+${totalInflow.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Total Outflow:</span>
                  <span className="font-semibold text-red-600">-${totalOutflow.toLocaleString()}</span>
                </div>
                <hr />
                <div className="flex justify-between">
                  <span className="font-semibold">Net Position:</span>
                  <span className={`font-bold ${totalInflow - totalOutflow >= 0 ? "text-green-600" : "text-red-600"}`}>
                    ${(totalInflow - totalOutflow).toLocaleString()}
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Transaction Breakdown</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {["deposit", "withdrawal", "investment", "distribution", "fee"].map(type => {
                  const typeTransactions = wallet.transactions.filter(t => t.type === type && t.status === "completed")
                  const typeTotal = typeTransactions.reduce((sum, t) => sum + t.amount, 0)
                  
                  return (
                    <div key={type} className="flex justify-between">
                      <span className="capitalize">{type.replace("_", " ")}s:</span>
                      <span className="font-medium">
                        {typeTransactions.length} (${typeTotal.toLocaleString()})
                      </span>
                    </div>
                  )
                })}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}