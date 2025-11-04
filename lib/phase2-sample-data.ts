// Phase 2 - Sample Project Data
import type { Project, DeveloperProfile, ProjectPhase, ProjectAlert, ProjectStats } from './phase2-types'

// Sample Developer Profiles
export const sampleDevelopers: DeveloperProfile[] = [
  {
    id: "dev_001",
    name: "Michael Johnson",
    email: "michael.johnson@premiumdev.com",
    company: "Premium Development Group",
    phone: "+1-555-0123",
    credentials: {
      licenses: ["California General Contractor License", "Real Estate Development License"],
      certifications: ["LEED AP BD+C", "Project Management Professional (PMP)"],
      experience: "15+ years in luxury residential and commercial development",
      rating: 4.8,
      completedProjects: 25,
      totalValueDelivered: 750000000
    },
    createdAt: "2023-01-15T00:00:00Z",
    updatedAt: "2024-10-01T00:00:00Z"
  },
  {
    id: "dev_002", 
    name: "Sarah Chen",
    email: "sarah.chen@innovativespaces.com",
    company: "Innovative Spaces LLC",
    phone: "+1-555-0456",
    credentials: {
      licenses: ["New York General Contractor License", "Architectural License"],
      certifications: ["LEED Gold Specialist", "Green Building Certification"],
      experience: "12+ years in sustainable urban development",
      rating: 4.6,
      completedProjects: 18,
      totalValueDelivered: 420000000
    },
    createdAt: "2023-03-20T00:00:00Z",
    updatedAt: "2024-09-28T00:00:00Z"
  },
  {
    id: "dev_003",
    name: "Robert Martinez",
    email: "robert.martinez@coastalproperties.com", 
    company: "Coastal Properties Development",
    phone: "+1-555-0789",
    credentials: {
      licenses: ["Florida General Contractor License", "Marine Construction License"],
      certifications: ["Waterfront Development Specialist", "Environmental Impact Assessment"],
      experience: "20+ years in coastal and marine development",
      rating: 4.9,
      completedProjects: 32,
      totalValueDelivered: 1200000000
    },
    createdAt: "2022-11-10T00:00:00Z",
    updatedAt: "2024-10-05T00:00:00Z"
  }
]

