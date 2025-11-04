export interface CashFlowEntry {
  id: string
  projectId: string
  month: number
  year: number
  cashIn: number
  cashOut: number
  netCashFlow: number
  category: string
  description: string
  isActual: boolean // true for actual, false for projected
  createdAt: string
}

export interface FinancialKPI {
  id: string
  projectId: string
  period: string // "monthly" | "quarterly" | "yearly"
  roi: number
  irr: number
  cashOnCashReturn: number
  totalReturn: number
  occupancyRate: number
  netOperatingIncome: number
  capRate: number
  debtServiceCoverageRatio: number
  calculatedAt: string
}

export interface InvestmentPerformance {
  projectId: string
  totalInvested: number
  currentValue: number
  totalReturns: number
  unrealizedGains: number
  realizedGains: number
  dividendsReceived: number
  performanceMetrics: {
    ytdReturn: number
    oneYearReturn: number
    threeYearReturn: number
    inceptionReturn: number
    volatility: number
    sharpeRatio: number
  }
}

export interface BudgetItem {
  id: string
  projectId: string
  category: string
  subcategory: string
  budgetedAmount: number
  actualAmount: number
  variance: number
  variancePercent: number
  period: string
  notes: string
}

export interface FinancialAlert {
  id: string
  projectId: string
  type: "budget_overrun" | "cash_flow_negative" | "performance_below_target" | "milestone_payment_due"
  severity: "low" | "medium" | "high" | "critical"
  title: string
  description: string
  threshold: number
  currentValue: number
  createdAt: string
  resolvedAt?: string
}

export interface PortfolioSummary {
  totalInvestments: number
  totalValue: number
  totalReturns: number
  averageROI: number
  portfolioIRR: number
  activeProjects: number
  completedProjects: number
  totalCashFlow: number
  monthlyIncome: number
  monthlyExpenses: number
}
