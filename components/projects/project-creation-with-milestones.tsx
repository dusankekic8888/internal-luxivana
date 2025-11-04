"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Building2,
  CalendarDays,
  DollarSign,
  FileText,
  MapPin,
  Plus,
  Target,
  Trash2,
  TrendingUp,
  Users,
  Calculator,
  PieChart,
  BarChart3,
  Receipt,
  Upload,
  Image,
  File,
  Download,
  Eye,
  Shield,
  CheckCircle,
  AlertCircle,
} from "lucide-react"
import { ProjectType, InvestmentType } from "@/lib/project-types"
import { FeeConfigurationService } from "@/lib/fee-config"
import { cn } from "@/lib/utils"
import { PropertyManagerInvitation } from "./property-manager-invitation"

interface MilestoneFinancials {
  revenues: {
    id: string
    description: string
    amount: number
    category: "sales" | "leasing" | "other"
    timing: "milestone_start" | "milestone_completion" | "ongoing"
  }[]
  expenditures: {
    id: string
    description: string
    amount: number
    category: "materials" | "labor" | "equipment" | "permits" | "professional_fees" | "other"
    timing: "milestone_start" | "milestone_completion" | "ongoing"
  }[]
  cashFlow: {
    netCashFlow: number
    cumulativeCashFlow: number
  }
}

interface ProjectMilestone {
  id: string
  title: string
  description: string
  plannedDate: string
  dueDate: string
  priority: "low" | "medium" | "high" | "critical"
  budgetAllocated: number
  assignedTo: string[]
  financials: MilestoneFinancials
}

interface ProjectFormData {
  // Basic Information
  name: string
  shortSummary: string
  type: ProjectType
  location: {
    country: string
    state: string
    city: string
  }
  
  // Visuals & Documents
  coverImage: {
    file: File | null
    preview: string
    name: string
  }
  documents: {
    id: string
    name: string
    type: string
    size: number
    uploadDate: string
    category: "financial" | "legal" | "technical" | "marketing" | "other"
  }[]
  
  // Investment Details
  totalInvestment: number
  targetIRR: number
  irrType: "fixed" | "floating"
  irrTerms: string
  investmentType: InvestmentType
  minimumInvestment: number
  projectDuration: number
  termsAndConditions: string
  
  // Developer Credentials
  developerCredentials: {
    companyName: string
    experience: string
    previousProjects: number
    totalValueDelivered: number
    certifications: string[]
    keyPersonnel: {
      name: string
      role: string
      experience: string
    }[]
  }
  
  // Funding Structure
  fundingStructure: {
    equityRatio: number
    debtRatio: number
    developerContribution: number
    constructionLoan: {
      amount: number
      rate: number
      term: number
    }
    exitStrategy: string
    distributionSchedule: string
  }
  
  // Milestones
  milestones: ProjectMilestone[]
  
  // Property Managers
  assignedPropertyManagers: {
    id: string
    name: string
    email: string
    role: string
    permissions: string[]
  }[]
  
  // Invitations
  propertyManagerInvitations: {
    id: string
    email: string
    name: string
    status: 'pending' | 'accepted' | 'declined' | 'expired'
    invitedAt: string
  }[]

  // Legal Agreement
  legalAgreement: {
    acceptedTerms: boolean
    acceptedRiskDisclosure: boolean
    acceptedPrivacyPolicy: boolean
    signature: string
    signatureDate: string
    fullName: string
    digitalSignature: {
      points: string
      width: number
      height: number
    } | null
  }
}

const priorityColors = {
  low: "bg-gray-100 text-gray-700",
  medium: "bg-blue-100 text-blue-700",
  high: "bg-orange-100 text-orange-700",
  critical: "bg-red-100 text-red-700"
}

const milestoneTemplates = {
  "Residential": [
    { title: "Site Preparation & Foundation", description: "Site clearing, excavation, and foundation work", priority: "high" as const, budgetPercentage: 60 },
    { title: "Final Inspections & Handover", description: "Final inspections and project handover", priority: "critical" as const, budgetPercentage: 40 }
  ],
  "Commercial": [
    { title: "Hull Construction", description: "Hull fabrication and assembly", priority: "critical" as const, budgetPercentage: 70 },
    { title: "Testing & Certification", description: "Sea trials and certification", priority: "critical" as const, budgetPercentage: 30 }
  ],
  "Industrial": [
    { title: "Fuselage Construction", description: "Fuselage assembly and structural work", priority: "critical" as const, budgetPercentage: 75 },
    { title: "Flight Testing & Certification", description: "Test flights and aviation certification", priority: "critical" as const, budgetPercentage: 25 }
  ],
  "Special Purpose": [
    { title: "Project Planning & Design", description: "Initial planning and design phase", priority: "high" as const, budgetPercentage: 80 },
    { title: "Handover & Documentation", description: "Final handover and documentation", priority: "critical" as const, budgetPercentage: 20 }
  ]
}

