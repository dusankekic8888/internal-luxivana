"use client"

import { FinancialDashboard } from "@/components/financial/financial-dashboard"
import { FinancialStatementDashboard } from "@/components/financial/financial-statement-dashboard"
import { useAuth } from "@/contexts/auth-context"
import { usePermissions } from "@/hooks/use-permissions"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useSearchParams } from "next/navigation"
import type { PortfolioSummary } from "@/lib/financial-types"

// Mock portfolio data based on 25 Hardy St Duplex project
const mockPortfolioSummary: PortfolioSummary = {
  totalInvestments: 2950000, // Total project cost (land + construction + soft costs)
  totalValue: 4700000, // Current projected value upon completion
  totalReturns: 1750000, // Projected gross profit (4.7M - 2.95M)
  averageROI: 59.3, // (1.75M / 2.95M) * 100
  portfolioIRR: 22.5, // Target IRR for 18-month construction + sale project
  activeProjects: 1, // Currently just Hardy St duplex
  completedProjects: 0, // Still in construction phase
  totalCashFlow: -105000, // Current monthly construction costs (negative during construction)
  monthlyIncome: 0, // No rental income during construction phase
  monthlyExpenses: 105000, // Current monthly construction and carrying costs (Q4 2024)
}

export default function FinancialPage() {
  const { user } = useAuth()
  const { features } = usePermissions()
  const searchParams = useSearchParams()
  
  // Get the tab from URL params, default to dashboard
  const defaultTab = (searchParams?.get("tab") === "statements" && features?.canViewFinancialStatements) ? "statements" : "dashboard"

  if (!user) {
    return <div>Please log in to view financial dashboard.</div>
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold tracking-tight">Financial Management</h1>
          <p className="text-muted-foreground">
            Monitor cash flow, manage statements, and track financial performance
          </p>
        </div>
        
        <Tabs defaultValue={defaultTab} className="space-y-6">
          <TabsList className={`grid w-full ${features?.canViewFinancialStatements ? 'grid-cols-2' : 'grid-cols-1'}`}>
            <TabsTrigger value="dashboard">Financial Dashboard</TabsTrigger>
            {features?.canViewFinancialStatements && (
              <TabsTrigger value="statements">Financial Statements</TabsTrigger>
            )}
          </TabsList>
          
          <TabsContent value="dashboard">
            <FinancialDashboard portfolioSummary={mockPortfolioSummary} />
          </TabsContent>
          
          {features?.canViewFinancialStatements ? (
            <TabsContent value="statements">
              <FinancialStatementDashboard />
            </TabsContent>
          ) : (
            // Fallback for statements tab when accessed directly but no permissions
            <TabsContent value="statements">
              <Card>
                <CardHeader>
                  <CardTitle>Access Restricted</CardTitle>
                  <CardDescription>
                    You don't have permission to access financial statements
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-6 text-center">
                  <p className="text-muted-foreground">
                    Please contact your administrator to request access to financial statements.
                  </p>
                </CardContent>
              </Card>
            </TabsContent>
          )}
        </Tabs>
      </div>
    </div>
  )
}
