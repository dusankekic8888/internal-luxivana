"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { 
  TrendingUp,
  TrendingDown,
  BarChart3,
  Clock,
  Target,
  DollarSign,
  CheckCircle,
  AlertTriangle,
  Calendar,
  FileText,
  Award,
  Activity
} from "lucide-react"
import { MilestonePerformanceMetrics, MilestoneCompletionRequest, StagedFunding } from "@/lib/admin-types"
import { format } from "date-fns"

interface MilestonePerformanceDashboardProps {
  performanceMetrics: MilestonePerformanceMetrics[]
  milestoneRequests: MilestoneCompletionRequest[]
  stagedFunding: StagedFunding[]
}

export function MilestonePerformanceDashboard({
  performanceMetrics,
  milestoneRequests,
  stagedFunding
}: MilestonePerformanceDashboardProps) {
  const [selectedPeriod, setSelectedPeriod] = useState("current_quarter")
  const [selectedProject, setSelectedProject] = useState("all")

  // Filter metrics based on selections
  const filteredMetrics = performanceMetrics.filter(metrics => {
    const matchesProject = selectedProject === "all" || metrics.projectId === selectedProject
    return matchesProject
  })

  // Calculate aggregate statistics
  const aggregateStats = filteredMetrics.reduce(
    (acc, metrics) => ({
      totalMilestones: acc.totalMilestones + metrics.totalMilestones,
      completedMilestones: acc.completedMilestones + metrics.completedMilestones,
      pendingMilestones: acc.pendingMilestones + metrics.pendingMilestones,
      overdueMilestones: acc.overdueMilestones + metrics.overdueMilestones,
      totalFundingAllocated: acc.totalFundingAllocated + metrics.totalFundingAllocated,
      fundingReleased: acc.fundingReleased + metrics.fundingReleased,
      fundingPending: acc.fundingPending + metrics.fundingPending,
      weightedCompletionTime: acc.weightedCompletionTime + (metrics.averageCompletionTime * metrics.completedMilestones),
      weightedApprovalRate: acc.weightedApprovalRate + (metrics.firstTimeApprovalRate * metrics.completedMilestones),
      weightedComplianceScore: acc.weightedComplianceScore + (metrics.complianceScore * metrics.totalMilestones),
      totalCompletedCount: acc.totalCompletedCount + metrics.completedMilestones,
      totalMilestoneCount: acc.totalMilestoneCount + metrics.totalMilestones
    }),
    {
      totalMilestones: 0,
      completedMilestones: 0,
      pendingMilestones: 0,
      overdueMilestones: 0,
      totalFundingAllocated: 0,
      fundingReleased: 0,
      fundingPending: 0,
      weightedCompletionTime: 0,
      weightedApprovalRate: 0,
      weightedComplianceScore: 0,
      totalCompletedCount: 0,
      totalMilestoneCount: 0
    }
  )

  const averageCompletionTime = aggregateStats.totalCompletedCount > 0 
    ? aggregateStats.weightedCompletionTime / aggregateStats.totalCompletedCount 
    : 0

  const averageApprovalRate = aggregateStats.totalCompletedCount > 0 
    ? aggregateStats.weightedApprovalRate / aggregateStats.totalCompletedCount 
    : 0

  const averageComplianceScore = aggregateStats.totalMilestoneCount > 0 
    ? aggregateStats.weightedComplianceScore / aggregateStats.totalMilestoneCount 
    : 0

  const completionRate = aggregateStats.totalMilestones > 0 
    ? (aggregateStats.completedMilestones / aggregateStats.totalMilestones) * 100 
    : 0

  const onTimeRate = aggregateStats.totalMilestones > 0 
    ? ((aggregateStats.totalMilestones - aggregateStats.overdueMilestones) / aggregateStats.totalMilestones) * 100 
    : 0

  const fundingReleaseRate = aggregateStats.totalFundingAllocated > 0 
    ? (aggregateStats.fundingReleased / aggregateStats.totalFundingAllocated) * 100 
    : 0

  // Get performance trends (simplified - in real app would compare with previous periods)
  const getTrendIcon = (current: number, threshold: number, higher: boolean = true) => {
    const isGood = higher ? current >= threshold : current <= threshold
    return isGood ? (
      <TrendingUp className="h-4 w-4 text-green-600" />
    ) : (
      <TrendingDown className="h-4 w-4 text-red-600" />
    )
  }

  const getPerformanceColor = (score: number, thresholds: { good: number; warning: number }) => {
    if (score >= thresholds.good) return "text-green-600"
    if (score >= thresholds.warning) return "text-yellow-600"
    return "text-red-600"
  }

  const getStatusColor = (score: number, thresholds: { good: number; warning: number }) => {
    if (score >= thresholds.good) return "bg-green-100 text-green-800"
    if (score >= thresholds.warning) return "bg-yellow-100 text-yellow-800"
    return "bg-red-100 text-red-800"
  }

  // Unique projects for filter
  const uniqueProjects = Array.from(new Set(performanceMetrics.map(m => ({ id: m.projectId, name: m.projectName }))))

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Milestone Performance Dashboard
          </h3>
          <p className="text-sm text-muted-foreground">
            Track milestone completion rates, funding releases, and overall project performance
          </p>
        </div>
        <div className="flex gap-2">
          <Select value={selectedProject} onValueChange={setSelectedProject}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Select Project" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Projects</SelectItem>
              {uniqueProjects.map((project) => (
                <SelectItem key={project.id} value={project.id}>
                  {project.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="current_quarter">Current Quarter</SelectItem>
              <SelectItem value="last_quarter">Last Quarter</SelectItem>
              <SelectItem value="current_year">Current Year</SelectItem>
              <SelectItem value="last_year">Last Year</SelectItem>
            </SelectContent>
          </Select>

          <Button variant="outline">
            <FileText className="h-4 w-4 mr-1" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Key Performance Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Target className="h-4 w-4" />
              Completion Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${getPerformanceColor(completionRate, { good: 80, warning: 60 })}`}>
              {completionRate.toFixed(1)}%
            </div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              {getTrendIcon(completionRate, 80)}
              <span>{aggregateStats.completedMilestones} of {aggregateStats.totalMilestones} milestones</span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Clock className="h-4 w-4" />
              On-Time Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${getPerformanceColor(onTimeRate, { good: 85, warning: 70 })}`}>
              {onTimeRate.toFixed(1)}%
            </div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              {getTrendIcon(onTimeRate, 85)}
              <span>{aggregateStats.overdueMilestones} overdue milestones</span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <DollarSign className="h-4 w-4" />
              Funding Released
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${getPerformanceColor(fundingReleaseRate, { good: 75, warning: 50 })}`}>
              {fundingReleaseRate.toFixed(1)}%
            </div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              {getTrendIcon(fundingReleaseRate, 75)}
              <span>${(aggregateStats.fundingReleased / 1000000).toFixed(1)}M released</span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <CheckCircle className="h-4 w-4" />
              First-Time Approval
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${getPerformanceColor(averageApprovalRate, { good: 80, warning: 65 })}`}>
              {averageApprovalRate.toFixed(1)}%
            </div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              {getTrendIcon(averageApprovalRate, 80)}
              <span>First-time approval rate</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Milestone Performance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Milestone Performance
            </CardTitle>
            <CardDescription>
              Overall milestone completion and timing metrics
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Completion Rate</span>
                <span className="text-sm">{completionRate.toFixed(1)}%</span>
              </div>
              <Progress value={completionRate} className="h-2" />
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">On-Time Delivery</span>
                <span className="text-sm">{onTimeRate.toFixed(1)}%</span>
              </div>
              <Progress value={onTimeRate} className="h-2" />
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">First-Time Approval</span>
                <span className="text-sm">{averageApprovalRate.toFixed(1)}%</span>
              </div>
              <Progress value={averageApprovalRate} className="h-2" />
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t">
              <div className="text-center">
                <div className="text-lg font-semibold text-blue-600">
                  {averageCompletionTime.toFixed(1)}
                </div>
                <div className="text-xs text-muted-foreground">Avg. Days to Complete</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-purple-600">
                  {averageComplianceScore.toFixed(1)}%
                </div>
                <div className="text-xs text-muted-foreground">Compliance Score</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Funding Performance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="h-5 w-5" />
              Funding Performance
            </CardTitle>
            <CardDescription>
              Funding allocation and release metrics
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Funding Released</span>
                <span className="text-sm">{fundingReleaseRate.toFixed(1)}%</span>
              </div>
              <Progress value={fundingReleaseRate} className="h-2" />
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t">
              <div className="text-center">
                <div className="text-lg font-semibold text-green-600">
                  ${(aggregateStats.fundingReleased / 1000000).toFixed(1)}M
                </div>
                <div className="text-xs text-muted-foreground">Released</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-orange-600">
                  ${(aggregateStats.fundingPending / 1000000).toFixed(1)}M
                </div>
                <div className="text-xs text-muted-foreground">Pending</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-blue-600">
                  ${((aggregateStats.totalFundingAllocated - aggregateStats.fundingReleased - aggregateStats.fundingPending) / 1000000).toFixed(1)}M
                </div>
                <div className="text-xs text-muted-foreground">Future</div>
              </div>
            </div>

            <div className="bg-muted/50 p-3 rounded-lg">
              <div className="text-sm font-medium mb-1">Funding Efficiency</div>
              <div className="text-xs text-muted-foreground">
                Average {(aggregateStats.fundingReleased / Math.max(aggregateStats.completedMilestones, 1) / 1000).toFixed(0)}K per milestone
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Project Performance Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="h-5 w-5" />
            Project Performance Breakdown
          </CardTitle>
          <CardDescription>
            Individual project performance metrics and status
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredMetrics.map((metrics) => {
              const projectCompletionRate = (metrics.completedMilestones / metrics.totalMilestones) * 100
              const projectOnTimeRate = metrics.onTimeCompletionRate
              const projectFundingRate = (metrics.fundingReleased / metrics.totalFundingAllocated) * 100

              return (
                <div key={metrics.projectId} className="p-4 border rounded-lg space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">{metrics.projectName}</h4>
                      <p className="text-sm text-muted-foreground">
                        Period: {format(metrics.periodStart, "MMM dd")} - {format(metrics.periodEnd, "MMM dd, yyyy")}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Badge className={getStatusColor(projectOnTimeRate, { good: 85, warning: 70 })}>
                        {projectOnTimeRate >= 85 ? "Excellent" : projectOnTimeRate >= 70 ? "Good" : "Needs Attention"}
                      </Badge>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-6 gap-4 text-sm">
                    <div>
                      <div className="font-medium text-blue-600">{metrics.totalMilestones}</div>
                      <div className="text-muted-foreground">Total Milestones</div>
                    </div>
                    <div>
                      <div className="font-medium text-green-600">{metrics.completedMilestones}</div>
                      <div className="text-muted-foreground">Completed</div>
                    </div>
                    <div>
                      <div className="font-medium text-orange-600">{metrics.pendingMilestones}</div>
                      <div className="text-muted-foreground">Pending</div>
                    </div>
                    <div>
                      <div className="font-medium text-red-600">{metrics.overdueMilestones}</div>
                      <div className="text-muted-foreground">Overdue</div>
                    </div>
                    <div>
                      <div className="font-medium text-purple-600">{metrics.averageCompletionTime.toFixed(1)}d</div>
                      <div className="text-muted-foreground">Avg. Time</div>
                    </div>
                    <div>
                      <div className="font-medium text-cyan-600">{metrics.complianceScore.toFixed(1)}%</div>
                      <div className="text-muted-foreground">Compliance</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span>Completion Rate</span>
                        <span>{projectCompletionRate.toFixed(1)}%</span>
                      </div>
                      <Progress value={projectCompletionRate} className="h-1" />
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span>On-Time Rate</span>
                        <span>{projectOnTimeRate.toFixed(1)}%</span>
                      </div>
                      <Progress value={projectOnTimeRate} className="h-1" />
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span>Funding Released</span>
                        <span>{projectFundingRate.toFixed(1)}%</span>
                      </div>
                      <Progress value={projectFundingRate} className="h-1" />
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-2 border-t text-sm">
                    <div className="text-muted-foreground">
                      Last updated: {format(metrics.lastUpdated, "MMM dd, yyyy HH:mm")}
                    </div>
                    <div className="flex gap-2">
                      <span className="text-muted-foreground">Funding:</span>
                      <span className="font-medium">
                        ${(metrics.fundingReleased / 1000).toFixed(0)}K / ${(metrics.totalFundingAllocated / 1000).toFixed(0)}K
                      </span>
                    </div>
                  </div>
                </div>
              )
            })}

            {filteredMetrics.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                No performance metrics available for the selected criteria
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}