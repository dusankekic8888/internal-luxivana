"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import { 
  Building2, 
  DollarSign, 
  Users, 
  Shield, 
  Clock,
  CheckCircle,
  AlertTriangle,
  Lock,
  Bell,
  FileText,
  Calendar,
  ArrowRight,
  Eye,
  Download
} from "lucide-react"

interface AdminDepositNotificationProps {
  projectId: string
  projectName: string
  depositAmount: number
  depositedAt: string
  transactionId: string
  investorCount: number
  totalProfit: number
  onActivateTitleHold: () => void
  onViewProject: () => void
}

export function AdminDepositNotification({
  projectId,
  projectName,
  depositAmount,
  depositedAt,
  transactionId,
  investorCount,
  totalProfit,
  onActivateTitleHold,
  onViewProject
}: AdminDepositNotificationProps) {
  const [isProcessing, setIsProcessing] = useState(false)
  const [showDetails, setShowDetails] = useState(false)

  const handleActivateTitleHold = async () => {
    setIsProcessing(true)
    // Simulate processing
    await new Promise(resolve => setTimeout(resolve, 2000))
    onActivateTitleHold()
    setIsProcessing(false)
  }

  const formatCurrency = (amount: number) => `$${amount.toLocaleString()}`

  return (
    <>
      {/* Notification Card */}
      <Card className="border-l-4 border-l-orange-500 bg-orange-50">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                <Bell className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <CardTitle className="text-lg">Developer Deposit Confirmed</CardTitle>
                <CardDescription className="flex items-center gap-2">
                  <Building2 className="w-4 h-4" />
                  {projectName}
                </CardDescription>
              </div>
            </div>
            <Badge className="bg-orange-100 text-orange-800">ACTION REQUIRED</Badge>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-4">
          {/* Key Details */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Deposit Amount</p>
              <p className="text-xl font-bold text-green-600">{formatCurrency(depositAmount)}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Time Deposited</p>
              <p className="font-medium">{depositedAt}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Transaction ID</p>
              <p className="text-sm font-mono bg-white px-2 py-1 rounded border">{transactionId}</p>
            </div>
          </div>

          <Separator />

          {/* Impact Summary */}
          <div className="bg-white p-4 rounded-lg border">
            <h4 className="font-medium mb-3 flex items-center gap-2">
              <Users className="w-4 h-4 text-blue-600" />
              Distribution Impact
            </h4>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Investors Affected</p>
                <p className="text-lg font-bold">{investorCount} investors</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Profit to Distribute</p>
                <p className="text-lg font-bold text-green-600">{formatCurrency(totalProfit)}</p>
              </div>
            </div>
          </div>

          {/* Urgency Indicator */}
          <div className="bg-red-50 border border-red-200 rounded-lg p-3">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-red-600" />
              <span className="font-medium text-red-800">Title Hold Required Within 2 Hours</span>
            </div>
            <p className="text-sm text-red-700 mt-1">
              Legal protection must be activated before investor distributions can begin.
            </p>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <Button 
              onClick={handleActivateTitleHold}
              disabled={isProcessing}
              className="bg-orange-600 hover:bg-orange-700 flex-1"
            >
              {isProcessing ? (
                <>
                  <Clock className="w-4 h-4 mr-2 animate-spin" />
                  Activating Title Hold...
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4 mr-2" />
                  Activate Title Hold
                </>
              )}
            </Button>
            <Button variant="outline" onClick={() => setShowDetails(true)}>
              <Eye className="w-4 h-4 mr-2" />
              View Details
            </Button>
            <Button variant="outline" onClick={onViewProject}>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Detailed View Dialog */}
      <Dialog open={showDetails} onOpenChange={setShowDetails}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Deposit Confirmation Details - {projectName}
            </DialogTitle>
            <DialogDescription>
              Complete information about the developer deposit and required admin actions
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            {/* Transaction Details */}
            <div>
              <h4 className="font-medium mb-3">Transaction Information</h4>
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-muted-foreground">Amount Deposited</p>
                      <p className="text-2xl font-bold text-green-600">{formatCurrency(depositAmount)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Method</p>
                      <p className="font-medium">Bank Transfer</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Status</p>
                      <Badge className="bg-green-100 text-green-800">Verified & Confirmed</Badge>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-muted-foreground">Transaction ID</p>
                      <div className="flex items-center gap-2">
                        <p className="font-mono text-sm bg-white px-3 py-2 rounded border">{transactionId}</p>
                        <Button size="sm" variant="outline">
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Timestamp</p>
                      <p className="font-medium">{depositedAt}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Processing Time</p>
                      <p className="font-medium">2 hours 23 minutes ago</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Required Actions Timeline */}
            <div>
              <h4 className="font-medium mb-3">Admin Action Timeline</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-orange-50 border border-orange-200 rounded-lg">
                  <div className="w-8 h-8 bg-orange-600 text-white rounded-full flex items-center justify-center text-sm font-bold">!</div>
                  <div className="flex-1">
                    <p className="font-medium text-orange-800">URGENT: Activate Title Hold</p>
                    <p className="text-sm text-orange-700">Must be completed within 2 hours to maintain legal protections</p>
                  </div>
                  <Button size="sm" className="bg-orange-600 hover:bg-orange-700">
                    <Lock className="w-4 h-4 mr-2" />
                    Activate Now
                  </Button>
                </div>

                <div className="flex items-center gap-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">2</div>
                  <div className="flex-1">
                    <p className="font-medium text-blue-800">Begin Investor Distributions</p>
                    <p className="text-sm text-blue-700">Process {investorCount} individual investor payments based on shareholding</p>
                  </div>
                  <Badge variant="outline">After Title Hold</Badge>
                </div>

                <div className="flex items-center gap-3 p-3 bg-gray-50 border border-gray-200 rounded-lg">
                  <div className="w-8 h-8 bg-gray-400 text-white rounded-full flex items-center justify-center text-sm font-bold">3</div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-800">Release Title Hold</p>
                    <p className="text-sm text-gray-700">After all distributions are verified and complete</p>
                  </div>
                  <Badge variant="outline">Final Step</Badge>
                </div>
              </div>
            </div>

            {/* Stakeholder Notifications */}
            <div>
              <h4 className="font-medium mb-3">Notifications Already Sent</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span>Developer confirmation email sent</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span>Admin team notified (this notification)</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span>All {investorCount} investors notified</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span>Property manager notified</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDetails(false)}>
              Close Details
            </Button>
            <Button onClick={onViewProject}>
              <ArrowRight className="w-4 h-4 mr-2" />
              Go to Project
            </Button>
            <Button 
              onClick={handleActivateTitleHold}
              disabled={isProcessing}
              className="bg-orange-600 hover:bg-orange-700"
            >
              {isProcessing ? (
                <>
                  <Clock className="w-4 h-4 mr-2 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4 mr-2" />
                  Activate Title Hold
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}