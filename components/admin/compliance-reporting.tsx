"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { 
  Shield,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  FileText,
  Scale,
  Eye,
  Download,
  Calendar,
  BarChart3,
  PieChart,
  Activity,
  Clock,
  DollarSign
} from "lucide-react"
import { SystemAnalytics } from "@/lib/admin-types"

interface ComplianceReportingProps {
  analytics: SystemAnalytics
  onGenerateReport: (type: string, dateRange: [Date, Date]) => void
  onExportData: (type: string) => void
}

interface ComplianceMetric {
  label: string
  value: number
  target: number
  trend: "up" | "down" | "stable"
  status: "good" | "warning" | "critical"
}

export function ComplianceReporting({ analytics, onGenerateReport, onExportData }: ComplianceReportingProps) {
  const [selectedDateRange, setSelectedDateRange] = useState<[Date, Date]>([
    new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // 30 days ago
    new Date()
  ])

  // Calculate compliance metrics
  const complianceMetrics: ComplianceMetric[] = [
    {
      label: "KYC Approval Rate",
      value: analytics.kycApprovalRate,
      target: 95,
      trend: analytics.kycApprovalRate > 95 ? "up" : "down",
      status: analytics.kycApprovalRate > 95 ? "good" : analytics.kycApprovalRate > 85 ? "warning" : "critical"
    },
    {
      label: "Project Success Rate",
      value: analytics.projectSuccessRate,
      target: 80,
      trend: analytics.projectSuccessRate > 80 ? "up" : "down",
      status: analytics.projectSuccessRate > 80 ? "good" : analytics.projectSuccessRate > 70 ? "warning" : "critical"
    },
    {
      label: "Compliance Score",
      value: analytics.complianceScore,
      target: 90,
      trend: analytics.complianceScore > 90 ? "up" : "down",
      status: analytics.complianceScore > 90 ? "good" : analytics.complianceScore > 80 ? "warning" : "critical"
    },
    {
      label: "AML Alert Response",
      value: analytics.amlAlerts === 0 ? 100 : 85,
      target: 100,
      trend: analytics.amlAlerts === 0 ? "up" : "down",
      status: analytics.amlAlerts === 0 ? "good" : analytics.amlAlerts < 5 ? "warning" : "critical"
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "good": return "text-green-600 bg-green-50"
      case "warning": return "text-yellow-600 bg-yellow-50"
      case "critical": return "text-red-600 bg-red-50"
      default: return "text-gray-600 bg-gray-50"
    }
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up": return <TrendingUp className="h-4 w-4 text-green-600" />
      case "down": return <TrendingDown className="h-4 w-4 text-red-600" />
      default: return <Activity className="h-4 w-4 text-gray-600" />
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Compliance Monitoring & Reporting</h3>
          <p className="text-sm text-muted-foreground">
            Real-time compliance monitoring and regulatory reporting
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => onExportData("compliance_report")}>
            <Download className="h-4 w-4 mr-1" />
            Export Report
          </Button>
          <Button onClick={() => onGenerateReport("monthly_compliance", selectedDateRange)}>
            <FileText className="h-4 w-4 mr-1" />
            Generate Report
          </Button>
        </div>
      </div>

      {/* Key Metrics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {complianceMetrics.map((metric, index) => (
          <Card key={index}>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">{metric.label}</CardTitle>
                {getTrendIcon(metric.trend)}
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline gap-2 mb-2">
                <div className="text-2xl font-bold">{metric.value}%</div>
                <Badge className={getStatusColor(metric.status)}>
                  {metric.status}
                </Badge>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Target: {metric.target}%</span>
                  <span>{metric.value >= metric.target ? "Above" : "Below"} target</span>
                </div>
                <Progress value={(metric.value / metric.target) * 100} className="h-1" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Alerts and Notifications */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-orange-500" />
            Active Alerts & Issues
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {analytics.amlAlerts > 0 && (
              <div className="flex items-center justify-between p-3 bg-red-50 border border-red-200 rounded">
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-red-600" />
                  <div>
                    <div className="font-medium text-red-800">
                      {analytics.amlAlerts} AML Alert{analytics.amlAlerts > 1 ? "s" : ""} Requiring Action
                    </div>
                    <div className="text-sm text-red-600">
                      High priority compliance issues detected
                    </div>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  Review Alerts
                </Button>
              </div>
            )}
            
            {analytics.pendingVettings > 0 && (
              <div className="flex items-center justify-between p-3 bg-yellow-50 border border-yellow-200 rounded">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-yellow-600" />
                  <div>
                    <div className="font-medium text-yellow-800">
                      {analytics.pendingVettings} Project{analytics.pendingVettings > 1 ? "s" : ""} Pending Vetting
                    </div>
                    <div className="text-sm text-yellow-600">
                      Projects awaiting compliance review
                    </div>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  Review Projects
                </Button>
              </div>
            )}
            
            {analytics.distributionsPending > 0 && (
              <div className="flex items-center justify-between p-3 bg-blue-50 border border-blue-200 rounded">
                <div className="flex items-center gap-2">
                  <DollarSign className="h-4 w-4 text-blue-600" />
                  <div>
                    <div className="font-medium text-blue-800">
                      ${analytics.distributionsPending.toLocaleString()} in Pending Distributions
                    </div>
                    <div className="text-sm text-blue-600">
                      Funds awaiting milestone completion
                    </div>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  Review Distributions
                </Button>
              </div>
            )}

            {analytics.amlAlerts === 0 && analytics.pendingVettings === 0 && analytics.distributionsPending === 0 && (
              <div className="text-center py-6 text-muted-foreground">
                <CheckCircle className="h-8 w-8 text-green-600 mx-auto mb-2" />
                All systems operating within compliance parameters
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="financial">Financial</TabsTrigger>
          <TabsTrigger value="regulatory">Regulatory</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Platform Health */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  Platform Health
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-green-600">{analytics.totalUsers}</div>
                    <div className="text-xs text-muted-foreground">Total Users</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-blue-600">{analytics.activeUsers}</div>
                    <div className="text-xs text-muted-foreground">Active Users</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-purple-600">{analytics.totalProjects}</div>
                    <div className="text-xs text-muted-foreground">Total Projects</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-orange-600">{analytics.activeProjects}</div>
                    <div className="text-xs text-muted-foreground">Active Projects</div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>User Growth Rate</span>
                    <span className="font-medium">{analytics.userGrowthRate}%</span>
                  </div>
                  <Progress value={analytics.userGrowthRate} className="h-2" />
                </div>
              </CardContent>
            </Card>

            {/* Compliance Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Scale className="h-5 w-5" />
                  Compliance Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-green-50 rounded">
                    <div className="text-lg font-bold text-green-600">
                      {Math.round(analytics.kycApprovalRate)}%
                    </div>
                    <div className="text-xs text-green-600">KYC Approval</div>
                  </div>
                  <div className="text-center p-3 bg-blue-50 rounded">
                    <div className="text-lg font-bold text-blue-600">
                      {analytics.complianceScore}%
                    </div>
                    <div className="text-xs text-blue-600">Compliance Score</div>
                  </div>
                </div>
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Regulatory Compliance</span>
                    <span className="text-green-600 font-medium">✓ Compliant</span>
                  </div>
                  <div className="flex justify-between">
                    <span>AML Monitoring</span>
                    <span className={analytics.amlAlerts > 0 ? "text-red-600" : "text-green-600"}>
                      {analytics.amlAlerts > 0 ? `${analytics.amlAlerts} Alerts` : "✓ Clear"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Fund Security</span>
                    <span className="text-green-600 font-medium">✓ Secure</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="financial" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Fund Management</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Funds in Escrow</span>
                    <span className="font-medium">${analytics.fundsInEscrow.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Platform Revenue</span>
                    <span className="font-medium">${analytics.platformRevenue.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Total Investments</span>
                    <span className="font-medium">${analytics.totalInvestments.toLocaleString()}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Transaction Monitoring</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-4">
                  <PieChart className="h-12 w-12 mx-auto mb-2 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">
                    Transaction flow visualization
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Risk Assessment</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-4">
                  <BarChart3 className="h-12 w-12 mx-auto mb-2 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">
                    Risk analysis dashboard
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="regulatory" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Regulatory Compliance Status</CardTitle>
              <CardDescription>
                Australian financial regulations (ASIC, AUSTRAC) compliance monitoring
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="p-4 border rounded">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="font-medium">ASIC Compliance</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Financial services licensing and disclosure requirements met
                  </p>
                </div>
                
                <div className="p-4 border rounded">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="font-medium">AML/CTF Compliance</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    AUSTRAC requirements for customer identification and reporting
                  </p>
                </div>
                
                <div className="p-4 border rounded">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="font-medium">Privacy Compliance</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Australian Privacy Principles (APPs) implementation
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Monthly Compliance Report</CardTitle>
                <CardDescription>
                  Comprehensive compliance status and metrics
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col gap-2">
                  <Button variant="outline" className="w-full">
                    <FileText className="h-4 w-4 mr-2" />
                    Generate Report
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Download className="h-4 w-4 mr-2" />
                    Download Previous
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">AML Transaction Report</CardTitle>
                <CardDescription>
                  Suspicious transaction monitoring and reporting
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col gap-2">
                  <Button variant="outline" className="w-full">
                    <Shield className="h-4 w-4 mr-2" />
                    Generate AUSTRAC Report
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Eye className="h-4 w-4 mr-2" />
                    View Alerts
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Financial Summary</CardTitle>
                <CardDescription>
                  Platform financial performance and fund flows
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col gap-2">
                  <Button variant="outline" className="w-full">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    Financial Report
                  </Button>
                  <Button variant="outline" className="w-full">
                    <TrendingUp className="h-4 w-4 mr-2" />
                    Revenue Analysis
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}