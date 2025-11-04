"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { 
  Play, 
  Snowflake, 
  Clock, 
  DollarSign, 
  Users, 
  CheckCircle,
  AlertTriangle,
  TrendingUp
} from "lucide-react"

// Example usage component showing how to use the admin system
export function AdminUsageExample() {
  const [demoState, setDemoState] = useState({
    projectFrozen: false,
    milestoneExtended: false,
    fundsReleased: false
  })

  const simulateProjectFreeze = () => {
    setDemoState(prev => ({ ...prev, projectFrozen: !prev.projectFrozen }))
  }

  const simulateExtension = () => {
    setDemoState(prev => ({ ...prev, milestoneExtended: true }))
  }

  const simulateFundRelease = () => {
    setDemoState(prev => ({ ...prev, fundsReleased: true }))
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Admin System Usage Examples</h2>
        <p className="text-muted-foreground">
          Interactive examples showing how to use the Luxivana admin features
        </p>
      </div>

      {/* Quick Actions Demo */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Snowflake className="h-5 w-5" />
              Order Freeze
            </CardTitle>
            <CardDescription>
              Freeze trading for compliance or project issues
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="text-sm">
              <strong>Status:</strong> 
              <Badge 
                variant={demoState.projectFrozen ? "destructive" : "secondary"}
                className="ml-2"
              >
                {demoState.projectFrozen ? "FROZEN" : "Active"}
              </Badge>
            </div>
            
            <Button 
              onClick={simulateProjectFreeze}
              variant={demoState.projectFrozen ? "secondary" : "destructive"}
              size="sm"
              className="w-full"
            >
              {demoState.projectFrozen ? (
                <>
                  <Play className="h-4 w-4 mr-1" />
                  Unfreeze Orders
                </>
              ) : (
                <>
                  <Snowflake className="h-4 w-4 mr-1" />
                  Freeze Orders
                </>
              )}
            </Button>

            {demoState.projectFrozen && (
              <Alert className="border-red-200 bg-red-50">
                <AlertTriangle className="h-4 w-4 text-red-600" />
                <AlertTitle className="text-red-800">Trading Frozen</AlertTitle>
                <AlertDescription className="text-red-700">
                  All orders for Luxury Apartments Southbank are suspended
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Timeline Extension
            </CardTitle>
            <CardDescription>
              Handle project timeline extensions
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="text-sm">
              <strong>Status:</strong>
              <Badge 
                variant={demoState.milestoneExtended ? "outline" : "secondary"}
                className="ml-2"
              >
                {demoState.milestoneExtended ? "Extended" : "On Schedule"}
              </Badge>
            </div>

            <Button 
              onClick={simulateExtension}
              disabled={demoState.milestoneExtended}
              size="sm"
              className="w-full"
            >
              <Clock className="h-4 w-4 mr-1" />
              Grant Extension
            </Button>

            {demoState.milestoneExtended && (
              <Alert className="border-orange-200 bg-orange-50">
                <CheckCircle className="h-4 w-4 text-orange-600" />
                <AlertTitle className="text-orange-800">Extension Granted</AlertTitle>
                <AlertDescription className="text-orange-700">
                  +30 days extension approved. 45 investors notified.
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="h-5 w-5" />
              Fund Release
            </CardTitle>
            <CardDescription>
              Release milestone payments
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="text-sm">
              <strong>Amount:</strong> $250,000 AUD
            </div>

            <Button 
              onClick={simulateFundRelease}
              disabled={demoState.fundsReleased}
              size="sm"
              className="w-full"
            >
              <DollarSign className="h-4 w-4 mr-1" />
              Release Funds
            </Button>

            {demoState.fundsReleased && (
              <Alert className="border-green-200 bg-green-50">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <AlertTitle className="text-green-800">Funds Released</AlertTitle>
                <AlertDescription className="text-green-700">
                  $250,000 released to developer account
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Usage Guide */}
      <Card>
        <CardHeader>
          <CardTitle>How to Use the Admin System</CardTitle>
          <CardDescription>
            Step-by-step guide for common administrative tasks
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold flex items-center gap-2 mb-3">
                <Snowflake className="h-4 w-4" />
                Freezing Orders
              </h4>
              <ol className="text-sm space-y-2 text-muted-foreground">
                <li>1. Go to Admin Dashboard → Trading Tab</li>
                <li>2. Click "Create Freeze"</li>
                <li>3. Select project and freeze type</li>
                <li>4. Set duration and reason</li>
                <li>5. Execute freeze immediately</li>
              </ol>
            </div>

            <div>
              <h4 className="font-semibold flex items-center gap-2 mb-3">
                <Clock className="h-4 w-4" />
                Handling Extensions
              </h4>
              <ol className="text-sm space-y-2 text-muted-foreground">
                <li>1. Go to Timeline Tab</li>
                <li>2. Find overdue milestone</li>
                <li>3. Click "Request Extension"</li>
                <li>4. Review impact analysis</li>
                <li>5. Approve/reject extension</li>
              </ol>
            </div>

            <div>
              <h4 className="font-semibold flex items-center gap-2 mb-3">
                <Users className="h-4 w-4" />
                User Cash-Outs
              </h4>
              <ol className="text-sm space-y-2 text-muted-foreground">
                <li>1. User goes to their wallet</li>
                <li>2. Selects "Cash Out"</li>
                <li>3. Chooses amount and method</li>
                <li>4. System processes automatically</li>
                <li>5. Admin can monitor in Users tab</li>
              </ol>
            </div>

            <div>
              <h4 className="font-semibold flex items-center gap-2 mb-3">
                <TrendingUp className="h-4 w-4" />
                Secondary Trading
              </h4>
              <ol className="text-sm space-y-2 text-muted-foreground">
                <li>1. Investor places sell order</li>
                <li>2. Sets price and urgency</li>
                <li>3. Order appears in trading tab</li>
                <li>4. Auto-matching with buy orders</li>
                <li>5. Settlement and notifications</li>
              </ol>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Navigation Guide */}
      <Card>
        <CardHeader>
          <CardTitle>Admin Dashboard Navigation</CardTitle>
          <CardDescription>
            Quick reference for the 10-tab admin interface
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 text-sm">
            <div className="p-3 border rounded">
              <strong>Overview</strong>
              <br />
              <span className="text-muted-foreground">System metrics</span>
            </div>
            <div className="p-3 border rounded">
              <strong>Vetting</strong>
              <br />
              <span className="text-muted-foreground">Project approvals</span>
            </div>
            <div className="p-3 border rounded">
              <strong>KYC/AML</strong>
              <br />
              <span className="text-muted-foreground">Identity verification</span>
            </div>
            <div className="p-3 border rounded">
              <strong>Milestones</strong>
              <br />
              <span className="text-muted-foreground">Basic payments</span>
            </div>
            <div className="p-3 border rounded">
              <strong>Timeline</strong>
              <br />
              <span className="text-muted-foreground">Extensions & delays</span>
            </div>
            <div className="p-3 border rounded">
              <strong>Trading</strong>
              <br />
              <span className="text-muted-foreground">Order freezes</span>
            </div>
            <div className="p-3 border rounded">
              <strong>Contracts</strong>
              <br />
              <span className="text-muted-foreground">Legal documents</span>
            </div>
            <div className="p-3 border rounded">
              <strong>Compliance</strong>
              <br />
              <span className="text-muted-foreground">Regulatory reports</span>
            </div>
            <div className="p-3 border rounded">
              <strong>Users</strong>
              <br />
              <span className="text-muted-foreground">Account management</span>
            </div>
            <div className="p-3 border rounded">
              <strong>Settings</strong>
              <br />
              <span className="text-muted-foreground">System config</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}