"use client"

import { useState } from "react"
import { InvestmentWithWallet } from "@/components/investments/investment-with-wallet"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Wallet, CreditCard } from "lucide-react"
import { INVESTMENT_SCENARIOS } from "@/lib/wallet-sample-data"

export default function WalletInvestmentDemo() {
  const [showResult, setShowResult] = useState(false)
  const [investmentResult, setInvestmentResult] = useState<any>(null)

  const handleInvestmentComplete = (investment: any) => {
    setInvestmentResult(investment)
    setShowResult(true)
  }

  const resetDemo = () => {
    setShowResult(false)
    setInvestmentResult(null)
  }

  if (showResult) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-2xl mx-auto space-y-6">
          <Button 
            variant="outline" 
            onClick={resetDemo}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Try Again
          </Button>
          
          <div className="bg-white p-6 rounded-lg border border-green-200">
            <h2 className="text-xl font-bold text-green-800 mb-4">
              ✅ Investment Completed Successfully!
            </h2>
            
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="font-medium">Project:</span>
                <span>{investmentResult.projectName}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Total Investment:</span>
                <span className="font-bold text-emerald-600">
                  {new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD' }).format(investmentResult.totalAmount)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">From Wallet:</span>
                <span className="text-emerald-600">
                  {new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD' }).format(investmentResult.walletAmount)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Additional Payment:</span>
                <span className="text-blue-600">
                  {new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD' }).format(investmentResult.additionalAmount)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Total Fees:</span>
                <span className="text-gray-600">
                  {new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD' }).format(investmentResult.fees.total)}
                </span>
              </div>
              <div className="flex justify-between border-t pt-2">
                <span className="font-bold">Total Charged:</span>
                <span className="font-bold">
                  {new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD' }).format(investmentResult.totalDue)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-gray-900">
            Investment with Wallet Integration
          </h1>
          <p className="text-gray-600">
            Demo showing how investors can use existing wallet balance combined with additional payments
          </p>
          <p className="text-sm text-blue-600">
            Try different investor scenarios to see how wallet balances affect investment options
          </p>
        </div>

        {/* Scenario Overview Card */}
        <Card className="bg-gradient-to-r from-gray-50 to-blue-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wallet className="w-5 h-5 text-blue-600" />
              Available Investor Scenarios
            </CardTitle>
            <CardDescription>
              Six different wallet balance scenarios to demonstrate the investment flow
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {INVESTMENT_SCENARIOS.map((scenario) => (
                <div key={scenario.name} className="p-3 bg-white rounded border">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-sm">{scenario.name}</h4>
                      <Badge variant={scenario.walletBalance > 0 ? "default" : "secondary"} className="text-xs">
                        {scenario.walletBalance > 0 ? "Has Funds" : "No Funds"}
                      </Badge>
                    </div>
                    <div className="text-xs text-gray-600 space-y-1">
                      <div className="flex justify-between">
                        <span>Wallet:</span>
                        <span className="font-medium">
                          {new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD', minimumFractionDigits: 0 }).format(scenario.walletBalance)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Suggested:</span>
                        <span className="font-medium">
                          {new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD', minimumFractionDigits: 0 }).format(scenario.suggestedInvestment)}
                        </span>
                      </div>
                      <p className="text-xs text-blue-600 mt-2">{scenario.scenario}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <InvestmentWithWallet
          projectName="25 Hardy St Duplex Development"
          minimumInvestment={75000}
          maximumInvestment={750000}
          targetIRR={18.5}
          projectDuration={18}
          onInvestmentComplete={handleInvestmentComplete}
        />
      </div>
    </div>
  )
}