"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, DollarSign, Building, FileText, AlertCircle, CheckCircle } from "lucide-react"
import type { User } from "@/lib/types"

interface InvestorDashboardProps {
  user: User
}

export function InvestorDashboard({ user }: InvestorDashboardProps) {
  // Mock data - replace with actual API calls
  const investmentStats = {
    totalInvested: 250000,
    activeInvestments: 3,
    totalReturns: 18500,
    portfolioGrowth: 7.4,
  }

  const recentOpportunities = [
    {
      id: "1",
      name: "Sunset Towers",
      location: "Downtown Miami",
      minInvestment: 50000,
      expectedReturn: 12.5,
      funded: 75,
      status: "active",
    },
    {
      id: "2",
      name: "Green Valley Residences",
      location: "Austin, TX",
      minInvestment: 25000,
      expectedReturn: 10.8,
      funded: 45,
      status: "active",
    },
  ]

  const myInvestments = [
    {
      id: "1",
      name: "Ocean View Condos",
      invested: 100000,
      currentValue: 108500,
      returns: 8.5,
      status: "active",
    },
    {
      id: "2",
      name: "Tech Hub Plaza",
      invested: 150000,
      currentValue: 160000,
      returns: 6.7,
      status: "active",
    },
  ]

  const getKYCStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-800"
      case "rejected":
        return "bg-red-100 text-red-800"
      case "submitted":
        return "bg-amber-100 text-amber-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getKYCStatusIcon = (status: string) => {
    switch (status) {
      case "approved":
        return <CheckCircle className="h-4 w-4" />
      case "rejected":
        return <AlertCircle className="h-4 w-4" />
      default:
        return <AlertCircle className="h-4 w-4" />
    }
  }

  return (
    <div className="space-y-6">
      {/* KYC Status Alert */}
      {user.kycStatus !== "approved" && (
        <Card className="border-amber-200 bg-amber-50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <AlertCircle className="h-5 w-5 text-amber-600" />
              <div className="flex-1">
                <p className="font-medium text-amber-800">
                  Complete your KYC verification to access investment opportunities
                </p>
                <p className="text-sm text-amber-700">
                  Status:{" "}
                  <Badge className={getKYCStatusColor(user.kycStatus)}>
                    {getKYCStatusIcon(user.kycStatus)}
                    {user.kycStatus}
                  </Badge>
                </p>
              </div>
              <Button size="sm" asChild>
                <a href="/kyc">Complete KYC</a>
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Investment Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Invested</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${investmentStats.totalInvested.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Across {investmentStats.activeInvestments} properties</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Returns</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">+${investmentStats.totalReturns.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">+{investmentStats.portfolioGrowth}% this year</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Investments</CardTitle>
            <Building className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{investmentStats.activeInvestments}</div>
            <p className="text-xs text-muted-foreground">Properties in portfolio</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Documents</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">Investment agreements</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Investment Opportunities */}
        <Card>
          <CardHeader>
            <CardTitle>New Investment Opportunities</CardTitle>
            <CardDescription>Discover verified real estate investments</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {user.kycStatus === "approved" ? (
              recentOpportunities.map((opportunity) => (
                <div key={opportunity.id} className="p-4 border rounded-lg space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-medium">{opportunity.name}</h4>
                      <p className="text-sm text-muted-foreground">{opportunity.location}</p>
                    </div>
                    <Badge variant="outline">{opportunity.expectedReturn}% ROI</Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Funding Progress</span>
                      <span>{opportunity.funded}%</span>
                    </div>
                    <Progress value={opportunity.funded} />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Min: ${opportunity.minInvestment.toLocaleString()}</span>
                    <Button size="sm">View Details</Button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <Building className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>Complete KYC verification to view opportunities</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* My Investments */}
        <Card>
          <CardHeader>
            <CardTitle>My Investments</CardTitle>
            <CardDescription>Track your investment portfolio</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {myInvestments.length > 0 ? (
              myInvestments.map((investment) => (
                <div key={investment.id} className="p-4 border rounded-lg space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-medium">{investment.name}</h4>
                      <p className="text-sm text-muted-foreground">Invested: ${investment.invested.toLocaleString()}</p>
                    </div>
                    <Badge
                      className={investment.returns > 0 ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}
                    >
                      {investment.returns > 0 ? "+" : ""}
                      {investment.returns}%
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>Current Value: ${investment.currentValue.toLocaleString()}</span>
                    <Button size="sm" variant="outline">
                      View Details
                    </Button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <DollarSign className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No investments yet</p>
                <p className="text-sm">Start investing in verified opportunities</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