// Sample Projects
export const sampleProjects: Project[] = [
  {
    id: "proj_001",
    title: "Azure Heights Luxury Residences",
    description: "A premium 45-unit residential tower featuring panoramic city views, resort-style amenities, and sustainable design elements in the heart of downtown San Francisco.",
    location: {
      address: "1250 Mission Street",
      city: "San Francisco",
      state: "California", 
      country: "United States",
      zipCode: "94103"
    },
    type: "residential",
    developerId: "dev_001",
    developer: sampleDevelopers[0],
    
    basics: {
      projectSize: "450,000 sq ft",
      estimatedUnits: 45,
      expectedCompletion: "2027-08-30",
      images: [
        "/images/azure-heights-1.jpg",
        "/images/azure-heights-2.jpg", 
        "/images/azure-heights-3.jpg"
      ],
      videos: ["/videos/azure-heights-flythrough.mp4"],
      documents: [
        "/docs/azure-heights-architectural-plans.pdf",
        "/docs/azure-heights-environmental-impact.pdf"
      ]
    },

    fundingStructure: {
      totalProjectCost: 85000000,
      developerEquityPct: 25,
      bankFinancingPct: 55,
      externalCapitalPct: 20,
      totalRaiseTarget: 17000000,
      minInvestment: 100000,
      maxInvestment: 2000000,
      fundingDeadline: "2025-03-15"
    },

    financials: {
      estimatedCosts: {
        landAcquisition: 25000000,
        construction: 45000000,
        softCosts: 10000000,
        contingency: 5000000,
        total: 85000000
      },
      projectedReturns: {
        grossRevenue: 120000000,
        netRevenue: 105000000,
        irr: 22.5,
        moic: 2.4,
        cashOnCashReturn: 18.7
      },
      cashFlow: [
        { year: 1, revenue: 0, expenses: 15000000, netCashFlow: -15000000 },
        { year: 2, revenue: 0, expenses: 35000000, netCashFlow: -35000000 },
        { year: 3, revenue: 25000000, expenses: 25000000, netCashFlow: 0 },
        { year: 4, revenue: 95000000, expenses: 30000000, netCashFlow: 65000000 }
      ],
      operatingCosts: [
        { category: "Property Management", monthlyAmount: 15000, annualAmount: 180000 },
        { category: "Maintenance & Repairs", monthlyAmount: 8000, annualAmount: 96000 },
        { category: "Insurance", monthlyAmount: 5000, annualAmount: 60000 },
        { category: "Utilities", monthlyAmount: 12000, annualAmount: 144000 }
      ],
      rentalYield: 6.8
    },

    terms: {
      investmentType: "equity",
      lockInPeriod: 36,
      projectedHoldPeriod: 48,
      exitStrategy: "Sale to institutional buyer or REIT acquisition",
      distributionSchedule: "Quarterly distributions starting year 3",
      managementFee: 2.0,
      performanceFee: 20.0,
      investorRights: [
        "Quarterly financial reporting",
        "Annual investor meetings",
        "Pre-sale approval rights",
        "Information rights on major decisions"
      ]
    },

    timeline: {
      phases: [
        {
          id: "phase_001_001",
          projectId: "proj_001",
          name: "Pre-Development & Permits",
          description: "Secure all necessary permits, finalize architectural plans, and complete pre-development activities",
          startDate: "2024-11-01",
          endDate: "2025-04-30",
          estimatedCost: 3000000,
          status: "pending_admin_approval",
          dependencies: [],
          deliverables: ["Building permits", "Architectural plans", "Environmental clearance"],
          progressPct: 0,
          adminNotes: "",
          createdAt: "2024-10-07T00:00:00Z",
          updatedAt: "2024-10-07T00:00:00Z"
        },
        {
          id: "phase_001_002", 
          projectId: "proj_001",
          name: "Site Preparation & Foundation",
          description: "Site clearing, excavation, and foundation construction",
          startDate: "2025-05-01",
          endDate: "2025-09-30",
          estimatedCost: 12000000,
          status: "draft",
          dependencies: ["phase_001_001"],
          deliverables: ["Site preparation complete", "Foundation poured", "Utility connections"],
          progressPct: 0,
          adminNotes: "",
          createdAt: "2024-10-07T00:00:00Z",
          updatedAt: "2024-10-07T00:00:00Z"
        },
        {
          id: "phase_001_003",
          projectId: "proj_001", 
          name: "Structural Construction",
          description: "Main building structure, framing, and core systems installation",
          startDate: "2025-10-01",
          endDate: "2026-08-31",
          estimatedCost: 35000000,
          status: "draft",
          dependencies: ["phase_001_002"],
          deliverables: ["Structural frame complete", "Roof installation", "Core systems"],
          progressPct: 0,
          adminNotes: "",
          createdAt: "2024-10-07T00:00:00Z",
          updatedAt: "2024-10-07T00:00:00Z"
        }
      ],
      keyDates: [
        { name: "Groundbreaking Ceremony", date: "2025-05-15", status: "upcoming" },
        { name: "Topping Out", date: "2026-06-01", status: "upcoming" },
        { name: "First Unit Delivery", date: "2027-06-01", status: "upcoming" },
        { name: "Project Completion", date: "2027-08-30", status: "upcoming" }
      ]
    },

    status: "active",
    adminNotes: "Project approved and under construction - active property management required",
    approvedAt: "2024-09-15T00:00:00Z",
    approvedBy: "admin_001",
    
    createdAt: "2024-10-01T00:00:00Z",
    updatedAt: "2024-10-07T00:00:00Z",
    viewCount: 147,
    favoriteCount: 23,
    
    isReadyForInvestment: false,
    investmentOpenDate: undefined
  },

  {
    id: "proj_002",
    title: "GreenTech Innovation Campus",
    description: "A cutting-edge 200,000 sq ft mixed-use development featuring Class A office space, retail, and co-working facilities designed for technology companies with LEED Platinum certification.",
    location: {
      address: "2500 Technology Drive",
      city: "Austin",
      state: "Texas",
      country: "United States", 
      zipCode: "78759"
    },
    type: "commercial",
    developerId: "dev_002",
    developer: sampleDevelopers[1],
    
    basics: {
      projectSize: "200,000 sq ft",
      estimatedUnits: 0,
      expectedCompletion: "2026-12-31",
      images: [
        "/images/greentech-campus-1.jpg",
        "/images/greentech-campus-2.jpg"
      ],
      videos: ["/videos/greentech-campus-walkthrough.mp4"],
      documents: [
        "/docs/greentech-campus-sustainability-report.pdf",
        "/docs/greentech-campus-tenant-analysis.pdf"
      ]
    },

    fundingStructure: {
      totalProjectCost: 65000000,
      developerEquityPct: 30,
      bankFinancingPct: 50,
      externalCapitalPct: 20,
      totalRaiseTarget: 13000000,
      minInvestment: 250000,
      maxInvestment: 3000000,
      fundingDeadline: "2025-01-31"
    },

    financials: {
      estimatedCosts: {
        landAcquisition: 15000000,
        construction: 38000000,
        softCosts: 8000000,
        contingency: 4000000,
        total: 65000000
      },
      projectedReturns: {
        grossRevenue: 85000000,
        netRevenue: 74000000,
        irr: 19.2,
        moic: 2.1,
        cashOnCashReturn: 16.5
      },
      cashFlow: [
        { year: 1, revenue: 0, expenses: 12000000, netCashFlow: -12000000 },
        { year: 2, revenue: 8000000, expenses: 35000000, netCashFlow: -27000000 },
        { year: 3, revenue: 18000000, expenses: 15000000, netCashFlow: 3000000 },
        { year: 4, revenue: 22000000, expenses: 16000000, netCashFlow: 6000000 }
      ],
      operatingCosts: [
        { category: "Property Management", monthlyAmount: 25000, annualAmount: 300000 },
        { category: "Maintenance & Utilities", monthlyAmount: 18000, annualAmount: 216000 },
        { category: "Security & Landscaping", monthlyAmount: 8000, annualAmount: 96000 },
        { category: "Insurance & Taxes", monthlyAmount: 12000, annualAmount: 144000 }
      ],
      rentalYield: 7.2
    },

    terms: {
      investmentType: "preferred_equity",
      lockInPeriod: 42,
      projectedHoldPeriod: 60,
      exitStrategy: "Stabilized asset sale to institutional investor",
      distributionSchedule: "Monthly distributions starting year 3",
      managementFee: 1.5,
      performanceFee: 15.0,
      investorRights: [
        "Monthly financial statements",
        "Quarterly investor calls",
        "Major decision voting rights",
        "First right of refusal on additional investment opportunities"
      ]
    },

    timeline: {
      phases: [
        {
          id: "phase_002_001",
          projectId: "proj_002",
          name: "Design Development & Permitting",
          description: "Complete design development, secure permits, and finalize contractor selection",
          startDate: "2025-02-01",
          endDate: "2025-06-30",
          estimatedCost: 2500000,
          status: "approved",
          dependencies: [],
          deliverables: ["Final design documents", "Building permits", "GC contract"],
          progressPct: 85,
          adminNotes: "Excellent progress on sustainable design elements",
          approvedAt: "2024-09-15T00:00:00Z",
          approvedBy: "admin_001",
          createdAt: "2024-09-01T00:00:00Z",
          updatedAt: "2024-10-01T00:00:00Z"
        }
      ],
      keyDates: [
        { name: "Permit Approval", date: "2025-06-15", status: "upcoming" },
        { name: "Construction Start", date: "2025-07-01", status: "upcoming" },
        { name: "Phase 1 Completion", date: "2026-06-30", status: "upcoming" },
        { name: "Grand Opening", date: "2026-12-31", status: "upcoming" }
      ]
    },

    status: "approved",
    adminNotes: "Approved for investment phase - strong environmental credentials and tenant pipeline",
    approvedAt: "2024-09-20T00:00:00Z", 
    approvedBy: "admin_001",
    
    createdAt: "2024-08-15T00:00:00Z",
    updatedAt: "2024-10-01T00:00:00Z",
    viewCount: 289,
    favoriteCount: 47,
    
    isReadyForInvestment: true,
    investmentOpenDate: "2024-10-15T00:00:00Z"
  },

  {
    id: "proj_003",
    title: "Marina Bay Luxury Resort",
    description: "An exclusive 150-room luxury resort and marina featuring world-class amenities, private yacht slips, and premium dining experiences on the Florida coastline.",
    location: {
      address: "1 Ocean Boulevard",
      city: "Key Biscayne", 
      state: "Florida",
      country: "United States",
      zipCode: "33149"
    },
    type: "hospitality",
    developerId: "dev_003",
    developer: sampleDevelopers[2],
    
    basics: {
      projectSize: "850,000 sq ft",
      estimatedUnits: 150,
      expectedCompletion: "2028-05-31",
      images: [
        "/images/marina-bay-1.jpg",
        "/images/marina-bay-2.jpg",
        "/images/marina-bay-3.jpg",
        "/images/marina-bay-4.jpg"
      ],
      videos: [
        "/videos/marina-bay-aerial.mp4",
        "/videos/marina-bay-amenities.mp4"
      ],
      documents: [
        "/docs/marina-bay-feasibility-study.pdf",
        "/docs/marina-bay-environmental-assessment.pdf",
        "/docs/marina-bay-market-analysis.pdf"
      ]
    },

    fundingStructure: {
      totalProjectCost: 180000000,
      developerEquityPct: 20,
      bankFinancingPct: 60,
      externalCapitalPct: 20,
      totalRaiseTarget: 36000000,
      minInvestment: 500000,
      maxInvestment: 5000000,
      fundingDeadline: "2025-06-30"
    },

    financials: {
      estimatedCosts: {
        landAcquisition: 45000000,
        construction: 110000000,
        softCosts: 18000000,
        contingency: 7000000,
        total: 180000000
      },
      projectedReturns: {
        grossRevenue: 285000000,
        netRevenue: 245000000,
        irr: 24.8,
        moic: 2.8,
        cashOnCashReturn: 21.3
      },
      cashFlow: [
        { year: 1, revenue: 0, expenses: 25000000, netCashFlow: -25000000 },
        { year: 2, revenue: 0, expenses: 65000000, netCashFlow: -65000000 },
        { year: 3, revenue: 15000000, expenses: 70000000, netCashFlow: -55000000 },
        { year: 4, revenue: 85000000, expenses: 45000000, netCashFlow: 40000000 },
        { year: 5, revenue: 95000000, expenses: 48000000, netCashFlow: 47000000 }
      ],
      operatingCosts: [
        { category: "Hotel Operations", monthlyAmount: 450000, annualAmount: 5400000 },
        { category: "Marina Operations", monthlyAmount: 120000, annualAmount: 1440000 },
        { category: "Food & Beverage", monthlyAmount: 280000, annualAmount: 3360000 },
        { category: "Maintenance & Utilities", monthlyAmount: 180000, annualAmount: 2160000 }
      ],
      rentalYield: 8.5
    },

    terms: {
      investmentType: "hybrid",
      lockInPeriod: 60,
      projectedHoldPeriod: 84,
      exitStrategy: "Sale to hospitality REIT or institutional operator",
      distributionSchedule: "Semi-annual distributions starting year 4",
      managementFee: 2.5,
      performanceFee: 25.0,
      investorRights: [
        "Quarterly financial and operational reports",
        "Annual investor site visits",
        "Approval rights on major capital expenditures",
        "Preferential booking rates and amenities"
      ]
    },

    timeline: {
      phases: [
        {
          id: "phase_003_001",
          projectId: "proj_003",
          name: "Environmental & Regulatory Approval",
          description: "Secure all environmental permits and coastal development approvals",
          startDate: "2024-12-01",
          endDate: "2025-08-31",
          estimatedCost: 4000000,
          status: "pending_admin_approval",
          dependencies: [],
          deliverables: ["Environmental permits", "Coastal development permit", "Marina license"],
          progressPct: 0,
          adminNotes: "",
          createdAt: "2024-10-05T00:00:00Z",
          updatedAt: "2024-10-07T00:00:00Z"
        }
      ],
      keyDates: [
        { name: "Environmental Approval", date: "2025-06-30", status: "upcoming" },
        { name: "Marina Construction Start", date: "2025-09-01", status: "upcoming" },
        { name: "Hotel Construction Start", date: "2026-01-01", status: "upcoming" },
        { name: "Soft Opening", date: "2028-03-01", status: "upcoming" }
      ]
    },

    status: "pending_admin_review",
    adminNotes: "Under review - environmental impact assessment in progress",
    approvedAt: undefined,
    approvedBy: undefined,
    
    createdAt: "2024-10-05T00:00:00Z",
    updatedAt: "2024-10-07T00:00:00Z",
    viewCount: 92,
    favoriteCount: 18,
    
    isReadyForInvestment: false,
    investmentOpenDate: undefined
  },

  {
    id: "proj_004",
    title: "Riverside Commons Residential",
    description: "A fully completed 80-unit residential complex with modern amenities, currently in operational phase with 95% occupancy and strong rental income performance.",
    location: {
      address: "850 Riverside Drive",
      city: "Portland",
      state: "Oregon",
      country: "United States",
      zipCode: "97210"
    },
    type: "residential",
    developerId: "dev_001",
    developer: sampleDevelopers[0],
    
    basics: {
      projectSize: "320,000 sq ft",
      estimatedUnits: 80,
      expectedCompletion: "2024-03-15",
      images: [
        "/images/riverside-commons-1.jpg",
        "/images/riverside-commons-2.jpg"
      ],
      videos: ["/videos/riverside-commons-tour.mp4"],
      documents: [
        "/docs/riverside-commons-occupancy-report.pdf",
        "/docs/riverside-commons-financial-performance.pdf"
      ]
    },

    fundingStructure: {
      totalProjectCost: 45000000,
      developerEquityPct: 25,
      bankFinancingPct: 60,
      externalCapitalPct: 15,
      totalRaiseTarget: 6750000,
      minInvestment: 75000,
      maxInvestment: 1500000,
      fundingDeadline: "2023-12-31"
    },

    financials: {
      estimatedCosts: {
        landAcquisition: 12000000,
        construction: 28000000,
        softCosts: 4000000,
        contingency: 1000000,
        total: 45000000
      },
      projectedReturns: {
        grossRevenue: 62000000,
        netRevenue: 54000000,
        irr: 19.8,
        moic: 2.2,
        cashOnCashReturn: 17.5
      },
      cashFlow: [
        { year: 1, revenue: 3200000, expenses: 1800000, netCashFlow: 1400000 },
        { year: 2, revenue: 3400000, expenses: 1900000, netCashFlow: 1500000 },
        { year: 3, revenue: 3600000, expenses: 2000000, netCashFlow: 1600000 }
      ],
      operatingCosts: [
        { category: "Property Management", monthlyAmount: 12000, annualAmount: 144000 },
        { category: "Maintenance & Repairs", monthlyAmount: 8500, annualAmount: 102000 },
        { category: "Insurance & Utilities", monthlyAmount: 6000, annualAmount: 72000 },
        { category: "Marketing & Leasing", monthlyAmount: 3000, annualAmount: 36000 }
      ],
      rentalYield: 7.8
    },

    terms: {
      investmentType: "equity",
      lockInPeriod: 60,
      projectedHoldPeriod: 84,
      exitStrategy: "Stabilized asset sale to institutional investor after 7 years",
      distributionSchedule: "Quarterly distributions to investors",
      managementFee: 2.0,
      performanceFee: 20.0,
      investorRights: [
        "Quarterly financial reports",
        "Annual investor meetings",
        "Monthly occupancy updates",
        "Maintenance and capital expenditure approvals"
      ]
    },

    timeline: {
      phases: [
        {
          id: "phase_004_001",
          projectId: "proj_004",
          name: "Operational Management Phase",
          description: "Ongoing property management, leasing, and maintenance operations",
          startDate: "2024-03-15",
          endDate: "2031-03-15",
          estimatedCost: 2500000,
          status: "in_progress",
          dependencies: [],
          deliverables: ["95%+ occupancy", "Quarterly distributions", "Annual financial reports"],
          progressPct: 85,
          adminNotes: "Excellent operational performance - exceeding targets",
          approvedAt: "2024-03-01T00:00:00Z",
          approvedBy: "admin_001",
          createdAt: "2024-03-01T00:00:00Z",
          updatedAt: "2024-10-01T00:00:00Z"
        }
      ],
      keyDates: [
        { name: "Project Completion", date: "2024-03-15", status: "completed" },
        { name: "Full Occupancy Achieved", date: "2024-06-30", status: "completed" },
        { name: "First Distribution", date: "2024-07-15", status: "completed" },
        { name: "Annual Review", date: "2025-03-15", status: "upcoming" }
      ]
    },

    status: "completed",
    adminNotes: "Successfully completed project - now in operational management phase",
    approvedAt: "2023-10-15T00:00:00Z",
    approvedBy: "admin_001",
    
    createdAt: "2023-06-01T00:00:00Z",
    updatedAt: "2024-10-01T00:00:00Z",
    viewCount: 432,
    favoriteCount: 67,
    
    isReadyForInvestment: false,
    investmentOpenDate: "2023-11-01T00:00:00Z"
  }
]

