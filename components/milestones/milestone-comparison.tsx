"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, TrendingDown, Clock, DollarSign, Calendar, AlertTriangle, CheckCircle } from "lucide-react"

interface MilestoneData {
  name: string
  projected: {
    landCost: number
    constructionCost: number
    totalCost: number
    duration: number // in years
  }
  actual: {
    landCost: number
    constructionCost: number
    totalCost: number
    duration: number // in years
  }
}

interface MilestoneComparisonProps {
  projectName: string
  milestoneData: MilestoneData
}

export function MilestoneComparison({ projectName, milestoneData }: MilestoneComparisonProps) {
  const { projected, actual } = milestoneData

  // Calculate variances
  const costVariance = actual.totalCost - projected.totalCost
  const costVariancePercent = (costVariance / projected.totalCost) * 100
  const timeVariance = actual.duration - projected.duration
  const timeVariancePercent = (timeVariance / projected.duration) * 100

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const getVarianceColor = (variance: number) => {
    if (variance > 0) return "text-red-600"
    if (variance < 0) return "text-green-600"
    return "text-gray-600"
  }

  const getVarianceBadge = (variance: number, label: string) => {
    if (variance > 0) {
      return (
        <Badge variant="destructive" className="flex items-center gap-1">
          <TrendingUp className="h-3 w-3" />
          {label} Overrun
        </Badge>
      )
    }
    if (variance < 0) {
      return (
        <Badge variant="default" className="flex items-center gap-1 bg-green-600">
          <TrendingDown className="h-3 w-3" />
          Under {label}
        </Badge>
      )
    }
    return (
      <Badge variant="outline" className="flex items-center gap-1">
        <CheckCircle className="h-3 w-3" />
        On Target
      </Badge>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-balance">{projectName}</h2>
          <p className="text-muted-foreground text-pretty">Projected vs Actual Milestone Comparison</p>
        </div>
        <div className="flex gap-2">
          {getVarianceBadge(costVariance, "Cost")}
          {getVarianceBadge(timeVariance, "Time")}
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Cost Variance</p>
                <p className={`text-2xl font-bold ${getVarianceColor(costVariance)}`}>
                  {costVariance >= 0 ? "+" : ""}
                  {formatCurrency(costVariance)}
                </p>
                <p className={`text-xs ${getVarianceColor(costVariance)}`}>
                  {costVariancePercent >= 0 ? "+" : ""}
                  {costVariancePercent.toFixed(1)}%
                </p>
              </div>
              <DollarSign className={`h-8 w-8 ${getVarianceColor(costVariance)}`} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Time Variance</p>
                <p className={`text-2xl font-bold ${getVarianceColor(timeVariance)}`}>
                  {timeVariance >= 0 ? "+" : ""}
                  {timeVariance} year{Math.abs(timeVariance) !== 1 ? "s" : ""}
                </p>
                <p className={`text-xs ${getVarianceColor(timeVariance)}`}>
                  {timeVariancePercent >= 0 ? "+" : ""}
                  {timeVariancePercent.toFixed(1)}%
                </p>
              </div>
              <Clock className={`h-8 w-8 ${getVarianceColor(timeVariance)}`} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Projected Total</p>
                <p className="text-2xl font-bold text-blue-600">{formatCurrency(projected.totalCost)}</p>
                <p className="text-xs text-muted-foreground">{projected.duration} years</p>
              </div>
              <Calendar className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Actual Total</p>
                <p className="text-2xl font-bold text-orange-600">{formatCurrency(actual.totalCost)}</p>
                <p className="text-xs text-muted-foreground">{actual.duration} years</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Cost Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="h-5 w-5" />
              Cost Breakdown Comparison
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Land Cost */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-medium">Land Cost</h4>
                <div className="text-right">
                  <p className="font-semibold">{formatCurrency(actual.landCost)}</p>
                  <p className="text-xs text-muted-foreground">vs {formatCurrency(projected.landCost)}</p>
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span>Projected</span>
                  <span>{formatCurrency(projected.landCost)}</span>
                </div>
                <Progress value={100} className="h-2 bg-blue-100">
                  <div className="h-full bg-blue-500 rounded-full" style={{ width: "100%" }} />
                </Progress>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span>Actual</span>
                  <span className={getVarianceColor(actual.landCost - projected.landCost)}>
                    {formatCurrency(actual.landCost)}
                  </span>
                </div>
                <Progress
                  value={Math.min((actual.landCost / projected.landCost) * 100, 150)}
                  className="h-2 bg-gray-100"
                >
                  <div
                    className={`h-full rounded-full ${
                      actual.landCost > projected.landCost
                        ? "bg-red-500"
                        : actual.landCost < projected.landCost
                          ? "bg-green-500"
                          : "bg-blue-500"
                    }`}
                    style={{ width: `${Math.min((actual.landCost / projected.landCost) * 100, 150)}%` }}
                  />
                </Progress>
              </div>
              {actual.landCost !== projected.landCost && (
                <div className={`text-xs ${getVarianceColor(actual.landCost - projected.landCost)}`}>
                  {actual.landCost > projected.landCost ? "+" : ""}
                  {formatCurrency(actual.landCost - projected.landCost)} variance
                </div>
              )}
            </div>

            {/* Construction Cost */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-medium">Construction Cost</h4>
                <div className="text-right">
                  <p className="font-semibold">{formatCurrency(actual.constructionCost)}</p>
                  <p className="text-xs text-muted-foreground">vs {formatCurrency(projected.constructionCost)}</p>
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span>Projected</span>
                  <span>{formatCurrency(projected.constructionCost)}</span>
                </div>
                <Progress value={100} className="h-2 bg-blue-100">
                  <div className="h-full bg-blue-500 rounded-full" style={{ width: "100%" }} />
                </Progress>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span>Actual</span>
                  <span className={getVarianceColor(actual.constructionCost - projected.constructionCost)}>
                    {formatCurrency(actual.constructionCost)}
                  </span>
                </div>
                <Progress
                  value={Math.min((actual.constructionCost / projected.constructionCost) * 100, 150)}
                  className="h-2 bg-gray-100"
                >
                  <div
                    className={`h-full rounded-full ${
                      actual.constructionCost > projected.constructionCost
                        ? "bg-red-500"
                        : actual.constructionCost < projected.constructionCost
                          ? "bg-green-500"
                          : "bg-blue-500"
                    }`}
                    style={{ width: `${Math.min((actual.constructionCost / projected.constructionCost) * 100, 150)}%` }}
                  />
                </Progress>
              </div>
              {actual.constructionCost !== projected.constructionCost && (
                <div className={`text-xs ${getVarianceColor(actual.constructionCost - projected.constructionCost)}`}>
                  {actual.constructionCost > projected.constructionCost ? "+" : ""}
                  {formatCurrency(actual.constructionCost - projected.constructionCost)} variance
                </div>
              )}
            </div>

            {/* Total Cost Summary */}
            <div className="pt-4 border-t space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold">Total Project Cost</h4>
                <div className="text-right">
                  <p className={`text-lg font-bold ${getVarianceColor(costVariance)}`}>
                    {formatCurrency(actual.totalCost)}
                  </p>
                  <p className="text-xs text-muted-foreground">vs {formatCurrency(projected.totalCost)}</p>
                </div>
              </div>
              {costVariance !== 0 && (
                <div className={`text-sm font-medium ${getVarianceColor(costVariance)}`}>
                  {costVariance > 0 ? "+" : ""}
                  {formatCurrency(costVariance)} ({costVariancePercent >= 0 ? "+" : ""}
                  {costVariancePercent.toFixed(1)}%)
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Timeline Comparison */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Timeline Comparison
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Duration Comparison */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-medium">Project Duration</h4>
                <div className="text-right">
                  <p className="font-semibold">{actual.duration} years</p>
                  <p className="text-xs text-muted-foreground">vs {projected.duration} years</p>
                </div>
              </div>

              {/* Visual Timeline */}
              <div className="space-y-3">
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span>Projected Timeline</span>
                    <span>{projected.duration} years</span>
                  </div>
                  <div className="h-4 bg-blue-100 rounded-full relative">
                    <div className="h-full bg-blue-500 rounded-full" style={{ width: "100%" }} />
                    <span className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white">
                      {projected.duration} years
                    </span>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span>Actual Timeline</span>
                    <span className={getVarianceColor(timeVariance)}>{actual.duration} years</span>
                  </div>
                  <div className="h-4 bg-gray-100 rounded-full relative">
                    <div
                      className={`h-full rounded-full ${
                        actual.duration > projected.duration
                          ? "bg-red-500"
                          : actual.duration < projected.duration
                            ? "bg-green-500"
                            : "bg-blue-500"
                      }`}
                      style={{ width: `${Math.min((actual.duration / projected.duration) * 100, 150)}%` }}
                    />
                    <span className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white">
                      {actual.duration} years
                    </span>
                  </div>
                </div>
              </div>

              {timeVariance !== 0 && (
                <div className={`text-sm font-medium ${getVarianceColor(timeVariance)}`}>
                  {timeVariance > 0 ? "+" : ""}
                  {timeVariance} year{Math.abs(timeVariance) !== 1 ? "s" : ""} ({timeVariancePercent >= 0 ? "+" : ""}
                  {timeVariancePercent.toFixed(1)}%)
                </div>
              )}
            </div>

            {/* Impact Analysis */}
            <div className="pt-4 border-t space-y-3">
              <h4 className="font-semibold">Impact Analysis</h4>
              <div className="space-y-2 text-sm">
                {costVariance > 0 && (
                  <div className="flex items-start gap-2 text-red-600">
                    <AlertTriangle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                    <span>Cost overrun of {formatCurrency(costVariance)} may impact project profitability</span>
                  </div>
                )}
                {timeVariance > 0 && (
                  <div className="flex items-start gap-2 text-red-600">
                    <Clock className="h-4 w-4 mt-0.5 flex-shrink-0" />
                    <span>
                      Timeline delay of {timeVariance} year{Math.abs(timeVariance) !== 1 ? "s" : ""} may affect ROI
                      calculations
                    </span>
                  </div>
                )}
                {costVariance < 0 && (
                  <div className="flex items-start gap-2 text-green-600">
                    <CheckCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                    <span>Cost savings of {formatCurrency(Math.abs(costVariance))} improve project margins</span>
                  </div>
                )}
                {timeVariance < 0 && (
                  <div className="flex items-start gap-2 text-green-600">
                    <CheckCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                    <span>
                      Early completion by {Math.abs(timeVariance)} year{Math.abs(timeVariance) !== 1 ? "s" : ""}{" "}
                      accelerates returns
                    </span>
                  </div>
                )}
                {costVariance === 0 && timeVariance === 0 && (
                  <div className="flex items-start gap-2 text-blue-600">
                    <CheckCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                    <span>Project delivered exactly as planned - excellent execution</span>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
