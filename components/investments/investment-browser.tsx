"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { Building2, TrendingUp, Shield, Clock, DollarSign, Users } from "lucide-react"
import type { Investment, InvestmentType } from "@/lib/investment-types"
import { sampleInvestments } from "@/lib/phase3-sample-data"
import { InvestmentDetail } from "./investment-detail"

export function InvestmentBrowser() {
  const [investments] = useState<Investment[]>(sampleInvestments)
  const [filteredInvestments, setFilteredInvestments] = useState<Investment[]>(sampleInvestments)
  const [selectedInvestment, setSelectedInvestment] = useState<Investment | null>(null)
  const [filters, setFilters] = useState({
    type: "all" as InvestmentType | "all",
    riskLevel: "all" as "low" | "medium" | "high" | "all",
    minAmount: "",
    maxAmount: "",
  })

  // If an investment is selected, show the detail view
  if (selectedInvestment) {
    return (
      <InvestmentDetail 
        investment={selectedInvestment} 
        onBack={() => setSelectedInvestment(null)}
      />
    )
  }

  const handleFilterChange = (key: string, value: string) => {
    const newFilters = { ...filters, [key]: value }
    setFilters(newFilters)

    let filtered = investments

    if (newFilters.type !== "all") {
      filtered = filtered.filter((inv) => inv.type === newFilters.type)
    }

    if (newFilters.riskLevel !== "all") {
      filtered = filtered.filter((inv) => inv.riskLevel === newFilters.riskLevel)
    }

    if (newFilters.minAmount) {
      filtered = filtered.filter((inv) => inv.minimumInvestment >= Number.parseInt(newFilters.minAmount))
    }

    if (newFilters.maxAmount) {
      filtered = filtered.filter((inv) => inv.minimumInvestment <= Number.parseInt(newFilters.maxAmount))
    }

    setFilteredInvestments(filtered)
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-AU", {
      style: "currency",
      currency: "AUD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "low":
        return "bg-green-100 text-green-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "high":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "equity":
        return "bg-blue-100 text-blue-800"
      case "debt":
        return "bg-purple-100 text-purple-800"
      case "mixed":
        return "bg-indigo-100 text-indigo-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "open":
        return "bg-green-100 text-green-800"
      case "funding":
        return "bg-blue-100 text-blue-800"
      case "funded":
        return "bg-purple-100 text-purple-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold text-balance">Investment Opportunities</h1>
        <p className="text-muted-foreground text-pretty">
          Browse and invest in vetted real estate opportunities across Australia. Phase 3 implementation with comprehensive investment flows.
        </p>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Filter Opportunities</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Investment Type</label>
              <Select value={filters.type} onValueChange={(value) => handleFilterChange("type", value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="equity">Equity</SelectItem>
                  <SelectItem value="debt">Debt</SelectItem>
                  <SelectItem value="mixed">Mixed</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Risk Level</label>
              <Select value={filters.riskLevel} onValueChange={(value) => handleFilterChange("riskLevel", value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Risk Levels</SelectItem>
                  <SelectItem value="low">Low Risk</SelectItem>
                  <SelectItem value="medium">Medium Risk</SelectItem>
                  <SelectItem value="high">High Risk</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Min Investment</label>
              <Input
                type="number"
                placeholder="$25,000"
                value={filters.minAmount}
                onChange={(e) => handleFilterChange("minAmount", e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Max Investment</label>
              <Input
                type="number"
                placeholder="$500,000"
                value={filters.maxAmount}
                onChange={(e) => handleFilterChange("maxAmount", e.target.value)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Investment Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredInvestments.map((investment) => (
          <Card key={investment.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <CardTitle className="text-xl text-balance">{investment.title}</CardTitle>
                  <div className="flex gap-2 flex-wrap">
                    <Badge className={getTypeColor(investment.type)}>
                      {investment.type.charAt(0).toUpperCase() + investment.type.slice(1)}
                    </Badge>
                    <Badge className={getRiskColor(investment.riskLevel)}>
                      {investment.riskLevel.charAt(0).toUpperCase() + investment.riskLevel.slice(1)} Risk
                    </Badge>
                    <Badge className={getStatusColor(investment.status)}>
                      {investment.status.charAt(0).toUpperCase() + investment.status.slice(1)}
                    </Badge>
                  </div>
                </div>
                <Building2 className="h-8 w-8 text-muted-foreground" />
              </div>
              <CardDescription className="text-pretty">{investment.description}</CardDescription>
              <div className="text-sm text-gray-500">
                📍 {investment.location.city}, {investment.location.state}
              </div>
            </CardHeader>

            <CardContent className="space-y-6">
              {/* Funding Progress */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Funding Progress</span>
                  <span>
                    {formatCurrency(investment.currentlyRaised)} / {formatCurrency(investment.totalTargetAmount)}
                  </span>
                </div>
                <Progress value={(investment.currentlyRaised / investment.totalTargetAmount) * 100} />
                <div className="flex justify-between text-xs text-gray-500">
                  <span>{Math.round((investment.currentlyRaised / investment.totalTargetAmount) * 100)}% funded</span>
                  <span>{investment.currentInvestorCount} investors</span>
                </div>
              </div>

              {/* Key Metrics */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Min Investment</p>
                      <p className="font-semibold">{formatCurrency(investment.minimumInvestment)}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Term</p>
                      <p className="font-semibold">{investment.termMonths} months</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  {investment.type === "equity" || investment.type === "mixed" ? (
                    <>
                      <div className="flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-sm text-muted-foreground">Projected IRR</p>
                          <p className="font-semibold">{investment.projectedIRR}%</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-sm text-muted-foreground">MOIC</p>
                          <p className="font-semibold">{investment.projectedMOIC}x</p>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-sm text-muted-foreground">Interest Rate</p>
                          <p className="font-semibold">{investment.interestRate}% p.a.</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Shield className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-sm text-muted-foreground">Security</p>
                          <p className="font-semibold">{investment.securityType?.replace("_", " ")}</p>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Compliance & Investment Restrictions */}
              <div className="space-y-2">
                <div className="flex flex-wrap gap-2 text-xs">
                  {investment.isAccreditedOnly && (
                    <Badge variant="outline" className="text-xs">
                      Accredited Only
                    </Badge>
                  )}
                  {investment.lockupMonths > 0 && (
                    <Badge variant="outline" className="text-xs">
                      {investment.lockupMonths}mo Lock-up
                    </Badge>
                  )}
                  <Badge variant="outline" className="text-xs">
                    {formatCurrency(investment.platformFee)}% Platform Fee
                  </Badge>
                </div>
              </div>

              {/* Action Button */}
              <Button 
                className="w-full" 
                size="lg"
                onClick={() => setSelectedInvestment(investment)}
              >
                View Details & Invest
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredInvestments.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <Building2 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No investments found</h3>
            <p className="text-muted-foreground">Try adjusting your filters to see more opportunities</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
