"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, CheckCircle, AlertTriangle } from "lucide-react"
import type { ExitEvent, ExitType } from "@/lib/distribution-types"

interface ExitManagementProps {
  projectId: string
  onExitCreate: (exit: Omit<ExitEvent, "id" | "createdAt" | "updatedAt">) => void
}

export function ExitManagement({ projectId, onExitCreate }: ExitManagementProps) {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [newExit, setNewExit] = useState({
    type: "sale" as ExitType,
    plannedExitDate: "",
    exitValue: "",
    buyerName: "",
    buyerType: "corporate" as const,
  })

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-AU", {
      style: "currency",
      currency: "AUD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const handleCreateExit = () => {
    const exit: Omit<ExitEvent, "id" | "createdAt" | "updatedAt"> = {
      projectId,
      type: newExit.type,
      status: "planned",
      plannedExitDate: new Date(newExit.plannedExitDate),
      exitValue: Number.parseInt(newExit.exitValue),
      buyerName: newExit.buyerName,
      buyerType: newExit.buyerType,
      currency: "AUD",
      totalProceeds: Number.parseInt(newExit.exitValue),
      transactionCosts: Number.parseInt(newExit.exitValue) * 0.03, // 3% transaction costs
      netProceeds: Number.parseInt(newExit.exitValue) * 0.97,
      totalReturns: Number.parseInt(newExit.exitValue) * 0.97 - 15000000, // Assuming 15M original investment
      totalROI: ((Number.parseInt(newExit.exitValue) * 0.97 - 15000000) / 15000000) * 100,
      annualizedReturn: 18.2,
      multipleOfInvestment: (Number.parseInt(newExit.exitValue) * 0.97) / 15000000,
      irr: 18.2,
      distributionPlan: {
        id: `plan-${Date.now()}`,
        exitEventId: "",
        totalDistributionAmount: Number.parseInt(newExit.exitValue) * 0.97,
        waterfallTiers: [],
        investorDistributions: [],
        totalInvestorReturns: Number.parseInt(newExit.exitValue) * 0.75,
        totalDeveloperReturns: Number.parseInt(newExit.exitValue) * 0.2,
        totalLuxivanaFees: Number.parseInt(newExit.exitValue) * 0.05,
        capitalGainsTax: Number.parseInt(newExit.exitValue) * 0.15,
        otherTaxes: 0,
        netDistributableAmount: Number.parseInt(newExit.exitValue) * 0.82,
        calculatedAt: new Date(),
        calculatedBy: "current-user",
      },
      distributionStatus: "pending",
      saleDocuments: [],
      valuationReports: [],
      legalDocuments: [],
      managedBy: "current-user",
    }

    onExitCreate(exit)
    setNewExit({
      type: "sale",
      plannedExitDate: "",
      exitValue: "",
      buyerName: "",
      buyerType: "corporate",
    })
    setIsCreateDialogOpen(false)
  }

  // Mock exit scenarios for demonstration
  const exitScenarios = [
    {
      scenario: "Conservative Sale",
      exitValue: 45000000,
      roi: 200,
      irr: 15.5,
      multiple: 3.0,
      probability: 70,
    },
    {
      scenario: "Base Case Sale",
      exitValue: 52000000,
      roi: 247,
      irr: 18.2,
      multiple: 3.47,
      probability: 50,
    },
    {
      scenario: "Optimistic Sale",
      exitValue: 60000000,
      roi: 300,
      irr: 21.8,
      multiple: 4.0,
      probability: 30,
    },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-balance">Exit Management</h2>
          <p className="text-muted-foreground">Plan and manage project exit strategies and distributions</p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <TrendingUp className="h-4 w-4 mr-2" />
              Plan Exit
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Plan Exit Event</DialogTitle>
              <DialogDescription>Create a new exit strategy for the project</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="exitType">Exit Type</Label>
                <Select
                  value={newExit.type}
                  onValueChange={(value: ExitType) => setNewExit({ ...newExit, type: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sale">Property Sale</SelectItem>
                    <SelectItem value="refinancing">Refinancing</SelectItem>
                    <SelectItem value="ipo">IPO</SelectItem>
                    <SelectItem value="merger">Merger</SelectItem>
                    <SelectItem value="liquidation">Liquidation</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="exitValue">Expected Exit Value (AUD)</Label>
                <Input
                  id="exitValue"
                  type="number"
                  placeholder="52000000"
                  value={newExit.exitValue}
                  onChange={(e) => setNewExit({ ...newExit, exitValue: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="plannedDate">Planned Exit Date</Label>
                <Input
                  id="plannedDate"
                  type="date"
                  value={newExit.plannedExitDate}
                  onChange={(e) => setNewExit({ ...newExit, plannedExitDate: e.target.value })}
                />
              </div>

              {newExit.type === "sale" && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="buyerName">Buyer Name (Optional)</Label>
                    <Input
                      id="buyerName"
                      placeholder="Acquisition Corp Pty Ltd"
                      value={newExit.buyerName}
                      onChange={(e) => setNewExit({ ...newExit, buyerName: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="buyerType">Buyer Type</Label>
                    <Select
                      value={newExit.buyerType}
                      onValueChange={(value: any) => setNewExit({ ...newExit, buyerType: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="individual">Individual</SelectItem>
                        <SelectItem value="corporate">Corporate</SelectItem>
                        <SelectItem value="institutional">Institutional</SelectItem>
                        <SelectItem value="government">Government</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </>
              )}

              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleCreateExit} disabled={!newExit.exitValue || !newExit.plannedExitDate}>
                  Create Exit Plan
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Exit Scenarios */}
      <Card>
        <CardHeader>
          <CardTitle>Exit Scenarios Analysis</CardTitle>
          <CardDescription>Compare different exit scenarios and their projected returns</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {exitScenarios.map((scenario, index) => (
              <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="space-y-1">
                  <h4 className="font-semibold">{scenario.scenario}</h4>
                  <p className="text-sm text-muted-foreground">
                    {scenario.probability}% probability • {formatCurrency(scenario.exitValue)}
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-sm text-muted-foreground">ROI</p>
                    <p className="font-semibold text-green-600">{scenario.roi}%</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">IRR</p>
                    <p className="font-semibold text-blue-600">{scenario.irr}%</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Multiple</p>
                    <p className="font-semibold text-purple-600">{scenario.multiple}x</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Exit Readiness Checklist */}
      <Card>
        <CardHeader>
          <CardTitle>Exit Readiness Checklist</CardTitle>
          <CardDescription>Track completion of key requirements for successful exit</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { item: "Property Valuation Report", status: "completed", required: true },
              { item: "Legal Documentation Review", status: "in_progress", required: true },
              { item: "Financial Audit Completion", status: "completed", required: true },
              { item: "Tax Optimization Analysis", status: "pending", required: true },
              { item: "Investor Communication Plan", status: "completed", required: false },
              { item: "Marketing Materials Preparation", status: "pending", required: false },
            ].map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  {item.status === "completed" ? (
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  ) : item.status === "in_progress" ? (
                    <AlertTriangle className="h-5 w-5 text-yellow-600" />
                  ) : (
                    <div className="w-5 h-5 border-2 border-gray-300 rounded-full" />
                  )}
                  <div>
                    <p className="font-medium">{item.item}</p>
                    {item.required && <p className="text-xs text-red-600">Required</p>}
                  </div>
                </div>
                <Badge
                  className={
                    item.status === "completed"
                      ? "bg-green-100 text-green-800"
                      : item.status === "in_progress"
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-gray-100 text-gray-800"
                  }
                >
                  {item.status.replace("_", " ")}
                </Badge>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-muted/50 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium">Exit Readiness</span>
              <span className="text-sm text-muted-foreground">75% Complete</span>
            </div>
            <Progress value={75} className="h-2" />
            <p className="text-xs text-muted-foreground mt-2">
              Complete all required items to proceed with exit execution
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
