"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Calculator, TrendingUp, Percent, DollarSign, Clock, Shield } from "lucide-react"

interface InvestmentPopupProps {
  isOpen: boolean
  onClose: () => void
  project: {
    name: string
    totalCost: number
    netProfit: number
    projectDurationYears: number
    interestRate: number // e.g., 5 for 5%
  }
}

export function InvestmentPopup({ isOpen, onClose, project }: InvestmentPopupProps) {
  const [investmentAmount, setInvestmentAmount] = useState("")
  const [selectedOption, setSelectedOption] = useState<"interest" | "equity">("interest")

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-AU", {
      style: "currency",
      currency: "AUD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  // Calculate returns based on investment option
  const calculateReturns = (amount: number) => {
    if (selectedOption === "interest") {
      // Compound interest: A = P(1 + r)^t
      const principal = amount
      const rate = project.interestRate / 100
      const time = project.projectDurationYears
      const finalAmount = principal * Math.pow(1 + rate, time)
      const totalReturn = finalAmount - principal
      return {
        finalAmount,
        totalReturn,
        annualReturn: totalReturn / time,
        percentage: ((finalAmount / principal - 1) * 100).toFixed(1),
      }
    } else {
      // Equity: (Investment / Total Cost) * Net Profit
      const equityPercentage = (amount / project.totalCost) * 100
      const equityReturn = (amount / project.totalCost) * project.netProfit
      return {
        finalAmount: amount + equityReturn,
        totalReturn: equityReturn,
        equityPercentage: equityPercentage.toFixed(2),
        annualReturn: equityReturn / project.projectDurationYears,
        percentage: ((equityReturn / amount) * 100).toFixed(1),
      }
    }
  }

  const investmentValue = Number.parseFloat(investmentAmount) || 0
  const returns = investmentValue > 0 ? calculateReturns(investmentValue) : null

  const handleInvest = () => {
    // Handle investment submission
    console.log("Investment submitted:", {
      amount: investmentValue,
      option: selectedOption,
      returns,
    })
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl w-full max-h-[95vh] overflow-y-auto p-0">
        <div className="p-6 space-y-6">
          <DialogHeader className="space-y-2">
            <DialogTitle className="text-xl font-bold text-balance">Invest in {project.name}</DialogTitle>
          </DialogHeader>

          <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <TrendingUp className="h-5 w-5 text-blue-600" />
                Project Overview
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-white/50 rounded-lg">
                  <p className="text-xs text-muted-foreground mb-1">Total Cost</p>
                  <p className="text-lg font-bold text-blue-600">{formatCurrency(project.totalCost)}</p>
                </div>
                <div className="text-center p-3 bg-white/50 rounded-lg">
                  <p className="text-xs text-muted-foreground mb-1">Net Profit</p>
                  <p className="text-lg font-bold text-green-600">{formatCurrency(project.netProfit)}</p>
                </div>
                <div className="text-center p-3 bg-white/50 rounded-lg">
                  <p className="text-xs text-muted-foreground mb-1">Duration</p>
                  <p className="text-lg font-bold">{project.projectDurationYears} years</p>
                </div>
                <div className="text-center p-3 bg-white/50 rounded-lg">
                  <p className="text-xs text-muted-foreground mb-1">Interest Rate</p>
                  <p className="text-lg font-bold text-purple-600">{project.interestRate}% p.a.</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            {/* Investment Amount Input */}
            <div className="space-y-3">
              <Label htmlFor="amount" className="text-base font-semibold">
                Investment Amount (AUD)
              </Label>
              <Input
                id="amount"
                type="number"
                placeholder="500,000"
                value={investmentAmount}
                onChange={(e) => setInvestmentAmount(e.target.value)}
                className="text-lg h-12"
              />
            </div>

            {/* Investment Options */}
            <Tabs value={selectedOption} onValueChange={(value) => setSelectedOption(value as "interest" | "equity")}>
              <TabsList className="grid w-full grid-cols-2 mb-4">
                <TabsTrigger value="interest" className="flex items-center gap-2">
                  <Percent className="h-4 w-4" />
                  Fixed Interest
                </TabsTrigger>
                <TabsTrigger value="equity" className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4" />
                  Equity Share
                </TabsTrigger>
              </TabsList>

              <TabsContent value="interest" className="mt-0">
                <Card className="border-green-200 bg-green-50">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Shield className="h-5 w-5 text-green-600" />
                      Fixed Interest Option
                    </CardTitle>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-green-100 text-green-800 text-xs">
                        Lower Risk
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        Guaranteed Returns
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0 space-y-3">
                    <p className="text-sm text-muted-foreground">
                      Act as a bank and receive {project.interestRate}% annual interest compounded yearly. Your returns
                      are guaranteed regardless of project performance.
                    </p>
                    <div className="bg-white p-3 rounded-lg border">
                      <p className="text-xs text-muted-foreground mb-1">Formula:</p>
                      <p className="text-sm font-mono">
                        Final Amount = Principal × (1 + {project.interestRate / 100})^{project.projectDurationYears}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="equity" className="mt-0">
                <Card className="border-blue-200 bg-blue-50">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-blue-600" />
                      Equity Share Option
                    </CardTitle>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800 text-xs">
                        Higher Risk
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        Performance Based
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0 space-y-3">
                    <p className="text-sm text-muted-foreground">
                      Become a shareholder and receive a percentage of the net profit based on your investment
                      proportion. Higher potential returns but dependent on project success.
                    </p>
                    <div className="bg-white p-3 rounded-lg border">
                      <p className="text-xs text-muted-foreground mb-1">Formula:</p>
                      <p className="text-sm font-mono">Return = (Investment ÷ Total Cost) × Net Profit</p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>

            <Card className="border-2 border-primary">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Calculator className="h-5 w-5" />
                  Investment Returns Calculator
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                {returns ? (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <p className="text-xs text-muted-foreground mb-1">Your Investment</p>
                        <p className="text-lg font-bold">{formatCurrency(investmentValue)}</p>
                      </div>
                      <div className="text-center p-3 bg-primary/10 rounded-lg">
                        <p className="text-xs text-muted-foreground mb-1">Total Return</p>
                        <p className="text-lg font-bold text-primary">{formatCurrency(returns.totalReturn)}</p>
                      </div>
                    </div>

                    <Separator />

                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Final Amount:</span>
                        <span className="font-bold">{formatCurrency(returns.finalAmount)}</span>
                      </div>

                      {selectedOption === "equity" && (
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-muted-foreground">Equity Percentage:</span>
                          <span className="font-bold">{returns.equityPercentage}%</span>
                        </div>
                      )}

                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Annual Return:</span>
                        <span className="font-bold">{formatCurrency(returns.annualReturn)}</span>
                      </div>

                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Total ROI:</span>
                        <span className="font-bold text-green-600">+{returns.percentage}%</span>
                      </div>
                    </div>

                    <div className="bg-gradient-to-r from-green-50 to-blue-50 p-4 rounded-lg border">
                      <div className="flex items-center gap-2 mb-2">
                        <Clock className="h-4 w-4 text-primary" />
                        <span className="font-semibold text-sm">After {project.projectDurationYears} years</span>
                      </div>
                      <p className="text-xl font-bold text-primary">{formatCurrency(returns.finalAmount)}</p>
                      <p className="text-xs text-muted-foreground">Total value including your initial investment</p>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-6 text-muted-foreground">
                    <Calculator className="h-10 w-10 mx-auto mb-3 opacity-50" />
                    <p className="text-sm">Enter an investment amount to see projected returns</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="space-y-3">
              <Button
                onClick={handleInvest}
                disabled={!investmentValue || investmentValue <= 0}
                className="w-full h-12 text-base"
                size="lg"
              >
                <DollarSign className="h-5 w-5 mr-2" />
                Invest Now
              </Button>
              <Button variant="outline" onClick={onClose} className="w-full bg-transparent">
                Cancel
              </Button>
            </div>

            {/* Risk Disclaimer */}
            <Card className="border-amber-200 bg-amber-50">
              <CardContent className="pt-4">
                <p className="text-xs text-amber-800">
                  <strong>Investment Disclaimer:</strong> All investments carry risk. Past performance does not
                  guarantee future results. Please read all project documentation and consider seeking independent
                  financial advice before investing.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