export function ProjectCreationWithMilestones() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<ProjectFormData>({
    name: "Sample Project - Hardy St Duplex",
    shortSummary: "Luxurious duplex development in South Yarra featuring modern architecture, premium finishes, and prime location. Two spacious 3-bedroom residences with private gardens, garage spaces, and high-end appointments throughout.",
    type: "Residential",
    location: {
      country: "Australia",
      state: "VIC",
      city: "South Yarra"
    },
    
    // Visuals & Documents
    coverImage: {
      file: null,
      preview: "/placeholder.jpg",
      name: "25-hardy-st-exterior-render.jpg"
    },
    documents: [
      {
        id: "doc-1",
        name: "25 Hardy St - Planning Permit & Council Approval.pdf",
        type: "application/pdf",
        size: 3200000,
        uploadDate: "2024-09-15",
        category: "legal"
      },
      {
        id: "doc-2", 
        name: "Hardy St Duplex - Financial Model & Projections.xlsx",
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        size: 1200000,
        uploadDate: "2024-09-20",
        category: "financial"
      },
      {
        id: "doc-3",
        name: "South Yarra Duplex - Architectural Plans & 3D Renders.zip", 
        type: "application/zip",
        size: 18400000,
        uploadDate: "2024-09-25",
        category: "marketing"
      },
      {
        id: "doc-4",
        name: "Geotechnical & Structural Engineering Report.pdf",
        type: "application/pdf", 
        size: 4100000,
        uploadDate: "2024-10-01",
        category: "technical"
      },
      {
        id: "doc-5",
        name: "South Yarra Market Analysis & Comparable Sales.pdf",
        type: "application/pdf", 
        size: 2800000,
        uploadDate: "2024-10-05",
        category: "marketing"
      }
    ],
    totalInvestment: 2850000,
    targetIRR: 22.5,
    irrType: "floating",
    irrTerms: "Floating return targeting 22.5% annually, paid quarterly based on actual project performance. Returns vary with market conditions, sales outcomes, and project completion efficiency.", // This will be updated by useEffect
    investmentType: "Mix",
    minimumInvestment: 75000,
    projectDuration: 30,
    termsAndConditions: "Investment subject to completion of due diligence, regulatory approvals, and construction milestones. Returns distributed quarterly post-completion. Early exit provisions available after 18 months with 30-day notice period. South Yarra premium location with strong capital growth potential.",
    
    // Developer Credentials
    developerCredentials: {
      companyName: "Hardy Builders Pty Ltd",
      experience: "15+ years in luxury residential development in South Yarra and surrounding areas. Specializing in premium duplex and townhouse projects with strong track record of delivering quality outcomes.",
      previousProjects: 32,
      totalValueDelivered: 185000000,
      certifications: ["VIC Building License #123456", "Licensed Builder", "Sustainable Building Certified", "Master Builders Association"],
      keyPersonnel: [
        {
          name: "Michael Hardy",
          role: "Managing Director",
          experience: "18 years in luxury South Yarra developments, delivered 15+ premium duplex projects"
        },
        {
          name: "Sarah Mitchell",
          role: "Project Manager", 
          experience: "12 years in premium residential development, specialist in duplex construction"
        }
      ]
    },
    
    // Funding Structure
    fundingStructure: {
      equityRatio: 80,
      debtRatio: 20,
      developerContribution: 15,
      constructionLoan: {
        amount: 590000,
        rate: 6.8,
        term: 30
      },
      exitStrategy: "Dual unit sale strategy - Unit A pre-sold, Unit B to be marketed upon completion. Strong South Yarra market demand.",
      distributionSchedule: "Quarterly distributions during construction phase, final settlement distribution upon completion"
    },
    
    milestones: [
      {
        id: "milestone-1",
        title: "Site Preparation & Foundation", 
        description: "Site clearing, excavation, and foundation work",
        plannedDate: "2026-07-19",
        dueDate: "2026-08-02",
        priority: "high" as const,
        budgetAllocated: 1710000,
        assignedTo: [],
        financials: {
          revenues: [
            {
              id: "rev-1-1", 
              description: "Foundation milestone revenue",
              amount: 1710000,
              category: "other" as const,
              timing: "milestone_completion" as const
            }
          ],
          expenditures: [
            {
              id: "exp-1-1",
              description: "Foundation milestone expenditure", 
              amount: 1710000,
              category: "other" as const,
              timing: "milestone_completion" as const
            }
          ],
          cashFlow: {
            netCashFlow: 0,
            cumulativeCashFlow: 0
          }
        }
      },
      {
        id: "milestone-2", 
        title: "Final Inspections & Handover",
        description: "Final inspections and project handover",
        plannedDate: "2027-04-19",
        dueDate: "2027-05-03", 
        priority: "critical" as const,
        budgetAllocated: 1140000,
        assignedTo: [],
        financials: {
          revenues: [
            {
              id: "rev-2-1",
              description: "Final milestone revenue",
              amount: 1140000,
              category: "other" as const,
              timing: "milestone_completion" as const
            }
          ],
          expenditures: [
            {
              id: "exp-2-1", 
              description: "Final milestone expenditure",
              amount: 1140000,
              category: "other" as const,
              timing: "milestone_completion" as const
            }
          ],
          cashFlow: {
            netCashFlow: 0,
            cumulativeCashFlow: 0
          }
        }
      }
    ],
    
    // Property Managers
    assignedPropertyManagers: [],
    
    // Invitations
    propertyManagerInvitations: [],

    // Legal Agreement
    legalAgreement: {
      acceptedTerms: false,
      acceptedRiskDisclosure: false,
      acceptedPrivacyPolicy: false,
      signature: "",
      signatureDate: "",
      fullName: "",
      digitalSignature: null
    }
  })
  
  const [newMilestone, setNewMilestone] = useState<Partial<ProjectMilestone>>({
    title: "",
    description: "",
    plannedDate: "",
    dueDate: "",
    priority: "medium",
    budgetAllocated: 0,
    assignedTo: []
  })
  
  const [isAddMilestoneOpen, setIsAddMilestoneOpen] = useState(false)
  const [selectedMilestoneId, setSelectedMilestoneId] = useState<string | null>(null)
  const [isFinancialDialogOpen, setIsFinancialDialogOpen] = useState(false)
  
  // Get current fee configuration
  const feeConfig = FeeConfigurationService.getCurrentConfig()

  // Function to generate dynamic IRR terms based on type and target
  const generateIRRTerms = (irrType: "fixed" | "floating", targetIRR: number) => {
    if (irrType === "fixed") {
      return `Fixed annual return of ${targetIRR}% paid quarterly. Returns are guaranteed based on project completion milestones and sales performance.`
    } else {
      return `Floating return targeting ${targetIRR}% annually, paid quarterly based on actual project performance. Returns vary with market conditions, sales outcomes, and project completion efficiency.`
    }
  }

  // Update IRR terms whenever type or target changes
  useEffect(() => {
    const newIRRTerms = generateIRRTerms(formData.irrType, formData.targetIRR)
    if (formData.irrTerms !== newIRRTerms) {
      setFormData(prev => ({
        ...prev,
        irrTerms: newIRRTerms
      }))
    }
  }, [formData.irrType, formData.targetIRR])

  // Property Manager Handlers
  const handleManagerAssigned = (manager: any) => {
    const newManager = {
      id: manager.id,
      name: manager.name,
      email: manager.email,
      role: 'Property Manager',
      permissions: ['milestone_reporting', 'contractor_management', 'progress_updates', 'event_creation', 'stakeholder_communication']
    }
    
    setFormData({
      ...formData,
      assignedPropertyManagers: [...formData.assignedPropertyManagers, newManager]
    })
  }

  const handleInvitationSent = (invitation: any) => {
    const newInvitation = {
      id: invitation.id,
      email: invitation.email,
      name: invitation.name,
      status: invitation.status,
      invitedAt: invitation.invitedAt.toISOString()
    }
    
    setFormData({
      ...formData,
      propertyManagerInvitations: [...formData.propertyManagerInvitations, newInvitation]
    })
  }

  const generateDefaultFinancials = (budgetAllocated: number, milestoneTitle: string = ""): MilestoneFinancials => {
    const revenues = generateMilestoneRevenues(milestoneTitle, budgetAllocated)
    const expenditures = generateMilestoneExpenditures(milestoneTitle, budgetAllocated)
    
    const totalRevenues = revenues.reduce((sum, r) => sum + r.amount, 0)
    const totalExpenditures = expenditures.reduce((sum, e) => sum + e.amount, 0)
    
    return {
      revenues,
      expenditures,
      cashFlow: {
        netCashFlow: totalRevenues - totalExpenditures,
        cumulativeCashFlow: 0
      }
    }
  }

  const generateMilestoneRevenues = (milestoneTitle: string, budgetAllocated: number) => {
    const revenues: MilestoneFinancials['revenues'] = []
    
    // Generate single revenue based on milestone type
    if (milestoneTitle.toLowerCase().includes('foundation') || milestoneTitle.toLowerCase().includes('preparation')) {
      revenues.push({
        id: `rev-${Date.now()}`,
        description: "Construction loan drawdown (Phase 1)",
        amount: budgetAllocated,
        category: "other",
        timing: "milestone_start"
      })
    } else if (milestoneTitle.toLowerCase().includes('structural') || milestoneTitle.toLowerCase().includes('framework')) {
      revenues.push({
        id: `rev-${Date.now()}`,
        description: "Construction loan drawdown (Phase 2)",
        amount: budgetAllocated,
        category: "other",
        timing: "milestone_start"
      })
    } else if (milestoneTitle.toLowerCase().includes('envelope') || milestoneTitle.toLowerCase().includes('roofing') || milestoneTitle.toLowerCase().includes('exterior')) {
      revenues.push({
        id: `rev-${Date.now()}`,
        description: "Construction loan drawdown (Phase 3)",
        amount: budgetAllocated,
        category: "other",
        timing: "milestone_start"
      })
    } else if (milestoneTitle.toLowerCase().includes('mep') || milestoneTitle.toLowerCase().includes('services') || milestoneTitle.toLowerCase().includes('mechanical')) {
      revenues.push({
        id: `rev-${Date.now()}`,
        description: "Construction loan drawdown (Phase 4)",
        amount: budgetAllocated,
        category: "other",
        timing: "milestone_start"
      })
    } else if (milestoneTitle.toLowerCase().includes('interior') || milestoneTitle.toLowerCase().includes('fit-out') || milestoneTitle.toLowerCase().includes('finishes')) {
      revenues.push({
        id: `rev-${Date.now()}`,
        description: "Pre-sale funding allocation",
        amount: budgetAllocated,
        category: "sales",
        timing: "milestone_start"
      })
    } else if (milestoneTitle.toLowerCase().includes('final') || milestoneTitle.toLowerCase().includes('handover') || milestoneTitle.toLowerCase().includes('completion') || milestoneTitle.toLowerCase().includes('inspections')) {
      revenues.push({
        id: `rev-${Date.now()}`,
        description: "Final settlement proceeds",
        amount: budgetAllocated,
        category: "sales",
        timing: "milestone_completion"
      })
    } else {
      // Default revenue for other milestone types
      revenues.push({
        id: `rev-${Date.now()}`,
        description: "Project funding allocation",
        amount: budgetAllocated,
        category: "other",
        timing: "milestone_start"
      })
    }
    
    return revenues
  }

  const generateMilestoneExpenditures = (milestoneTitle: string, budgetAllocated: number) => {
    const expenditures: MilestoneFinancials['expenditures'] = []
    
    // Generate single expenditure based on milestone type
    if (milestoneTitle.toLowerCase().includes('foundation') || milestoneTitle.toLowerCase().includes('preparation')) {
      expenditures.push({
        id: `exp-${Date.now()}`,
        description: "Site preparation and foundation work",
        amount: budgetAllocated,
        category: "labor",
        timing: "milestone_start"
      })
    } else if (milestoneTitle.toLowerCase().includes('structural') || milestoneTitle.toLowerCase().includes('framework')) {
      expenditures.push({
        id: `exp-${Date.now()}`,
        description: "Structural framework construction",
        amount: budgetAllocated,
        category: "materials",
        timing: "milestone_start"
      })
    } else if (milestoneTitle.toLowerCase().includes('envelope') || milestoneTitle.toLowerCase().includes('roofing') || milestoneTitle.toLowerCase().includes('exterior')) {
      expenditures.push({
        id: `exp-${Date.now()}`,
        description: "External envelope and roofing",
        amount: budgetAllocated,
        category: "materials",
        timing: "milestone_start"
      })
    } else if (milestoneTitle.toLowerCase().includes('mep') || milestoneTitle.toLowerCase().includes('services') || milestoneTitle.toLowerCase().includes('mechanical')) {
      expenditures.push({
        id: `exp-${Date.now()}`,
        description: "MEP systems installation",
        amount: budgetAllocated,
        category: "equipment",
        timing: "milestone_start"
      })
    } else if (milestoneTitle.toLowerCase().includes('interior') || milestoneTitle.toLowerCase().includes('fit-out') || milestoneTitle.toLowerCase().includes('finishes')) {
      expenditures.push({
        id: `exp-${Date.now()}`,
        description: "Interior fit-out and finishes",
        amount: budgetAllocated,
        category: "materials",
        timing: "milestone_start"
      })
    } else if (milestoneTitle.toLowerCase().includes('final') || milestoneTitle.toLowerCase().includes('handover') || milestoneTitle.toLowerCase().includes('completion') || milestoneTitle.toLowerCase().includes('inspections')) {
      expenditures.push({
        id: `exp-${Date.now()}`,
        description: "Final inspections and handover",
        amount: budgetAllocated,
        category: "permits",
        timing: "milestone_start"
      })
    } else {
      // Default expenditure allocation
      expenditures.push({
        id: `exp-${Date.now()}`,
        description: "Milestone budget allocation",
        amount: budgetAllocated,
        category: "other",
        timing: "milestone_start"
      })
    }
    
    return expenditures
  }

  const generateMilestonesFromTemplate = () => {
    const template = milestoneTemplates[formData.type] || milestoneTemplates["Special Purpose"]
    const baseDate = new Date()
    const monthsPerMilestone = formData.projectDuration / template.length
    
    const generatedMilestones: ProjectMilestone[] = template.map((milestone, index) => {
      const plannedDate = new Date(baseDate)
      plannedDate.setMonth(plannedDate.getMonth() + (index + 1) * monthsPerMilestone)
      
      const dueDate = new Date(plannedDate)
      dueDate.setDate(dueDate.getDate() + 14) // 2 weeks buffer
      
      const budgetAllocated = Math.round((formData.totalInvestment * milestone.budgetPercentage) / 100)
      
      return {
        id: `milestone-${Date.now()}-${index}`,
        title: milestone.title,
        description: milestone.description,
        plannedDate: plannedDate.toISOString().split('T')[0],
        dueDate: dueDate.toISOString().split('T')[0],
        priority: milestone.priority,
        budgetAllocated,
        assignedTo: [],
        financials: generateDefaultFinancials(budgetAllocated, milestone.title)
      }
    })
    
    setFormData({ ...formData, milestones: generatedMilestones })
  }

  const addCustomMilestone = () => {
    if (!newMilestone.title || !newMilestone.plannedDate) return
    
    const budgetAllocated = newMilestone.budgetAllocated || 0
    
    const milestone: ProjectMilestone = {
      id: `milestone-${Date.now()}`,
      title: newMilestone.title!,
      description: newMilestone.description || "",
      plannedDate: newMilestone.plannedDate!,
      dueDate: newMilestone.dueDate || newMilestone.plannedDate!,
      priority: newMilestone.priority as any || "medium",
      budgetAllocated,
      assignedTo: newMilestone.assignedTo || [],
      financials: generateDefaultFinancials(budgetAllocated, newMilestone.title!)
    }
    
    setFormData({ 
      ...formData, 
      milestones: [...formData.milestones, milestone] 
    })
    
    setNewMilestone({
      title: "",
      description: "",
      plannedDate: "",
      dueDate: "",
      priority: "medium",
      budgetAllocated: 0,
      assignedTo: []
    })
    
    setIsAddMilestoneOpen(false)
  }

  const removeMilestone = (milestoneId: string) => {
    setFormData({
      ...formData,
      milestones: formData.milestones.filter(m => m.id !== milestoneId)
    })
  }

  const getTotalMilestoneBudget = () => {
    return formData.milestones.reduce((sum, m) => sum + m.budgetAllocated, 0)
  }

  const getTotalProjectRevenues = () => {
    return formData.milestones.reduce((sum, m) => 
      sum + m.financials.revenues.reduce((revSum, rev) => revSum + rev.amount, 0), 0)
  }

  const getTotalProjectExpenditures = () => {
    return formData.milestones.reduce((sum, m) => 
      sum + m.financials.expenditures.reduce((expSum, exp) => expSum + exp.amount, 0), 0)
  }

  const updateMilestoneFinancials = (milestoneId: string, financials: MilestoneFinancials) => {
    setFormData({
      ...formData,
      milestones: formData.milestones.map(m => 
        m.id === milestoneId ? { ...m, financials } : m
      )
    })
  }

  const addRevenueToMilestone = (milestoneId: string, revenue: Omit<MilestoneFinancials['revenues'][0], 'id'>) => {
    const milestone = formData.milestones.find(m => m.id === milestoneId)
    if (!milestone) return

    const newRevenue = {
      ...revenue,
      id: `rev-${Date.now()}`
    }

    const updatedFinancials = {
      ...milestone.financials,
      revenues: [...milestone.financials.revenues, newRevenue]
    }

    // Recalculate cash flow
    const totalRevenues = updatedFinancials.revenues.reduce((sum, r) => sum + r.amount, 0)
    const totalExpenditures = updatedFinancials.expenditures.reduce((sum, e) => sum + e.amount, 0)
    updatedFinancials.cashFlow.netCashFlow = totalRevenues - totalExpenditures

    updateMilestoneFinancials(milestoneId, updatedFinancials)
  }

  const addExpenditureToMilestone = (milestoneId: string, expenditure: Omit<MilestoneFinancials['expenditures'][0], 'id'>) => {
    const milestone = formData.milestones.find(m => m.id === milestoneId)
    if (!milestone) return

    const newExpenditure = {
      ...expenditure,
      id: `exp-${Date.now()}`
    }

    const updatedFinancials = {
      ...milestone.financials,
      expenditures: [...milestone.financials.expenditures, newExpenditure]
    }

    // Recalculate cash flow
    const totalRevenues = updatedFinancials.revenues.reduce((sum, r) => sum + r.amount, 0)
    const totalExpenditures = updatedFinancials.expenditures.reduce((sum, e) => sum + e.amount, 0)
    updatedFinancials.cashFlow.netCashFlow = totalRevenues - totalExpenditures

    updateMilestoneFinancials(milestoneId, updatedFinancials)
  }

  // Update milestone revenues
  const updateMilestoneRevenues = (milestoneId: string, revenues: MilestoneFinancials['revenues']) => {
    setFormData(prev => ({
      ...prev,
      milestones: prev.milestones.map(milestone => 
        milestone.id === milestoneId 
          ? {
              ...milestone,
              financials: {
                ...milestone.financials,
                revenues,
                cashFlow: calculateCashFlow(revenues, milestone.financials.expenditures)
              }
            }
          : milestone
      )
    }));
  };

  // Update milestone expenditures
  const updateMilestoneExpenditures = (milestoneId: string, expenditures: MilestoneFinancials['expenditures']) => {
    setFormData(prev => ({
      ...prev,
      milestones: prev.milestones.map(milestone => 
        milestone.id === milestoneId 
          ? {
              ...milestone,
              financials: {
                ...milestone.financials,
                expenditures,
                cashFlow: calculateCashFlow(milestone.financials.revenues, expenditures)
              }
            }
          : milestone
      )
    }));
  };

  // Helper function to calculate cash flow
  const calculateCashFlow = (revenues: MilestoneFinancials['revenues'], expenditures: MilestoneFinancials['expenditures']) => {
    const totalRevenues = revenues.reduce((sum, r) => sum + r.amount, 0);
    const totalExpenditures = expenditures.reduce((sum, e) => sum + e.amount, 0);
    const netCashFlow = totalRevenues - totalExpenditures;
    
    return {
      netCashFlow,
      cumulativeCashFlow: netCashFlow // For now, same as net. Could be enhanced later
    };
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0
    }).format(amount)
  }

  // File management functions
  const handleFileUpload = (files: FileList | null, category: string) => {
    if (!files) return;
    
    Array.from(files).forEach(file => {
      const newDoc = {
        id: `doc-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        name: file.name,
        type: file.type,
        size: file.size,
        uploadDate: new Date().toISOString().split('T')[0],
        category: category as any
      };
      
      setFormData(prev => ({
        ...prev,
        documents: [...prev.documents, newDoc]
      }));
    });
  };

  const removeDocument = (docId: string) => {
    setFormData(prev => ({
      ...prev,
      documents: prev.documents.filter(doc => doc.id !== docId)
    }));
  };

  const handleCoverImageUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      setFormData(prev => ({
        ...prev,
        coverImage: {
          file: file,
          preview: e.target?.result as string,
          name: file.name
        }
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = () => {
    // Transform formData to match Project interface from project-types.ts
    const newProject = {
      id: `proj-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      basics: {
        name: formData.name,
        shortSummary: formData.shortSummary,
        type: formData.type,
        location: formData.location,
        visuals: {
          coverImage: formData.coverImage.preview || "/placeholder.jpg",
          gallery: [formData.coverImage.preview || "/placeholder.jpg"],
          documents: formData.documents.map(doc => doc.name)
        }
      },
      developer: {
        id: `dev-${Date.now()}`,
        name: formData.developerCredentials.companyName,
        email: "contact@" + formData.developerCredentials.companyName.toLowerCase().replace(/\s+/g, '') + ".com",
        rating: 4.5, // Default rating for new developers
        trackRecord: formData.developerCredentials.experience,
        licenses: formData.developerCredentials.certifications,
        totalProjects: formData.developerCredentials.previousProjects,
        successfulExits: Math.floor(formData.developerCredentials.previousProjects * 0.85) // Assume 85% success rate
      },
      fundingStructure: {
        developerEquityPct: formData.fundingStructure.developerContribution,
        bankFinancingPct: formData.fundingStructure.debtRatio,
        externalCapitalPct: formData.fundingStructure.equityRatio - formData.fundingStructure.developerContribution,
        capitalStackNotes: `${formData.fundingStructure.exitStrategy}. ${formData.fundingStructure.distributionSchedule}. Construction loan: ${formatCurrency(formData.fundingStructure.constructionLoan.amount)} at ${formData.fundingStructure.constructionLoan.rate}% for ${formData.fundingStructure.constructionLoan.term} months.`
      },
      investmentTerms: {
        term: formData.projectDuration,
        returnType: formData.irrType,
        targetRate: formData.targetIRR,
        distributionFrequency: "quarterly",
        minimumInvestment: formData.minimumInvestment,
        maximumInvestment: formData.totalInvestment,
        minInvestment: formData.minimumInvestment,
        projectedReturns: {
          irr: formData.targetIRR,
          multiple: 1 + (formData.targetIRR / 100) * (formData.projectDuration / 12)
        },
        irrTerms: {
          expectedIRR: formData.targetIRR,
          minimumIRR: formData.targetIRR * 0.8, // 80% of target as minimum
          paymentSchedule: formData.irrTerms,
          riskFactors: [
            "Construction delays and cost overruns",
            "Market volatility affecting property values", 
            "Interest rate fluctuations",
            "Regulatory and zoning changes"
          ]
        },
        managementFee: 2.0,
        performanceFee: 20.0,
        returnTermsConditions: formData.irrTerms,
        exitConditions: formData.termsAndConditions,
        distributionSchedule: formData.fundingStructure.distributionSchedule
      },
      financials: {
        projectedCashFlow: [],
        opexBreakdown: [],
        expectedRentalIncome: 0,
        expectedRentalExpense: 0,
        rentalYieldTarget: formData.targetIRR * 0.6, // Assume 60% of IRR comes from rental yield
        revenues: formData.milestones.flatMap(milestone => 
          milestone.financials.revenues.map(revenue => ({
            id: revenue.id,
            type: revenue.category,
            description: revenue.description,
            value: revenue.amount,
            taxInclusive: false,
            date: new Date().toISOString(),
            milestoneId: milestone.id
          }))
        ),
        expenditures: formData.milestones.flatMap(milestone =>
          milestone.financials.expenditures.map(expenditure => ({
            id: expenditure.id,
            type: expenditure.category,
            description: expenditure.description,
            value: expenditure.amount,
            taxInclusive: false,
            date: new Date().toISOString(),
            milestoneId: milestone.id
          }))
        ),
        milestones: formData.milestones.map(milestone => ({
          id: milestone.id,
          name: milestone.title,
          revenues: milestone.financials.revenues.map(revenue => ({
            id: revenue.id,
            type: revenue.category,
            description: revenue.description,
            value: revenue.amount,
            taxInclusive: false,
            date: new Date().toISOString(),
            milestoneId: milestone.id
          })),
          expenditures: milestone.financials.expenditures.map(expenditure => ({
            id: expenditure.id,
            type: expenditure.category,
            description: expenditure.description,
            value: expenditure.amount,
            taxInclusive: false,
            date: new Date().toISOString(),
            milestoneId: milestone.id
          })),
          forecastingVsActual: {
            forecastRevenue: milestone.financials.revenues.reduce((sum, r) => sum + r.amount, 0),
            actualRevenue: 0,
            forecastExpenditure: milestone.financials.expenditures.reduce((sum, e) => sum + e.amount, 0),
            actualExpenditure: 0
          }
        }))
      },
      timelines: {
        overallStart: new Date().toISOString(),
        overallEnd: new Date(Date.now() + formData.projectDuration * 30 * 24 * 60 * 60 * 1000).toISOString(),
        keyDates: formData.milestones.map((milestone, index) => ({
          id: milestone.id,
          title: milestone.title,
          date: milestone.dueDate,
          description: milestone.description,
          completed: false
        })),
        ganttMilestones: formData.milestones.map(milestone => ({
          id: milestone.id,
          title: milestone.title,
          startDate: milestone.plannedDate,
          endDate: milestone.dueDate,
          dependencies: [],
          progress: 0
        }))
      },
      status: "pending_approval" as const,
      financialStatus: "Not Funded" as const,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      lastUpdated: new Date().toISOString()
    };

    console.log('Creating project with complete data structure:', newProject);
    
    // Store in localStorage for demonstration (in real app, this would be an API call)
    const existingProjects = JSON.parse(localStorage.getItem('luxivana_projects') || '[]');
    existingProjects.push(newProject);
    localStorage.setItem('luxivana_projects', JSON.stringify(existingProjects));
    
    // Also store the simplified version for the projects list
    const projectListItem = {
      id: newProject.id,
      name: newProject.basics.name,
      type: newProject.basics.type,
      description: newProject.basics.shortSummary,
      location: newProject.basics.location,
      totalInvestment: formData.totalInvestment,
      targetIRR: formData.targetIRR,
      status: "Draft",
      progress: 0,
      completedMilestones: 0,
      totalMilestones: formData.milestones.length,
      investorCount: 0,
      raisedAmount: 0,
      createdAt: newProject.createdAt,
      thumbnailColor: "bg-blue-500",
      hasVariance: false,
      costVariance: 0,
      timelineVariance: 0,
      // Developer info
      developer: newProject.developer,
      // Financial structure
      fundingStructure: newProject.fundingStructure,
      // Investment terms
      investmentTerms: newProject.investmentTerms,
      // Documents and visuals
      documents: formData.documents,
      coverImage: formData.coverImage,
      // Milestones with full financial data
      milestonesWithFinancials: formData.milestones,
      // Legal agreement
      legalAgreement: formData.legalAgreement
    };

    // Store for project list
    const existingListProjects = JSON.parse(localStorage.getItem('luxivana_project_list') || '[]');
    
    // Check if a project with the same name already exists
    const projectExists = existingListProjects.some((project: any) => project.name === formData.name);
    
    if (!projectExists) {
      existingListProjects.push(projectListItem);
      localStorage.setItem('luxivana_project_list', JSON.stringify(existingListProjects));
      alert(`Project "${formData.name}" created successfully with legal agreement signed and ${formData.milestones.length} milestones! Status: Pending Admin Approval`);
    } else {
      alert(`Project "${formData.name}" already exists. Please choose a different name.`);
      return; // Don't redirect if project already exists
    }
    
    // In a real app, you would redirect to the project detail page
    console.log('Redirecting to project:', `/projects/${newProject.id}`);
  }

  const canProceedToStep = (step: number) => {
    switch (step) {
      case 2:
        // Only require project name for step 1
        return formData.name.trim().length > 0
      case 3:
        // For step 2, require location fields
        return formData.name.trim().length > 0 && 
               formData.location.state.trim().length > 0 && 
               formData.location.city.trim().length > 0
      case 4:
        // For step 3, require developer credentials
        return formData.developerCredentials.companyName.trim().length > 0 &&
               formData.developerCredentials.experience.trim().length > 0
      case 5:
        // For step 4, require basic funding structure
        return formData.fundingStructure.equityRatio > 0 && 
               formData.fundingStructure.debtRatio > 0 &&
               (formData.fundingStructure.equityRatio + formData.fundingStructure.debtRatio) <= 100
      case 6:
        // For step 5, require investment details
        return formData.totalInvestment > 0 && 
               formData.targetIRR > 0 && 
               formData.irrTerms.trim().length > 0 &&
               formData.termsAndConditions.trim().length > 0
      case 7:
        // For step 6, require legal agreement completion
        return formData.legalAgreement.acceptedTerms && 
               formData.legalAgreement.acceptedRiskDisclosure &&
               formData.legalAgreement.acceptedPrivacyPolicy &&
               formData.legalAgreement.signature.trim().length > 0 &&
               formData.legalAgreement.fullName.trim().length > 0
      default:
        return true
    }
  }

  return (
    <div className="max-w-7xl mx-auto py-8 space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold flex items-center justify-center gap-2">
          <Building2 className="w-8 h-8 text-emerald-600" />
          Create New Project
        </h1>
        <p className="text-gray-600">Create a new investment project with integrated milestone management</p>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center justify-center space-x-4">
        {[1, 2, 3, 4, 5, 6, 7].map((step) => (
          <div key={step} className="flex items-center">
            <div className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium",
              currentStep >= step 
                ? "bg-emerald-600 text-white" 
                : "bg-gray-200 text-gray-500"
            )}>
              {step}
            </div>
            {step < 7 && (
              <div className={cn(
                "w-12 h-0.5 mx-2",
                currentStep > step ? "bg-emerald-600" : "bg-gray-200"
              )} />
            )}
          </div>
        ))}
      </div>

      <Tabs value={currentStep.toString()} className="space-y-6">
        <TabsList className="grid w-full grid-cols-7">
          <TabsTrigger value="1" disabled={currentStep < 1}>Basic Info</TabsTrigger>
          <TabsTrigger value="2" disabled={currentStep < 2}>Location</TabsTrigger>
          <TabsTrigger value="3" disabled={currentStep < 3}>Developer</TabsTrigger>
          <TabsTrigger value="4" disabled={currentStep < 4}>Funding</TabsTrigger>
          <TabsTrigger value="5" disabled={currentStep < 5}>Investment</TabsTrigger>
          <TabsTrigger value="6" disabled={currentStep < 6}>Agreement</TabsTrigger>
          <TabsTrigger value="7" disabled={currentStep < 7}>Milestones</TabsTrigger>
        </TabsList>

        {/* Step 1: Basic Information */}
        <TabsContent value="1" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Basic Project Information
              </CardTitle>
              <CardDescription>
                Enter the core details about your investment project
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label htmlFor="project-name">Project Name *</Label>
                <Input
                  id="project-name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., Melbourne CBD Development"
                  className={formData.name.trim().length === 0 ? "border-red-300 focus:border-red-500" : ""}
                />
                {formData.name.trim().length === 0 && (
                  <p className="text-sm text-red-600 mt-1">Project name is required</p>
                )}
              </div>
              
              <div>
                <Label htmlFor="summary">Project Summary</Label>
                <Textarea
                  id="summary"
                  value={formData.shortSummary}
                  onChange={(e) => setFormData({ ...formData, shortSummary: e.target.value })}
                  placeholder="Brief description of the project..."
                  rows={4}
                />
              </div>

              {/* Visuals & Documents Section */}
              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Image className="w-5 h-5" />
                  Visuals & Documents
                </h3>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Cover Image */}
                  <div>
                    <h4 className="font-medium mb-3">Cover Image</h4>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
                      {formData.coverImage.preview ? (
                        <div className="space-y-3">
                          <div className="relative">
                            <img 
                              src={formData.coverImage.preview} 
                              alt="Project cover"
                              className="w-full h-40 object-cover rounded-lg"
                            />
                            <Button
                              variant="ghost"
                              size="sm"
                              className="absolute top-2 right-2 bg-white/80 hover:bg-white"
                              onClick={() => setFormData({
                                ...formData,
                                coverImage: { file: null, preview: "", name: "" }
                              })}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                          <p className="text-sm text-gray-600">{formData.coverImage.name}</p>
                          <Button variant="outline" size="sm" className="relative">
                            <Upload className="w-4 h-4 mr-2" />
                            <input
                              type="file"
                              accept="image/*"
                              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) handleCoverImageUpload(file);
                              }}
                            />
                            Change Image
                          </Button>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          <Upload className="w-12 h-12 text-gray-400 mx-auto" />
                          <div>
                            <p className="text-gray-600">Upload cover image</p>
                            <p className="text-sm text-gray-500">PNG, JPG up to 10MB</p>
                          </div>
                          <Button variant="outline" className="relative">
                            <Upload className="w-4 h-4 mr-2" />
                            <input
                              type="file"
                              accept="image/*"
                              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) handleCoverImageUpload(file);
                              }}
                            />
                            Choose File
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Gallery & Documents */}
                  <div>
                    <h4 className="font-medium mb-3">Gallery & Documents</h4>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors min-h-[200px]">
                      <div className="space-y-3">
                        <File className="w-12 h-12 text-gray-400 mx-auto" />
                        <div>
                          <p className="text-gray-600">Upload additional files</p>
                          <p className="text-sm text-gray-500">PDF, Images, Spreadsheets, etc.</p>
                        </div>
                        <Button variant="outline" className="relative">
                          <Upload className="w-4 h-4 mr-2" />
                          <input
                            type="file"
                            multiple
                            accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.zip,.rar,.jpg,.jpeg,.png,.gif"
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                            onChange={(e) => handleFileUpload(e.target.files, 'other')}
                          />
                          Choose Files
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Document List */}
                {formData.documents.length > 0 && (
                  <div className="mt-6">
                    <h4 className="font-medium mb-3">Uploaded Documents ({formData.documents.length})</h4>
                    <div className="space-y-2">
                      {formData.documents.map((doc) => (
                        <div key={doc.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded ${
                              doc.category === 'financial' ? 'bg-green-100 text-green-600' :
                              doc.category === 'legal' ? 'bg-blue-100 text-blue-600' :
                              doc.category === 'technical' ? 'bg-purple-100 text-purple-600' :
                              doc.category === 'marketing' ? 'bg-orange-100 text-orange-600' :
                              'bg-gray-100 text-gray-600'
                            }`}>
                              <File className="w-4 h-4" />
                            </div>
                            <div>
                              <p className="font-medium text-sm">{doc.name}</p>
                              <p className="text-xs text-gray-500">
                                {(doc.size / 1024 / 1024).toFixed(1)} MB • {doc.uploadDate} • {doc.category}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button variant="ghost" size="sm">
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Download className="w-4 h-4" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              className="text-red-600 hover:text-red-700"
                              onClick={() => removeDocument(doc.id)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Document Categories Summary */}
                <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                  <h5 className="font-medium text-sm mb-2">Document Categories</h5>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-2 text-xs">
                    {['financial', 'legal', 'technical', 'marketing', 'other'].map((category) => {
                      const count = formData.documents.filter(doc => doc.category === category).length;
                      return (
                        <div key={category} className="text-center">
                          <div className={`w-8 h-8 rounded-full mx-auto mb-1 flex items-center justify-center text-white font-medium ${
                            category === 'financial' ? 'bg-green-500' :
                            category === 'legal' ? 'bg-blue-500' :
                            category === 'technical' ? 'bg-purple-500' :
                            category === 'marketing' ? 'bg-orange-500' :
                            'bg-gray-500'
                          }`}>
                            {count}
                          </div>
                          <p className="capitalize">{category}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Step 2: Location */}
        <TabsContent value="2" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                Project Location
              </CardTitle>
              <CardDescription>
                Specify where your project will be located
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="country">Country</Label>
                <Select 
                  value={formData.location.country} 
                  onValueChange={(value) => setFormData({ 
                    ...formData, 
                    location: { ...formData.location, country: value }
                  })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Australia">Australia</SelectItem>
                    <SelectItem value="New Zealand">New Zealand</SelectItem>
                    <SelectItem value="United States">United States</SelectItem>
                    <SelectItem value="Canada">Canada</SelectItem>
                    <SelectItem value="United Kingdom">United Kingdom</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="state">State/Province *</Label>
                  <Input
                    id="state"
                    value={formData.location.state}
                    onChange={(e) => setFormData({ 
                      ...formData, 
                      location: { ...formData.location, state: e.target.value }
                    })}
                    placeholder="e.g., NSW, VIC, QLD"
                    className={formData.location.state.trim().length === 0 ? "border-red-300 focus:border-red-500" : ""}
                  />
                  {formData.location.state.trim().length === 0 && (
                    <p className="text-sm text-red-600 mt-1">State is required</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="city">City *</Label>
                  <Input
                    id="city"
                    value={formData.location.city}
                    onChange={(e) => setFormData({ 
                      ...formData, 
                      location: { ...formData.location, city: e.target.value }
                    })}
                    placeholder="e.g., Sydney, Melbourne"
                    className={formData.location.city.trim().length === 0 ? "border-red-300 focus:border-red-500" : ""}
                  />
                  {formData.location.city.trim().length === 0 && (
                    <p className="text-sm text-red-600 mt-1">City is required</p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Step 3: Developer Credentials */}
        <TabsContent value="3" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                Developer Credentials
              </CardTitle>
              <CardDescription>
                Showcase the development team's experience and qualifications
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="company-name">Company Name *</Label>
                  <Input
                    id="company-name"
                    value={formData.developerCredentials.companyName}
                    onChange={(e) => setFormData({ 
                      ...formData, 
                      developerCredentials: { 
                        ...formData.developerCredentials, 
                        companyName: e.target.value 
                      } 
                    })}
                    placeholder="e.g., Premier Development Group"
                  />
                </div>
                <div>
                  <Label htmlFor="experience">Years of Experience *</Label>
                  <Input
                    id="experience"
                    value={formData.developerCredentials.experience}
                    onChange={(e) => setFormData({ 
                      ...formData, 
                      developerCredentials: { 
                        ...formData.developerCredentials, 
                        experience: e.target.value 
                      } 
                    })}
                    placeholder="e.g., 15+ years in residential development"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="previous-projects">Previous Projects Completed</Label>
                  <Input
                    id="previous-projects"
                    type="number"
                    value={formData.developerCredentials.previousProjects}
                    onChange={(e) => setFormData({ 
                      ...formData, 
                      developerCredentials: { 
                        ...formData.developerCredentials, 
                        previousProjects: parseInt(e.target.value) || 0 
                      } 
                    })}
                    placeholder="Number of completed projects"
                  />
                </div>
                <div>
                  <Label htmlFor="total-value">Total Value Delivered (AUD)</Label>
                  <Input
                    id="total-value"
                    type="number"
                    value={formData.developerCredentials.totalValueDelivered}
                    onChange={(e) => setFormData({ 
                      ...formData, 
                      developerCredentials: { 
                        ...formData.developerCredentials, 
                        totalValueDelivered: parseInt(e.target.value) || 0 
                      } 
                    })}
                    placeholder="Total project value delivered"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="certifications">Certifications & Licenses</Label>
                <Textarea
                  id="certifications"
                  value={formData.developerCredentials.certifications.join(', ')}
                  onChange={(e) => setFormData({ 
                    ...formData, 
                    developerCredentials: { 
                      ...formData.developerCredentials, 
                      certifications: e.target.value.split(',').map(cert => cert.trim()).filter(cert => cert.length > 0)
                    } 
                  })}
                  placeholder="e.g., MBA Construction Management, Licensed Builder, Sustainable Building Certified"
                  rows={3}
                />
                <p className="text-sm text-gray-500 mt-1">Separate multiple certifications with commas</p>
              </div>

              <div>
                <div className="flex justify-between items-center mb-4">
                  <Label>Key Personnel</Label>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      const newPersonnel = {
                        name: "",
                        role: "",
                        experience: ""
                      };
                      setFormData({
                        ...formData,
                        developerCredentials: {
                          ...formData.developerCredentials,
                          keyPersonnel: [...formData.developerCredentials.keyPersonnel, newPersonnel]
                        }
                      });
                    }}
                  >
                    <Plus className="w-4 h-4 mr-1" />
                    Add Personnel
                  </Button>
                </div>

                <div className="space-y-4">
                  {formData.developerCredentials.keyPersonnel.map((person, index) => (
                    <div key={index} className="border rounded-lg p-4 space-y-3">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div>
                          <Label htmlFor={`person-name-${index}`}>Name</Label>
                          <Input
                            id={`person-name-${index}`}
                            value={person.name}
                            onChange={(e) => {
                              const updatedPersonnel = [...formData.developerCredentials.keyPersonnel];
                              updatedPersonnel[index] = { ...person, name: e.target.value };
                              setFormData({
                                ...formData,
                                developerCredentials: {
                                  ...formData.developerCredentials,
                                  keyPersonnel: updatedPersonnel
                                }
                              });
                            }}
                            placeholder="Full name"
                          />
                        </div>
                        <div>
                          <Label htmlFor={`person-role-${index}`}>Role</Label>
                          <Input
                            id={`person-role-${index}`}
                            value={person.role}
                            onChange={(e) => {
                              const updatedPersonnel = [...formData.developerCredentials.keyPersonnel];
                              updatedPersonnel[index] = { ...person, role: e.target.value };
                              setFormData({
                                ...formData,
                                developerCredentials: {
                                  ...formData.developerCredentials,
                                  keyPersonnel: updatedPersonnel
                                }
                              });
                            }}
                            placeholder="e.g., Project Director"
                          />
                        </div>
                        <div className="flex gap-2">
                          <div className="flex-1">
                            <Label htmlFor={`person-experience-${index}`}>Experience</Label>
                            <Input
                              id={`person-experience-${index}`}
                              value={person.experience}
                              onChange={(e) => {
                                const updatedPersonnel = [...formData.developerCredentials.keyPersonnel];
                                updatedPersonnel[index] = { ...person, experience: e.target.value };
                                setFormData({
                                  ...formData,
                                  developerCredentials: {
                                    ...formData.developerCredentials,
                                    keyPersonnel: updatedPersonnel
                                  }
                                });
                              }}
                              placeholder="Years of experience"
                            />
                          </div>
                          <div className="flex items-end">
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                const updatedPersonnel = formData.developerCredentials.keyPersonnel.filter((_, i) => i !== index);
                                setFormData({
                                  ...formData,
                                  developerCredentials: {
                                    ...formData.developerCredentials,
                                    keyPersonnel: updatedPersonnel
                                  }
                                });
                              }}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Property Manager Assignment Section */}
              <div className="border-t pt-6">
                <PropertyManagerInvitation 
                  projectId="temp-project-id"
                  onManagerAssigned={handleManagerAssigned}
                  onInvitationSent={handleInvitationSent}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Step 4: Funding Structure */}
        <TabsContent value="4" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PieChart className="w-5 h-5" />
                Funding Structure
              </CardTitle>
              <CardDescription>
                Define how the project will be funded and returns distributed
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="equity-ratio">Equity Ratio (%)</Label>
                  <Input
                    id="equity-ratio"
                    type="number"
                    max="100"
                    min="0"
                    value={formData.fundingStructure.equityRatio}
                    onChange={(e) => setFormData({ 
                      ...formData, 
                      fundingStructure: { 
                        ...formData.fundingStructure, 
                        equityRatio: parseInt(e.target.value) || 0 
                      } 
                    })}
                    placeholder="65"
                  />
                </div>
                <div>
                  <Label htmlFor="debt-ratio">Debt Ratio (%)</Label>
                  <Input
                    id="debt-ratio"
                    type="number"
                    max="100"
                    min="0"
                    value={formData.fundingStructure.debtRatio}
                    onChange={(e) => setFormData({ 
                      ...formData, 
                      fundingStructure: { 
                        ...formData.fundingStructure, 
                        debtRatio: parseInt(e.target.value) || 0 
                      } 
                    })}
                    placeholder="35"
                  />
                </div>
                <div>
                  <Label htmlFor="developer-contribution">Developer Contribution (%)</Label>
                  <Input
                    id="developer-contribution"
                    type="number"
                    max="100"
                    min="0"
                    value={formData.fundingStructure.developerContribution}
                    onChange={(e) => setFormData({ 
                      ...formData, 
                      fundingStructure: { 
                        ...formData.fundingStructure, 
                        developerContribution: parseInt(e.target.value) || 0 
                      } 
                    })}
                    placeholder="15"
                  />
                </div>
              </div>

              <div>
                <Label className="text-base font-medium">Construction Loan Details</Label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-3">
                  <div>
                    <Label htmlFor="loan-amount">Loan Amount (AUD)</Label>
                    <Input
                      id="loan-amount"
                      type="number"
                      value={formData.fundingStructure.constructionLoan.amount}
                      onChange={(e) => setFormData({ 
                        ...formData, 
                        fundingStructure: { 
                          ...formData.fundingStructure, 
                          constructionLoan: {
                            ...formData.fundingStructure.constructionLoan,
                            amount: parseInt(e.target.value) || 0
                          }
                        } 
                      })}
                      placeholder="1,400,000"
                    />
                  </div>
                  <div>
                    <Label htmlFor="loan-rate">Interest Rate (%)</Label>
                    <Input
                      id="loan-rate"
                      type="number"
                      step="0.1"
                      value={formData.fundingStructure.constructionLoan.rate}
                      onChange={(e) => setFormData({ 
                        ...formData, 
                        fundingStructure: { 
                          ...formData.fundingStructure, 
                          constructionLoan: {
                            ...formData.fundingStructure.constructionLoan,
                            rate: parseFloat(e.target.value) || 0
                          }
                        } 
                      })}
                      placeholder="7.5"
                    />
                  </div>
                  <div>
                    <Label htmlFor="loan-term">Term (months)</Label>
                    <Input
                      id="loan-term"
                      type="number"
                      value={formData.fundingStructure.constructionLoan.term}
                      onChange={(e) => setFormData({ 
                        ...formData, 
                        fundingStructure: { 
                          ...formData.fundingStructure, 
                          constructionLoan: {
                            ...formData.fundingStructure.constructionLoan,
                            term: parseInt(e.target.value) || 0
                          }
                        } 
                      })}
                      placeholder="18"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="exit-strategy">Exit Strategy</Label>
                  <Textarea
                    id="exit-strategy"
                    value={formData.fundingStructure.exitStrategy}
                    onChange={(e) => setFormData({ 
                      ...formData, 
                      fundingStructure: { 
                        ...formData.fundingStructure, 
                        exitStrategy: e.target.value 
                      } 
                    })}
                    placeholder="Sale upon completion with potential rental income during construction"
                    rows={3}
                  />
                </div>
                <div>
                  <Label htmlFor="distribution-schedule">Distribution Schedule</Label>
                  <Textarea
                    id="distribution-schedule"
                    value={formData.fundingStructure.distributionSchedule}
                    onChange={(e) => setFormData({ 
                      ...formData, 
                      fundingStructure: { 
                        ...formData.fundingStructure, 
                        distributionSchedule: e.target.value 
                      } 
                    })}
                    placeholder="Quarterly distributions post-completion"
                    rows={3}
                  />
                </div>
              </div>

              {/* Funding Summary */}
              <div className="border rounded-lg p-4 bg-gray-50">
                <h4 className="font-medium mb-3">Funding Summary</h4>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-gray-500">Total Equity</p>
                    <p className="font-medium text-green-600">
                      {formatCurrency((formData.totalInvestment * formData.fundingStructure.equityRatio) / 100)}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500">Total Debt</p>
                    <p className="font-medium text-blue-600">
                      {formatCurrency((formData.totalInvestment * formData.fundingStructure.debtRatio) / 100)}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500">Developer Equity</p>
                    <p className="font-medium text-purple-600">
                      {formatCurrency((formData.totalInvestment * formData.fundingStructure.developerContribution) / 100)}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Step 5: Investment Details */}
        <TabsContent value="5" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="w-5 h-5" />
                Investment Structure
              </CardTitle>
              <CardDescription>
                Define the financial structure and returns for your project
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="total-investment">Total Investment *</Label>
                  <Input
                    id="total-investment"
                    type="number"
                    value={formData.totalInvestment}
                    onChange={(e) => setFormData({ ...formData, totalInvestment: Number(e.target.value) })}
                    placeholder="0"
                    className={formData.totalInvestment <= 0 ? "border-red-300 focus:border-red-500" : ""}
                  />
                  {formData.totalInvestment <= 0 && (
                    <p className="text-sm text-red-600 mt-1">Total investment must be greater than 0</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="target-irr">Target IRR (%) *</Label>
                  <Input
                    id="target-irr"
                    type="number"
                    step="0.1"
                    value={formData.targetIRR}
                    onChange={(e) => setFormData({ ...formData, targetIRR: Number(e.target.value) })}
                    placeholder="15.0"
                    className={formData.targetIRR <= 0 ? "border-red-300 focus:border-red-500" : ""}
                  />
                  {formData.targetIRR <= 0 && (
                    <p className="text-sm text-red-600 mt-1">Target IRR must be greater than 0</p>
                  )}
                </div>
              </div>

              {/* IRR Type Selection */}
              <div>
                <Label className="text-base font-medium">Return Structure</Label>
                <div className="grid grid-cols-1 gap-4 mt-3">
                  <div>
                    <Label htmlFor="irr-type">IRR Type *</Label>
                    <Select 
                      value={formData.irrType} 
                      onValueChange={(value) => setFormData({ ...formData, irrType: value as "fixed" | "floating" })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="fixed">
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-green-500"></div>
                            Fixed Return
                          </div>
                        </SelectItem>
                        <SelectItem value="floating">
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                            Floating Return
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    
                    {/* Dynamic explanation based on selection */}
                    <div className={`mt-2 p-3 rounded-lg border-l-4 ${
                      formData.irrType === "fixed" 
                        ? "bg-green-50 border-green-500" 
                        : "bg-blue-50 border-blue-500"
                    }`}>
                      <p className="text-sm font-medium">
                        {formData.irrType === "fixed" ? "Fixed Return" : "Floating Return"}
                      </p>
                      <p className="text-sm text-gray-600 mt-1">
                        {formData.irrType === "fixed" 
                          ? "Guaranteed fixed annual return percentage paid consistently regardless of project performance variations. Lower risk, predictable returns." 
                          : "Variable return based on actual project performance, market conditions, and sales outcomes. Higher potential returns with performance-based risk."
                        }
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="min-investment">Minimum Investment</Label>
                      <Input
                        id="min-investment"
                        type="number"
                        value={formData.minimumInvestment}
                        onChange={(e) => setFormData({ ...formData, minimumInvestment: Number(e.target.value) })}
                        placeholder="50000"
                      />
                    </div>
                    <div>
                      <Label htmlFor="duration">Project Duration (months)</Label>
                      <Input
                        id="duration"
                        type="number"
                        value={formData.projectDuration}
                        onChange={(e) => setFormData({ ...formData, projectDuration: Number(e.target.value) })}
                        placeholder="24"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-4">
                  <Label htmlFor="irr-terms">Return Terms & Conditions *</Label>
                  <Textarea
                    id="irr-terms"
                    value={formData.irrTerms}
                    onChange={(e) => setFormData({ ...formData, irrTerms: e.target.value })}
                    placeholder="Describe the specific terms, payment schedule, and conditions for the returns..."
                    rows={4}
                    className={formData.irrTerms.trim().length === 0 ? "border-red-300 focus:border-red-500" : ""}
                  />
                  {formData.irrTerms.trim().length === 0 && (
                    <p className="text-sm text-red-600 mt-1">Return terms must be specified</p>
                  )}
                  <p className="text-sm text-gray-500 mt-1">
                    Include payment frequency, calculation method, and any performance conditions
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="investment-type">Investment Type</Label>
                  <Select 
                    value={formData.investmentType} 
                    onValueChange={(value) => setFormData({ ...formData, investmentType: value as InvestmentType })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Equity">Equity Investment</SelectItem>
                      <SelectItem value="Debt">Debt Investment</SelectItem>
                      <SelectItem value="Mix">Mixed Investment</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-sm text-gray-500 mt-1">
                    {formData.investmentType === "Equity" && "Ownership stake with profit sharing"}
                    {formData.investmentType === "Debt" && "Fixed return loan structure"}
                    {formData.investmentType === "Mix" && "Combination of equity and debt"}
                  </p>
                </div>
                <div>
                  <div className="space-y-2">
                    <div className="text-sm text-gray-500">Return Summary</div>
                    <div className="p-2 bg-gray-50 rounded border">
                      <div className="text-sm font-medium">
                        {formData.targetIRR}% {formData.irrType} return
                      </div>
                      <div className="text-xs text-gray-500">
                        On {formatCurrency(formData.totalInvestment)} investment
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Profit Sharing & Fee Structure */}
              <div className="border rounded-lg p-4 bg-gradient-to-r from-yellow-50 to-orange-50 border-orange-200">
                <h4 className="font-medium mb-3 flex items-center gap-2">
                  <PieChart className="w-4 h-4" />
                  Profit Sharing & Fee Structure
                </h4>
                <p className="text-sm text-gray-600 mb-4">
                  Upon project completion, profits will be distributed according to Luxivana's standard structure:
                </p>
                
                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div className="text-center bg-white p-4 rounded-lg border">
                    <div className="text-2xl font-bold text-green-600 mb-1">{feeConfig.investorShare}%</div>
                    <div className="text-sm font-medium text-gray-700">Investors</div>
                    <div className="text-xs text-gray-500 mt-1">Return distributions</div>
                  </div>
                  <div className="text-center bg-white p-4 rounded-lg border">
                    <div className="text-2xl font-bold text-blue-600 mb-1">{feeConfig.developerShare}%</div>
                    <div className="text-sm font-medium text-gray-700">Developer</div>
                    <div className="text-xs text-gray-500 mt-1">Development fee</div>
                  </div>
                  <div className="text-center bg-white p-4 rounded-lg border">
                    <div className="text-2xl font-bold text-orange-600 mb-1">{feeConfig.luxivanaAdminFee}%</div>
                    <div className="text-sm font-medium text-gray-700">Administrative Fee</div>
                    <div className="text-xs text-gray-500 mt-1">Platform & processing</div>
                  </div>
                </div>

                {/* Fee Calculator */}
                {formData.totalInvestment > 0 && (
                  <div className="bg-white p-4 rounded-lg border">
                    <h5 className="font-medium mb-3 text-sm">Estimated Profit Distribution</h5>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Projected Sale Value</span>
                        <span className="font-medium">{formatCurrency(formData.totalInvestment * 1.6)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Less: Project Investment</span>
                        <span className="font-medium">-{formatCurrency(formData.totalInvestment)}</span>
                      </div>
                      <div className="flex justify-between border-t pt-2 font-medium">
                        <span>Estimated Total Profit</span>
                        <span className="text-green-600">{formatCurrency(formData.totalInvestment * 0.6)}</span>
                      </div>
                      
                      <Separator className="my-2" />
                      
                      <div className="space-y-1">
                        <div className="flex justify-between">
                          <span className="text-gray-600">→ Investor Returns ({feeConfig.investorShare}%)</span>
                          <span className="font-medium text-green-600">{formatCurrency(formData.totalInvestment * 0.6 * (feeConfig.investorShare / 100))}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">→ Developer Fee ({feeConfig.developerShare}%)</span>
                          <span className="font-medium text-blue-600">{formatCurrency(formData.totalInvestment * 0.6 * (feeConfig.developerShare / 100))}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">→ Administrative Fee ({feeConfig.luxivanaAdminFee}%)</span>
                          <span className="font-medium text-orange-600">{formatCurrency(formData.totalInvestment * 0.6 * (feeConfig.luxivanaAdminFee / 100))}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-3 p-2 bg-gray-50 rounded text-xs text-gray-600">
                      <strong>Note:</strong> This example assumes 60% profit margin. Actual distributions will be based on final sale value minus total project costs.
                    </div>
                  </div>
                )}

                <div className="mt-3 text-xs text-gray-600">
                  <strong>Administrative Fee covers:</strong> Platform technology, legal processing, completion management, title transfer services, and regulatory compliance.
                </div>
              </div>

              {/* Terms and Conditions */}
              <div>
                <Label htmlFor="terms-conditions">General Terms & Conditions *</Label>
                <Textarea
                  id="terms-conditions"
                  value={formData.termsAndConditions}
                  onChange={(e) => setFormData({ ...formData, termsAndConditions: e.target.value })}
                  placeholder="Include investment terms, exit provisions, risk factors, regulatory compliance, and other important conditions..."
                  rows={6}
                  className={formData.termsAndConditions.trim().length === 0 ? "border-red-300 focus:border-red-500" : ""}
                />
                {formData.termsAndConditions.trim().length === 0 && (
                  <p className="text-sm text-red-600 mt-1">Terms and conditions must be specified</p>
                )}
                <p className="text-sm text-gray-500 mt-1">
                  Comprehensive terms covering investment conditions, exit strategies, risk disclosures, and legal compliance
                </p>
              </div>

              {/* Investment Summary */}
              <div className="border rounded-lg p-4 bg-gradient-to-r from-blue-50 to-green-50">
                <h4 className="font-medium mb-3 flex items-center gap-2">
                  <Calculator className="w-4 h-4" />
                  Investment Summary
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-gray-500">Total Investment</p>
                    <p className="font-medium text-blue-600">
                      {formatCurrency(formData.totalInvestment)}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500">Target Returns</p>
                    <p className="font-medium text-green-600">
                      {formData.targetIRR}% ({formData.irrType})
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500">Minimum Investment</p>
                    <p className="font-medium text-purple-600">
                      {formatCurrency(formData.minimumInvestment)}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500">Project Duration</p>
                    <p className="font-medium text-orange-600">
                      {formData.projectDuration} months
                    </p>
                  </div>
                </div>
                <div className="mt-3 p-3 bg-white rounded border-l-4 border-blue-500">
                  <p className="text-xs text-gray-600 font-medium">Return Structure:</p>
                  <p className="text-sm text-gray-700 mt-1">
                    {formData.irrTerms || "Return terms not specified"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Step 6: Legal Agreement */}
        <TabsContent value="6" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Legal Agreement & Digital Signature
              </CardTitle>
              <CardDescription>
                Review and accept the terms and conditions, then provide your digital signature
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Terms and Conditions Section */}
              <div className="border rounded-lg p-6 bg-gray-50">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Terms and Conditions
                </h3>
                <div className="max-h-64 overflow-y-auto bg-white p-4 border rounded text-sm leading-relaxed">
                  <h4 className="font-semibold mb-2">Project Development Agreement</h4>
                  <p className="mb-3">
                    By proceeding with this project creation, you acknowledge and agree to the following terms:
                  </p>
                  <div className="space-y-3">
                    <div>
                      <p className="font-medium">1. Project Responsibilities</p>
                      <p className="text-gray-700 ml-4">
                        As the project developer, you are responsible for all project deliverables, 
                        timelines, and compliance with local regulations and building codes.
                      </p>
                    </div>
                    <div>
                      <p className="font-medium">2. Financial Obligations</p>
                      <p className="text-gray-700 ml-4">
                        All financial projections and returns are estimates. Actual results may vary 
                        based on market conditions, construction costs, and project execution.
                      </p>
                    </div>
                    <div>
                      <p className="font-medium">3. Regulatory Compliance</p>
                      <p className="text-gray-700 ml-4">
                        You must ensure all permits, licenses, and regulatory approvals are obtained 
                        before commencing any construction or development activities.
                      </p>
                    </div>
                    <div>
                      <p className="font-medium">4. Milestone Management</p>
                      <p className="text-gray-700 ml-4">
                        Project milestones must be completed within specified timeframes. Delays may 
                        impact funding releases and investor returns.
                      </p>
                    </div>
                    <div>
                      <p className="font-medium">5. Documentation Requirements</p>
                      <p className="text-gray-700 ml-4">
                        All project documentation, progress reports, and financial statements must be 
                        submitted according to the agreed schedule and format.
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2 mt-4">
                  <input
                    type="checkbox"
                    id="accept-terms"
                    checked={formData.legalAgreement.acceptedTerms}
                    onChange={(e) => setFormData({
                      ...formData,
                      legalAgreement: {
                        ...formData.legalAgreement,
                        acceptedTerms: e.target.checked
                      }
                    })}
                    className="w-4 h-4 text-emerald-600 border-gray-300 rounded focus:ring-emerald-500"
                  />
                  <label htmlFor="accept-terms" className="text-sm font-medium">
                    I have read and accept the Terms and Conditions
                  </label>
                  {formData.legalAgreement.acceptedTerms && (
                    <CheckCircle className="w-4 h-4 text-green-500" />
                  )}
                </div>
              </div>

              {/* Risk Disclosure Section */}
              <div className="border rounded-lg p-6 bg-orange-50 border-orange-200">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-orange-600" />
                  Risk Disclosure
                </h3>
                <div className="max-h-48 overflow-y-auto bg-white p-4 border rounded text-sm leading-relaxed">
                  <div className="space-y-3">
                    <div>
                      <p className="font-medium text-red-600">Investment Risks</p>
                      <p className="text-gray-700 ml-4">
                        Real estate development involves significant risks including market volatility, 
                        construction delays, cost overruns, and regulatory changes that may affect project outcomes.
                      </p>
                    </div>
                    <div>
                      <p className="font-medium text-red-600">Financial Risk</p>
                      <p className="text-gray-700 ml-4">
                        There is no guarantee of returns. Investors may lose some or all of their investment. 
                        Past performance does not indicate future results.
                      </p>
                    </div>
                    <div>
                      <p className="font-medium text-red-600">Liquidity Risk</p>
                      <p className="text-gray-700 ml-4">
                        Real estate investments are generally illiquid. Early exit may not be possible 
                        or may result in significant losses.
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2 mt-4">
                  <input
                    type="checkbox"
                    id="accept-risk-disclosure"
                    checked={formData.legalAgreement.acceptedRiskDisclosure}
                    onChange={(e) => setFormData({
                      ...formData,
                      legalAgreement: {
                        ...formData.legalAgreement,
                        acceptedRiskDisclosure: e.target.checked
                      }
                    })}
                    className="w-4 h-4 text-emerald-600 border-gray-300 rounded focus:ring-emerald-500"
                  />
                  <label htmlFor="accept-risk-disclosure" className="text-sm font-medium">
                    I understand and acknowledge the investment risks
                  </label>
                  {formData.legalAgreement.acceptedRiskDisclosure && (
                    <CheckCircle className="w-4 h-4 text-green-500" />
                  )}
                </div>
              </div>

              {/* Privacy Policy Section */}
              <div className="border rounded-lg p-6 bg-blue-50 border-blue-200">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-blue-600" />
                  Privacy Policy
                </h3>
                <div className="max-h-32 overflow-y-auto bg-white p-4 border rounded text-sm leading-relaxed">
                  <p className="mb-2">
                    Your personal information will be collected, stored, and processed in accordance with 
                    applicable privacy laws. We are committed to protecting your privacy and will use your 
                    information only for project management, communication, and regulatory compliance purposes.
                  </p>
                  <p>
                    Your data may be shared with authorized third parties including legal advisors, 
                    auditors, and regulatory bodies as required for project execution and compliance.
                  </p>
                </div>
                
                <div className="flex items-center space-x-2 mt-4">
                  <input
                    type="checkbox"
                    id="accept-privacy"
                    checked={formData.legalAgreement.acceptedPrivacyPolicy}
                    onChange={(e) => setFormData({
                      ...formData,
                      legalAgreement: {
                        ...formData.legalAgreement,
                        acceptedPrivacyPolicy: e.target.checked
                      }
                    })}
                    className="w-4 h-4 text-emerald-600 border-gray-300 rounded focus:ring-emerald-500"
                  />
                  <label htmlFor="accept-privacy" className="text-sm font-medium">
                    I accept the Privacy Policy
                  </label>
                  {formData.legalAgreement.acceptedPrivacyPolicy && (
                    <CheckCircle className="w-4 h-4 text-green-500" />
                  )}
                </div>
              </div>

              {/* Signature Section */}
              <div className="border rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-4">Digital Signature</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="full-name">Full Legal Name *</Label>
                    <Input
                      id="full-name"
                      value={formData.legalAgreement.fullName}
                      onChange={(e) => setFormData({
                        ...formData,
                        legalAgreement: {
                          ...formData.legalAgreement,
                          fullName: e.target.value
                        }
                      })}
                      placeholder="Enter your full legal name"
                      className={formData.legalAgreement.fullName.trim().length === 0 ? "border-red-300 focus:border-red-500" : ""}
                    />
                    {formData.legalAgreement.fullName.trim().length === 0 && (
                      <p className="text-sm text-red-600 mt-1">Full name is required</p>
                    )}
                  </div>
                  
                  <div>
                    <Label htmlFor="signature">Digital Signature *</Label>
                    <Input
                      id="signature"
                      value={formData.legalAgreement.signature}
                      onChange={(e) => setFormData({
                        ...formData,
                        legalAgreement: {
                          ...formData.legalAgreement,
                          signature: e.target.value,
                          signatureDate: e.target.value ? new Date().toISOString() : ""
                        }
                      })}
                      placeholder="Type your full name as signature"
                      className={formData.legalAgreement.signature.trim().length === 0 ? "border-red-300 focus:border-red-500" : ""}
                    />
                    {formData.legalAgreement.signature.trim().length === 0 && (
                      <p className="text-sm text-red-600 mt-1">Signature is required</p>
                    )}
                    <p className="text-sm text-gray-500 mt-1">
                      By typing your name, you are providing a legally binding electronic signature
                    </p>
                  </div>
                </div>

                {formData.legalAgreement.signatureDate && (
                  <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded">
                    <p className="text-sm text-green-700">
                      ✅ Signed on: {new Date(formData.legalAgreement.signatureDate).toLocaleString()}
                    </p>
                  </div>
                )}
              </div>

              {/* Agreement Summary */}
              <div className="border rounded-lg p-4 bg-gradient-to-r from-emerald-50 to-blue-50">
                <h4 className="font-medium mb-3">Agreement Summary</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      {formData.legalAgreement.acceptedTerms ? (
                        <CheckCircle className="w-4 h-4 text-green-500" />
                      ) : (
                        <div className="w-4 h-4 border border-gray-300 rounded-full" />
                      )}
                      <span>Terms & Conditions Accepted</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {formData.legalAgreement.acceptedRiskDisclosure ? (
                        <CheckCircle className="w-4 h-4 text-green-500" />
                      ) : (
                        <div className="w-4 h-4 border border-gray-300 rounded-full" />
                      )}
                      <span>Risk Disclosure Acknowledged</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      {formData.legalAgreement.acceptedPrivacyPolicy ? (
                        <CheckCircle className="w-4 h-4 text-green-500" />
                      ) : (
                        <div className="w-4 h-4 border border-gray-300 rounded-full" />
                      )}
                      <span>Privacy Policy Accepted</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {formData.legalAgreement.signature.trim().length > 0 && formData.legalAgreement.fullName.trim().length > 0 ? (
                        <CheckCircle className="w-4 h-4 text-green-500" />
                      ) : (
                        <div className="w-4 h-4 border border-gray-300 rounded-full" />
                      )}
                      <span>Digital Signature Provided</span>
                    </div>
                  </div>
                </div>
                
                {formData.legalAgreement.acceptedTerms && 
                 formData.legalAgreement.acceptedRiskDisclosure && 
                 formData.legalAgreement.acceptedPrivacyPolicy && 
                 formData.legalAgreement.signature.trim().length > 0 && 
                 formData.legalAgreement.fullName.trim().length > 0 && (
                  <div className="mt-4 p-3 bg-green-100 border border-green-300 rounded">
                    <p className="text-sm font-medium text-green-800">
                      ✅ Legal agreement completed successfully. You may proceed to the next step.
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Step 7: Milestones */}
        <TabsContent value="7" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5" />
                Project Milestones
              </CardTitle>
              <CardDescription>
                Define project milestones to track progress and manage funding releases
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Template Generation */}
              <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                <div>
                  <h4 className="font-medium">Generate from Template</h4>
                  <p className="text-sm text-gray-600">
                    Automatically create milestones based on your project type ({formData.type})
                  </p>
                </div>
                <Button onClick={generateMilestonesFromTemplate} variant="outline">
                  <FileText className="w-4 h-4 mr-2" />
                  Generate Milestones
                </Button>
              </div>

              {/* Milestone Summary */}
              {formData.milestones.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-blue-600">{formData.milestones.length}</p>
                    <p className="text-sm text-gray-500">Total Milestones</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-green-600">
                      {formatCurrency(getTotalProjectRevenues())}
                    </p>
                    <p className="text-sm text-gray-500">Total Revenues</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-red-600">
                      {formatCurrency(getTotalProjectExpenditures())}
                    </p>
                    <p className="text-sm text-gray-500">Total Expenditures</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-purple-600">
                      {formatCurrency(getTotalProjectRevenues() - getTotalProjectExpenditures())}
                    </p>
                    <p className="text-sm text-gray-500">Net Cash Flow</p>
                  </div>
                </div>
              )}

              {/* Milestones List */}
              <div className="space-y-3">
                {formData.milestones.map((milestone, index) => (
                  <div key={milestone.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-sm font-medium text-gray-500">#{index + 1}</span>
                          <h4 className="font-medium">{milestone.title}</h4>
                          <Badge className={cn("text-xs", priorityColors[milestone.priority])}>
                            {milestone.priority}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{milestone.description}</p>
                        <div className="grid grid-cols-3 gap-4 text-xs text-gray-500 mb-2">
                          <div>
                            <span className="font-medium">Planned:</span> {milestone.plannedDate}
                          </div>
                          <div>
                            <span className="font-medium">Due:</span> {milestone.dueDate}
                          </div>
                          <div>
                            <span className="font-medium">Budget:</span> {formatCurrency(milestone.budgetAllocated)}
                          </div>
                        </div>
                        {/* Financial Summary */}
                        <div className="grid grid-cols-3 gap-4 text-xs">
                          <div className="text-green-600">
                            <span className="font-medium">Revenues:</span> {formatCurrency(milestone.financials.revenues.reduce((sum, r) => sum + r.amount, 0))}
                          </div>
                          <div className="text-red-600">
                            <span className="font-medium">Expenditures:</span> {formatCurrency(milestone.financials.expenditures.reduce((sum, e) => sum + e.amount, 0))}
                          </div>
                          <div className="text-blue-600">
                            <span className="font-medium">Net Cash Flow:</span> {formatCurrency(milestone.financials.cashFlow.netCashFlow)}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setSelectedMilestoneId(milestone.id);
                            setIsFinancialDialogOpen(true);
                          }}
                        >
                          <DollarSign className="w-4 h-4 mr-1" />
                          Financials
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeMilestone(milestone.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Add Custom Milestone */}
              <Dialog open={isAddMilestoneOpen} onOpenChange={setIsAddMilestoneOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline" className="w-full">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Custom Milestone
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Add Custom Milestone</DialogTitle>
                    <DialogDescription>
                      Create a custom milestone for your project
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="milestone-title">Title</Label>
                      <Input
                        id="milestone-title"
                        value={newMilestone.title || ""}
                        onChange={(e) => setNewMilestone({ ...newMilestone, title: e.target.value })}
                        placeholder="Milestone title"
                      />
                    </div>
                    <div>
                      <Label htmlFor="milestone-description">Description</Label>
                      <Textarea
                        id="milestone-description"
                        value={newMilestone.description || ""}
                        onChange={(e) => setNewMilestone({ ...newMilestone, description: e.target.value })}
                        placeholder="Milestone description"
                        rows={2}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="milestone-planned">Planned Date</Label>
                        <Input
                          id="milestone-planned"
                          type="date"
                          value={newMilestone.plannedDate || ""}
                          onChange={(e) => setNewMilestone({ ...newMilestone, plannedDate: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label htmlFor="milestone-due">Due Date</Label>
                        <Input
                          id="milestone-due"
                          type="date"
                          value={newMilestone.dueDate || ""}
                          onChange={(e) => setNewMilestone({ ...newMilestone, dueDate: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="milestone-priority">Priority</Label>
                        <Select 
                          value={newMilestone.priority || "medium"} 
                          onValueChange={(value) => setNewMilestone({ ...newMilestone, priority: value as any })}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="low">Low</SelectItem>
                            <SelectItem value="medium">Medium</SelectItem>
                            <SelectItem value="high">High</SelectItem>
                            <SelectItem value="critical">Critical</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="milestone-budget">Budget</Label>
                        <Input
                          id="milestone-budget"
                          type="number"
                          value={newMilestone.budgetAllocated || 0}
                          onChange={(e) => setNewMilestone({ ...newMilestone, budgetAllocated: Number(e.target.value) })}
                          placeholder="0"
                        />
                      </div>
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setIsAddMilestoneOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={addCustomMilestone}>Add Milestone</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>

              {/* Financial Management Dialog */}
              <Dialog open={isFinancialDialogOpen} onOpenChange={setIsFinancialDialogOpen}>
                <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>
                      Milestone Financial Management
                    </DialogTitle>
                    <DialogDescription>
                      Manage revenues and expenditures for{' '}
                      {selectedMilestoneId && 
                        formData.milestones.find(m => m.id === selectedMilestoneId)?.title}
                    </DialogDescription>
                  </DialogHeader>
                  
                  {selectedMilestoneId && (() => {
                    const milestone = formData.milestones.find(m => m.id === selectedMilestoneId);
                    if (!milestone) return null;
                    
                    return (
                      <div className="space-y-6">
                        <Tabs defaultValue="revenues" className="w-full">
                          <TabsList className="grid w-full grid-cols-2">
                            <TabsTrigger value="revenues">Revenues</TabsTrigger>
                            <TabsTrigger value="expenditures">Expenditures</TabsTrigger>
                          </TabsList>
                          
                          <TabsContent value="revenues" className="space-y-4">
                            <div className="flex justify-between items-center">
                              <h4 className="font-medium">Revenue Streams</h4>
                              <Button 
                                size="sm"
                                onClick={() => {
                                  const newRevenue = {
                                    description: 'New Revenue Source',
                                    amount: 0,
                                    category: 'sales' as const,
                                    timing: 'milestone_completion' as const
                                  };
                                  addRevenueToMilestone(selectedMilestoneId, newRevenue);
                                }}
                              >
                                <Plus className="w-4 h-4 mr-1" />
                                Add Revenue
                              </Button>
                            </div>
                            
                            <div className="space-y-3 max-h-96 overflow-y-auto">
                              {milestone.financials.revenues.map((revenue, index) => (
                                <div key={revenue.id} className="border rounded-lg p-4 bg-gray-50">
                                  <div className="grid grid-cols-1 md:grid-cols-4 gap-3 items-center">
                                    <div>
                                      <label className="text-xs font-medium text-gray-500 block mb-1">Description</label>
                                      <Input
                                        placeholder="Revenue description"
                                        value={revenue.description}
                                        onChange={(e) => {
                                          const updated = [...milestone.financials.revenues];
                                          updated[index] = { ...revenue, description: e.target.value };
                                          updateMilestoneRevenues(selectedMilestoneId, updated);
                                        }}
                                      />
                                    </div>
                                    <div>
                                      <label className="text-xs font-medium text-gray-500 block mb-1">Amount</label>
                                      <Input
                                        type="number"
                                        placeholder="Amount"
                                        value={revenue.amount}
                                        onChange={(e) => {
                                          const updated = [...milestone.financials.revenues];
                                          updated[index] = { ...revenue, amount: parseFloat(e.target.value) || 0 };
                                          updateMilestoneRevenues(selectedMilestoneId, updated);
                                        }}
                                      />
                                    </div>
                                    <div>
                                      <label className="text-xs font-medium text-gray-500 block mb-1">Timing</label>
                                      <select
                                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                                        value={revenue.timing}
                                        onChange={(e) => {
                                          const updated = [...milestone.financials.revenues];
                                          updated[index] = { ...revenue, timing: e.target.value as 'milestone_start' | 'milestone_completion' | 'ongoing' };
                                          updateMilestoneRevenues(selectedMilestoneId, updated);
                                        }}
                                      >
                                        <option value="milestone_start">At Start</option>
                                        <option value="milestone_completion">At Completion</option>
                                        <option value="ongoing">Ongoing</option>
                                      </select>
                                    </div>
                                    <div className="flex justify-center">
                                      <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => {
                                          const updated = milestone.financials.revenues.filter(r => r.id !== revenue.id);
                                          updateMilestoneRevenues(selectedMilestoneId, updated);
                                        }}
                                      >
                                        <Trash2 className="w-4 h-4" />
                                      </Button>
                                    </div>
                                  </div>
                                </div>
                              ))}
                              {milestone.financials.revenues.length === 0 && (
                                <div className="text-center py-8 text-gray-500">
                                  No revenue streams added yet. Click "Add Revenue" to get started.
                                </div>
                              )}
                            </div>
                          </TabsContent>
                          
                          <TabsContent value="expenditures" className="space-y-4">
                            <div className="flex justify-between items-center">
                              <h4 className="font-medium">Expenditures</h4>
                              <Button 
                                size="sm"
                                onClick={() => {
                                  const newExpenditure = {
                                    description: 'New Expenditure',
                                    amount: 0,
                                    category: 'materials' as const,
                                    timing: 'milestone_completion' as const
                                  };
                                  addExpenditureToMilestone(selectedMilestoneId, newExpenditure);
                                }}
                              >
                                <Plus className="w-4 h-4 mr-1" />
                                Add Expenditure
                              </Button>
                            </div>
                            
                            <div className="space-y-3 max-h-96 overflow-y-auto">
                              {milestone.financials.expenditures.map((expenditure, index) => (
                                <div key={expenditure.id} className="border rounded-lg p-4 bg-gray-50">
                                  <div className="grid grid-cols-1 md:grid-cols-4 gap-3 items-center">
                                    <div>
                                      <label className="text-xs font-medium text-gray-500 block mb-1">Description</label>
                                      <Input
                                        placeholder="Expenditure description"
                                        value={expenditure.description}
                                        onChange={(e) => {
                                          const updated = [...milestone.financials.expenditures];
                                          updated[index] = { ...expenditure, description: e.target.value };
                                          updateMilestoneExpenditures(selectedMilestoneId, updated);
                                        }}
                                      />
                                    </div>
                                    <div>
                                      <label className="text-xs font-medium text-gray-500 block mb-1">Amount</label>
                                      <Input
                                        type="number"
                                        placeholder="Amount"
                                        value={expenditure.amount}
                                        onChange={(e) => {
                                          const updated = [...milestone.financials.expenditures];
                                          updated[index] = { ...expenditure, amount: parseFloat(e.target.value) || 0 };
                                          updateMilestoneExpenditures(selectedMilestoneId, updated);
                                        }}
                                      />
                                    </div>
                                    <div>
                                      <label className="text-xs font-medium text-gray-500 block mb-1">Timing</label>
                                      <select
                                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                                        value={expenditure.timing}
                                        onChange={(e) => {
                                          const updated = [...milestone.financials.expenditures];
                                          updated[index] = { ...expenditure, timing: e.target.value as 'milestone_start' | 'milestone_completion' | 'ongoing' };
                                          updateMilestoneExpenditures(selectedMilestoneId, updated);
                                        }}
                                      >
                                        <option value="milestone_start">At Start</option>
                                        <option value="milestone_completion">At Completion</option>
                                        <option value="ongoing">Ongoing</option>
                                      </select>
                                    </div>
                                    <div className="flex justify-center">
                                      <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => {
                                          const updated = milestone.financials.expenditures.filter(e => e.id !== expenditure.id);
                                          updateMilestoneExpenditures(selectedMilestoneId, updated);
                                        }}
                                      >
                                        <Trash2 className="w-4 h-4" />
                                      </Button>
                                    </div>
                                  </div>
                                </div>
                              ))}
                              {milestone.financials.expenditures.length === 0 && (
                                <div className="text-center py-8 text-gray-500">
                                  No expenditures added yet. Click "Add Expenditure" to get started.
                                </div>
                              )}
                            </div>
                          </TabsContent>
                        </Tabs>

                        {/* Financial Summary - Always Visible */}
                        <div className="border-t pt-6">
                          <h4 className="font-semibold text-lg mb-4">Financial Summary</h4>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                            <Card>
                              <CardContent className="pt-6">
                                <div className="text-2xl font-bold text-green-600">
                                  {formatCurrency(milestone.financials.revenues.reduce((sum, r) => sum + r.amount, 0))}
                                </div>
                                <p className="text-xs text-muted-foreground">Total Revenues</p>
                                <p className="text-xs text-gray-500 mt-1">
                                  {milestone.financials.revenues.length} revenue stream(s)
                                </p>
                              </CardContent>
                            </Card>
                            <Card>
                              <CardContent className="pt-6">
                                <div className="text-2xl font-bold text-red-600">
                                  {formatCurrency(milestone.financials.expenditures.reduce((sum, e) => sum + e.amount, 0))}
                                </div>
                                <p className="text-xs text-muted-foreground">Total Expenditures</p>
                                <p className="text-xs text-gray-500 mt-1">
                                  {milestone.financials.expenditures.length} expenditure(s)
                                </p>
                              </CardContent>
                            </Card>
                            <Card>
                              <CardContent className="pt-6">
                                <div className={`text-2xl font-bold ${milestone.financials.cashFlow.netCashFlow >= 0 ? 'text-blue-600' : 'text-orange-600'}`}>
                                  {formatCurrency(milestone.financials.cashFlow.netCashFlow)}
                                </div>
                                <p className="text-xs text-muted-foreground">Net Cash Flow</p>
                                <p className="text-xs text-gray-500 mt-1">
                                  {milestone.financials.cashFlow.netCashFlow >= 0 ? 'Positive' : 'Negative'} flow
                                </p>
                              </CardContent>
                            </Card>
                          </div>
                          
                          {/* Detailed Breakdown */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Card>
                              <CardHeader>
                                <CardTitle className="text-sm">Revenue Breakdown</CardTitle>
                              </CardHeader>
                              <CardContent>
                                <div className="space-y-2 max-h-40 overflow-y-auto">
                                  {milestone.financials.revenues.length > 0 ? (
                                    milestone.financials.revenues.map((revenue) => (
                                      <div key={revenue.id} className="flex justify-between text-sm">
                                        <span className="truncate mr-2">{revenue.description}</span>
                                        <span className="text-green-600 font-medium">{formatCurrency(revenue.amount)}</span>
                                      </div>
                                    ))
                                  ) : (
                                    <p className="text-sm text-gray-500 italic">No revenues added</p>
                                  )}
                                </div>
                              </CardContent>
                            </Card>
                            
                            <Card>
                              <CardHeader>
                                <CardTitle className="text-sm">Expenditure Breakdown</CardTitle>
                              </CardHeader>
                              <CardContent>
                                <div className="space-y-2 max-h-40 overflow-y-auto">
                                  {milestone.financials.expenditures.length > 0 ? (
                                    milestone.financials.expenditures.map((expenditure) => (
                                      <div key={expenditure.id} className="flex justify-between text-sm">
                                        <span className="truncate mr-2">{expenditure.description}</span>
                                        <span className="text-red-600 font-medium">{formatCurrency(expenditure.amount)}</span>
                                      </div>
                                    ))
                                  ) : (
                                    <p className="text-sm text-gray-500 italic">No expenditures added</p>
                                  )}
                                </div>
                              </CardContent>
                            </Card>
                          </div>
                        </div>
                      </div>
                    );
                  })()}
                  
                  <DialogFooter className="gap-2">
                    <Button variant="outline" onClick={() => setIsFinancialDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button 
                      onClick={() => {
                        // Save the financial data (already saved in real-time)
                        setIsFinancialDialogOpen(false);
                      }}
                      className="bg-blue-600 hover:bg-blue-700"
                    >
                      Save & Close
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Navigation */}
      <div className="flex justify-between items-center">
        <Button
          variant="outline"
          onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
          disabled={currentStep === 1}
        >
          Previous
        </Button>
        
        <div className="text-sm text-gray-500 bg-gray-50 px-3 py-1 rounded">
          {currentStep < 7 ? (
            canProceedToStep(currentStep + 1) ? (
              "✅ Ready to proceed"
            ) : (
              "❌ Please fill required fields"
            )
          ) : (
            formData.milestones.length > 0 ? "✅ Ready to create project" : "Add at least one milestone"
          )}
        </div>
        
        {currentStep < 7 ? (
          <Button
            onClick={() => setCurrentStep(currentStep + 1)}
            disabled={!canProceedToStep(currentStep + 1)}
          >
            Next
          </Button>
        ) : (
          <Button 
            onClick={handleSubmit} 
            className="bg-emerald-600 hover:bg-emerald-700"
            disabled={formData.milestones.length === 0}
          >
            Create Project
          </Button>
        )}
      </div>
    </div>
  )
}