// Sample Project Alerts
export const sampleAlerts: ProjectAlert[] = [
  {
    id: "alert_001",
    type: "project_created",
    projectId: "proj_001",
    recipientId: "admin_001",
    recipientRole: "admin",
    title: "New Project Submitted for Review",
    message: "Azure Heights Luxury Residences has been submitted by Premium Development Group and requires admin review.",
    actionRequired: true,
    actionUrl: "/admin/projects/proj_001/review",
    readAt: undefined,
    createdAt: "2024-10-01T00:00:00Z"
  },
  {
    id: "alert_002", 
    type: "milestone_created",
    projectId: "proj_001",
    recipientId: "admin_001",
    recipientRole: "admin",
    title: "New Milestone Requires Approval",
    message: "Pre-Development & Permits milestone for Azure Heights requires admin approval.",
    actionRequired: true,
    actionUrl: "/admin/milestones/phase_001_001/review",
    readAt: undefined,
    createdAt: "2024-10-07T00:00:00Z"
  },
  {
    id: "alert_003",
    type: "project_approved",
    projectId: "proj_002", 
    recipientId: "dev_002",
    recipientRole: "developer",
    title: "Project Approved - Ready for Investment",
    message: "Congratulations! GreenTech Innovation Campus has been approved and is now ready for investment phase.",
    actionRequired: false,
    actionUrl: "/projects/proj_002",
    readAt: "2024-09-21T00:00:00Z",
    createdAt: "2024-09-20T00:00:00Z"
  },
  {
    id: "alert_004",
    type: "status_update_required",
    projectId: "proj_002",
    recipientId: "dev_002", 
    recipientRole: "developer",
    title: "Financial Status Update Required",
    message: "It's been 30 days since the last financial update for GreenTech Innovation Campus. Please provide updated financials.",
    actionRequired: true,
    actionUrl: "/projects/proj_002/financials/update",
    readAt: undefined,
    createdAt: "2024-10-05T00:00:00Z"
  },
  {
    id: "alert_005",
    type: "maintenance_scheduled",
    projectId: "proj_004",
    recipientId: "pm_001",
    recipientRole: "property_manager",
    title: "Quarterly HVAC Maintenance Due",
    message: "Quarterly HVAC system maintenance for Riverside Commons is scheduled for next week - Units 4A through 4F.",
    actionRequired: true,
    actionUrl: "/property/proj_004/maintenance/schedule",
    readAt: undefined,
    createdAt: "2024-10-08T00:00:00Z"
  },
  {
    id: "alert_006",
    type: "occupancy_milestone",
    projectId: "proj_004",
    recipientId: "pm_001",
    recipientRole: "property_manager",
    title: "Occupancy Target Exceeded",
    message: "Riverside Commons has achieved 95% occupancy, exceeding our 90% target! Excellent property management performance.",
    actionRequired: false,
    actionUrl: "/property/proj_004/reports/occupancy",
    readAt: "2024-10-02T00:00:00Z",
    createdAt: "2024-10-01T00:00:00Z"
  }
]

