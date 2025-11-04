// Enhanced Hardy St Duplex Sample Data for Investor Dashboard
// This file contains comprehensive sample data showing how investors would see project information

export const hardyStProjectInvestorData = {
  // Basic Project Information
  id: "proj-004",
  name: "25 Hardy St Duplex",
  type: "Residential Development",
  status: "Active",
  progress: 68,
  
  // Investment Summary
  investment: {
    totalProjectValue: 2850000,
    yourInvestment: 150000, // Sample investor amount
    ownershipPercentage: 5.3, // $150k / $2.85M
    expectedReturn: 22.5, // IRR %
    projectedPayout: 337500, // $150k * 2.25 multiplier
    investmentDate: "2023-03-15",
    maturityDate: "2027-07-01"
  },

  // Recent Project Updates (What investors see)
  recentUpdates: [
    {
      id: "update-001",
      date: "2024-10-05",
      title: "Construction Milestone Update - October 2024",
      type: "Progress Report",
      author: "Sarah Property Manager",
      summary: "Structural work nearing completion, interior fit-out preparations underway",
      keyPoints: [
        "Structural framework 85% complete - ahead of schedule",
        "Roof installation completed with premium weather sealing",
        "Electrical rough-in completed for both units",
        "Plumbing infrastructure 90% installed",
        "Site security enhanced with new fencing and lighting"
      ],
      financialUpdate: {
        budgetUtilized: 68,
        currentSpend: 2006000,
        budgetRemaining: 944000,
        forecastAccuracy: "On track"
      },
      nextMilestones: [
        "Interior drywall installation - Starting October 15",
        "Kitchen and bathroom fit-out - December 2024",
        "Final finishes and fixtures - March 2025"
      ],
      images: [
        "exterior-progress-oct-2024.jpg",
        "interior-framing-unit-a.jpg", 
        "interior-framing-unit-b.jpg"
      ]
    },
    {
      id: "update-002", 
      date: "2024-09-15",
      title: "September Progress Report & Market Update",
      type: "Monthly Report",
      author: "Sarah Property Manager",
      summary: "Strong progress on structural elements, positive market conditions for luxury duplexes",
      keyPoints: [
        "Foundation work completed on schedule",
        "Steel framework installation 75% complete",
        "Local council inspections passed with commendations",
        "South Yarra luxury market up 8% year-over-year"
      ],
      financialUpdate: {
        budgetUtilized: 55,
        currentSpend: 1622500,
        budgetRemaining: 1327500,
        forecastAccuracy: "Slightly over budget due to premium materials"
      },
      marketInsights: {
        comparablesSales: [
          { address: "23 Hardy St", soldPrice: 2280000, soldDate: "Aug 2024" },
          { address: "15 Claremont St", soldPrice: 2450000, soldDate: "Sep 2024" }
        ],
        marketTrend: "Strong demand for luxury duplexes in South Yarra"
      }
    },
    {
      id: "update-003",
      date: "2024-08-20", 
      title: "Plumbing Emergency Response & Resolution",
      type: "Incident Report",
      author: "Sarah Property Manager",
      summary: "Quick response to plumbing issue, minimal impact on timeline and budget",
      keyPoints: [
        "Minor leak detected in Unit A bathroom during inspection",
        "Emergency contractor responded within 2 hours",
        "Issue resolved with upgraded plumbing fixtures",
        "Additional waterproofing installed as precaution"
      ],
      financialUpdate: {
        incidentCost: 12500,
        coveredByContingency: true,
        timelineImpact: "2 days delay - recovered through schedule optimization",
        budgetImpact: "Minimal - within contingency allocation"
      },
      lessons: [
        "Enhanced quality control procedures implemented",
        "Preventive maintenance schedule updated",
        "Contractor performance review completed"
      ]
    }
  ],

  // Financial Performance (Investor View)
  financialPerformance: {
    currentValuation: 3250000, // Current market valuation
    equityGrowth: {
      initial: 150000,
      current: 165000, // 10% appreciation so far
      projected: 337500 // At completion
    },
    cashFlowProjections: [
      { period: "2024 Q4", projected: 0, actual: 0, description: "Construction phase" },
      { period: "2025 Q1", projected: 0, actual: 0, description: "Construction phase" },
      { period: "2025 Q2", projected: 0, actual: 0, description: "Completion phase" },
      { period: "2025 Q3", projected: 75000, description: "Unit A pre-sale" },
      { period: "2025 Q4", projected: 262500, description: "Final distribution" }
    ],
    keyMetrics: {
      roiToDate: 10.0, // 10% appreciation
      projectedTotalROI: 125.0, // 125% total return
      annualizedReturn: 22.5,
      paybackPeriod: "2.5 years",
      riskAdjustedReturn: 18.2
    }
  },

  // Event Timeline (What affects investors)
  events: [
    {
      id: "evt-001",
      date: "2024-10-08",
      title: "Plumbing Emergency - Unit A", 
      type: "Operational Issue",
      status: "Resolved",
      severity: "Medium",
      investorImpact: "Minimal",
      description: "Water leak detected and resolved quickly with enhanced fixtures",
      financialImpact: {
        cost: 12500,
        source: "Contingency fund",
        timelineDelay: "2 days",
        recoveryAction: "Schedule optimization"
      },
      resolution: "Premium waterproofing installed, upgraded plumbing fixtures"
    },
    {
      id: "evt-002",
      date: "2024-10-05",
      title: "Garden Landscaping Completion",
      type: "Milestone Achievement", 
      status: "Completed",
      severity: "Low",
      investorImpact: "Positive",
      description: "Front garden completed ahead of schedule with drought-resistant design",
      financialImpact: {
        cost: 8500,
        savings: 1500, // Under budget
        timelineBonus: "2 days ahead",
        valueAdd: "Enhanced curb appeal increases sale value by est. $15,000"
      },
      achievements: "Sustainable design, water-efficient irrigation, premium plantings"
    },
    {
      id: "evt-003",
      date: "2024-09-28",
      title: "Council Final Inspection Approval",
      type: "Regulatory Milestone",
      status: "Completed", 
      severity: "Low",
      investorImpact: "Very Positive",
      description: "Final building approval received with commendations",
      significance: "Removes regulatory risk, confirms premium construction quality",
      nextSteps: "Proceed to interior fit-out phase with confidence"
    }
  ],

  // Investor Communication & Transparency
  investorCommunications: {
    updateFrequency: "Monthly detailed reports + ad-hoc incident updates",
    communicationChannels: [
      "Email updates with photos and progress reports",
      "Quarterly investor video calls", 
      "Online dashboard with real-time metrics",
      "Property site visit opportunities"
    ],
    documentAccess: [
      "Monthly financial statements",
      "Construction progress photos",
      "Contractor reports and invoices", 
      "Market analysis and comparable sales",
      "Legal and compliance documentation"
    ]
  },

  // Market Position & Exit Strategy
  marketPosition: {
    currentMarketValue: 4200000, // Based on recent comparables
    projectedSaleValue: 4700000, // Conservative estimate
    marketTrends: {
      southYarraLuxury: "+8% YoY",
      duplexPremium: "+12% vs apartments", 
      demandIndicators: "High - multiple pre-sale enquiries"
    },
    exitStrategy: {
      timeline: "Q3 2025 (completion + 3 months)",
      strategy: "Individual unit sales for maximum value",
      presaleActivity: "3 serious enquiries for Unit A",
      marketingPlan: "Premium real estate agent, targeted marketing campaign"
    }
  },

  // Risk Management (Investor Perspective)
  riskManagement: {
    identifiedRisks: [
      {
        risk: "Construction cost overruns",
        likelihood: "Low",
        impact: "Medium", 
        mitigation: "Fixed-price contracts with reputable contractors",
        status: "Managed - currently within 3.5% of budget"
      },
      {
        risk: "Market downturn affecting sale prices",
        likelihood: "Medium",
        impact: "High",
        mitigation: "Conservative valuation models, strong pre-sale interest",
        status: "Monitored - market remains strong"
      },
      {
        risk: "Construction delays",
        likelihood: "Low",
        impact: "Medium",
        mitigation: "Buffer time built into schedule, experienced contractors",
        status: "On track - 2% ahead of schedule"
      }
    ],
    contingencyFunds: {
      allocated: 150000,
      used: 12500,
      remaining: 137500,
      utilizationRate: "8.3% - well within normal range"
    }
  },

  // Performance Benchmarks
  benchmarks: {
    industryComparison: {
      averageResidentialIRR: 15.2,
      projectIRR: 22.5,
      outperformance: "+7.3 percentage points"
    },
    timelinePerformance: {
      plannedDuration: 30,
      currentProjection: 32,
      variance: "+6.7% (within acceptable range)"
    },
    budgetPerformance: {
      originalBudget: 2850000,
      currentBudget: 2850000,
      variance: "+3.5% (within contingency)"
    }
  }
}

// Sample investor dashboard metrics
export const investorDashboardMetrics = {
  portfolioOverview: {
    totalInvested: 150000,
    currentValue: 165000,
    unrealizedGain: 15000,
    projectedFinalValue: 337500,
    expectedTotalReturn: 187500
  },
  
  projectStatus: {
    phase: "Active Construction",
    completionPercent: 68,
    timeRemaining: "8 months (estimated)",
    nextMajorMilestone: "Interior Fit-out Completion",
    riskLevel: "Low"
  },

  recentActivity: [
    "October Progress Report received - on track",
    "Plumbing issue resolved with minimal impact",
    "Garden landscaping completed ahead of schedule",
    "Council approval received with commendations"
  ]
}

export default { hardyStProjectInvestorData, investorDashboardMetrics }