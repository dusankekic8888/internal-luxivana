export interface VarianceResult {
  variance: number
  variancePercentage: number
  isOverrun: boolean
  isOnTarget: boolean
  status: "over" | "under" | "on-target"
}

/**
 * Calculate variance between projected and actual values
 */
export function calculateVariance(projected: number, actual: number, tolerancePercentage: number = 1): VarianceResult {
  const variance = actual - projected
  const variancePercentage = projected !== 0 ? (variance / projected) * 100 : 0
  const isOverrun = variance > 0
  const isOnTarget = Math.abs(variancePercentage) <= tolerancePercentage

  let status: "over" | "under" | "on-target"
  if (isOnTarget) {
    status = "on-target"
  } else if (isOverrun) {
    status = "over"
  } else {
    status = "under"
  }

  return {
    variance,
    variancePercentage,
    isOverrun,
    isOnTarget,
    status
  }
}

/**
 * Format currency values with proper locale string
 */
export function formatCurrency(value: number, locale: string = 'en-US', currency: string = 'USD'): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(value)
}

/**
 * Format percentage with sign and proper decimal places
 */
export function formatPercentage(value: number, decimals: number = 1): string {
  const sign = value >= 0 ? '+' : ''
  return `${sign}${value.toFixed(decimals)}%`
}

/**
 * Format duration values (years/months)
 */
export function formatDuration(value: number, unit: 'years' | 'months'): string {
  const unitLabel = unit === 'years' 
    ? (value === 1 ? 'year' : 'years')
    : (value === 1 ? 'month' : 'months')
  
  return `${value} ${unitLabel}`
}

/**
 * Get variance color class based on type and status
 */
export function getVarianceColorClass(variance: VarianceResult, type: 'cost' | 'time'): string {
  if (variance.isOnTarget) {
    return 'text-green-600'
  }
  
  // For cost: over = bad (red), under = good (green)
  // For time: over = bad (red), under = good (green)
  if (variance.isOverrun) {
    return 'text-red-600'
  } else {
    return 'text-green-600'
  }
}

/**
 * Get badge variant for variance status
 */
export function getVarianceBadgeVariant(variance: VarianceResult): "default" | "destructive" | "secondary" {
  if (variance.isOnTarget) {
    return 'secondary'
  }
  
  return variance.isOverrun ? 'destructive' : 'default'
}

/**
 * Generate variance summary text
 */
export function getVarianceSummary(variance: VarianceResult, type: 'cost' | 'time', value: number): string {
  const absValue = Math.abs(value)
  const formattedValue = type === 'cost' ? formatCurrency(absValue) : formatDuration(absValue, 'years')
  
  if (variance.isOnTarget) {
    return `On target (within ${variance.variancePercentage.toFixed(1)}%)`
  }
  
  if (type === 'cost') {
    return variance.isOverrun 
      ? `Over budget by ${formattedValue} (${formatPercentage(variance.variancePercentage)})`
      : `Under budget by ${formattedValue} (${formatPercentage(Math.abs(variance.variancePercentage))})`
  } else {
    return variance.isOverrun
      ? `Delayed by ${formattedValue} (${formatPercentage(variance.variancePercentage)})`
      : `Ahead by ${formattedValue} (${formatPercentage(Math.abs(variance.variancePercentage))})`
  }
}

/**
 * Calculate project health score based on cost and time variances
 */
export function calculateProjectHealthScore(
  costVariance: VarianceResult,
  timeVariance: VarianceResult,
  costWeight: number = 0.6,
  timeWeight: number = 0.4
): { score: number; grade: 'A' | 'B' | 'C' | 'D' | 'F'; description: string } {
  // Score calculation (0-100)
  const costScore = costVariance.isOnTarget ? 100 : Math.max(0, 100 - Math.abs(costVariance.variancePercentage) * 2)
  const timeScore = timeVariance.isOnTarget ? 100 : Math.max(0, 100 - Math.abs(timeVariance.variancePercentage) * 2)
  
  const weightedScore = (costScore * costWeight) + (timeScore * timeWeight)
  
  let grade: 'A' | 'B' | 'C' | 'D' | 'F'
  let description: string
  
  if (weightedScore >= 90) {
    grade = 'A'
    description = 'Excellent performance - on track'
  } else if (weightedScore >= 80) {
    grade = 'B'
    description = 'Good performance - minor variances'
  } else if (weightedScore >= 70) {
    grade = 'C'
    description = 'Acceptable performance - some concerns'
  } else if (weightedScore >= 60) {
    grade = 'D'
    description = 'Poor performance - significant variances'
  } else {
    grade = 'F'
    description = 'Critical performance issues'
  }
  
  return {
    score: Math.round(weightedScore),
    grade,
    description
  }
}