// Sample Dashboard Stats
export const sampleProjectStats: ProjectStats = {
  totalProjects: 13,
  projectsByStatus: {
    'draft': 2,
    'pending_admin_review': 4,
    'approved': 3,
    'rejected': 1,
    'active': 2,
    'completed': 1,
    'cancelled': 0
  },
  totalFundingTarget: 245000000,
  totalFundingRaised: 87500000,
  averageProjectSize: 95000000,
  averageDeveloperRating: 4.7,
  projectsByType: {
    'residential': 5,
    'commercial': 3,
    'mixed_use': 2,
    'hospitality': 1,
    'industrial': 1
  },
  projectsByLocation: {
    'California': 4,
    'Texas': 3,
    'Florida': 2,
    'New York': 2,
    'Others': 1
  },
  monthlyProjectCreation: [
    { month: 'Jan 2024', count: 2 },
    { month: 'Feb 2024', count: 1 },
    { month: 'Mar 2024', count: 3 },
    { month: 'Apr 2024', count: 1 },
    { month: 'May 2024', count: 2 },
    { month: 'Jun 2024', count: 0 },
    { month: 'Jul 2024', count: 1 },
    { month: 'Aug 2024', count: 1 },
    { month: 'Sep 2024', count: 1 },
    { month: 'Oct 2024', count: 0 }
  ]
}