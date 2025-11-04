"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Building2,
  DollarSign,
  Eye,
  Plus,
  Target,
  FileText,
} from "lucide-react"
import { cn } from "@/lib/utils"

// Template milestone data
interface TemplateMilestone {
  title: string
  description: string
  priority: "low" | "medium" | "high" | "critical"
  budgetAllocated: number
}

interface MilestoneTemplate {
  id: string
  name: string
  description: string
  projectType: string
  milestones: TemplateMilestone[]
}

// Sample milestone templates for different project types
const milestoneTemplates: MilestoneTemplate[] = [
  {
    id: "residential-duplex",
    name: "Residential Duplex Development",
    description: "Standard milestone template for duplex residential projects",
    projectType: "Residential",
    milestones: [
      {
        title: "Site Preparation & Foundation",
        description: "Complete site clearing, excavation, and foundation work including all necessary permits and utility connections.",
        priority: "high",
        budgetAllocated: 500000
      },
      {
        title: "Structural Framework",
        description: "Complete structural steel and concrete work for both duplex units including floor slabs and roof structure.",
        priority: "high",
        budgetAllocated: 800000
      },
      {
        title: "External Envelope & Roofing",
        description: "Complete external walls, windows, doors, and roofing for weather protection of both duplex units.",
        priority: "medium",
        budgetAllocated: 600000
      },
      {
        title: "MEP Services Installation",
        description: "Complete mechanical, electrical, and plumbing rough-in for both units including HVAC, electrical panels, and plumbing infrastructure.",
        priority: "medium",
        budgetAllocated: 450000
      },
      {
        title: "Interior Fit-out & Finishes",
        description: "Complete interior finishes including flooring, painting, kitchen and bathroom installation, and final fixtures for both units.",
        priority: "medium",
        budgetAllocated: 750000
      },
      {
        title: "Final Inspections & Handover",
        description: "Complete all final inspections, obtain occupancy certificates, and prepare units for rental or sale including landscaping and final cleaning.",
        priority: "critical",
        budgetAllocated: 150000
      }
    ]
  },
  {
    id: "commercial-office",
    name: "Commercial Office Building",
    description: "Standard milestone template for commercial office developments",
    projectType: "Commercial",
    milestones: [
      {
        title: "Site Preparation & Deep Foundation",
        description: "Site clearing, excavation, and deep foundation work for multi-story commercial building including piling and shoring.",
        priority: "critical",
        budgetAllocated: 2500000
      },
      {
        title: "Structural Core & Podium",
        description: "Complete concrete core walls, podium level construction, and structural steel framework for lower levels.",
        priority: "critical",
        budgetAllocated: 8000000
      },
      {
        title: "Tower Structure - Levels 1-15",
        description: "Structural steel and concrete work for office tower levels 1-15 including floor slabs and vertical services.",
        priority: "high",
        budgetAllocated: 12000000
      },
      {
        title: "Tower Structure - Levels 16-30",
        description: "Complete upper tower structural work including roof structure, plant rooms, and communications facilities.",
        priority: "high",
        budgetAllocated: 10000000
      },
      {
        title: "External Facade & Curtain Wall",
        description: "Install external facade, curtain wall systems, windows, and weatherproofing for entire building.",
        priority: "high",
        budgetAllocated: 6000000
      },
      {
        title: "MEP Systems & Infrastructure",
        description: "Complete building services including HVAC, electrical, plumbing, fire safety, and IT infrastructure.",
        priority: "medium",
        budgetAllocated: 8500000
      },
      {
        title: "Interior Fit-out & Common Areas",
        description: "Complete lobby, common areas, base building services, and prepare shell office spaces for tenant fit-out.",
        priority: "medium",
        budgetAllocated: 4000000
      },
      {
        title: "Final Testing & Handover",
        description: "Complete building commissioning, obtain occupancy certificate, and prepare for tenant occupation.",
        priority: "critical",
        budgetAllocated: 1000000
      }
    ]
  },
  {
    id: "infrastructure-solar",
    name: "Solar Farm Infrastructure",
    description: "Standard milestone template for utility-scale solar farm projects",
    projectType: "Special Purpose",
    milestones: [
      {
        title: "Site Survey & Environmental Assessment",
        description: "Complete topographic survey, environmental impact assessment, and obtain necessary approvals.",
        priority: "critical",
        budgetAllocated: 500000
      },
      {
        title: "Grid Connection & Substation",
        description: "Design and construct grid connection infrastructure including substation and transmission lines.",
        priority: "critical",
        budgetAllocated: 15000000
      },
      {
        title: "Site Preparation & Civil Works",
        description: "Site clearing, access roads, drainage, and foundation preparation for solar panel installation.",
        priority: "high",
        budgetAllocated: 8000000
      },
      {
        title: "Solar Panel Installation - Phase 1",
        description: "Install first 50% of solar panels including mounting systems, trackers, and DC cabling.",
        priority: "high",
        budgetAllocated: 25000000
      },
      {
        title: "Solar Panel Installation - Phase 2",
        description: "Complete remaining solar panel installation and DC electrical infrastructure.",
        priority: "high",
        budgetAllocated: 25000000
      },
      {
        title: "Inverter & Control Systems",
        description: "Install inverters, SCADA systems, monitoring equipment, and control infrastructure.",
        priority: "medium",
        budgetAllocated: 5000000
      },
      {
        title: "Testing & Commissioning",
        description: "Complete system testing, performance validation, and handover to operations team.",
        priority: "critical",
        budgetAllocated: 1500000
      }
    ]
  }
]

const priorityColors = {
  low: "bg-gray-100 text-gray-700",
  medium: "bg-blue-100 text-blue-700",
  high: "bg-orange-100 text-orange-700",
  critical: "bg-red-100 text-red-700"
}

interface MilestoneTemplateLibraryProps {
  onTemplateSelect?: (template: MilestoneTemplate) => void
}

export function MilestoneTemplateLibrary({ onTemplateSelect }: MilestoneTemplateLibraryProps) {
  const [selectedTemplate, setSelectedTemplate] = useState<MilestoneTemplate | null>(null)
  const [filterType, setFilterType] = useState<string>("all")
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false)

  const filteredTemplates = milestoneTemplates.filter(template => 
    filterType === "all" || template.projectType === filterType
  )

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0
    }).format(amount)
  }

  const getTotalBudget = (template: MilestoneTemplate) => {
    return template.milestones.reduce((sum, m) => sum + m.budgetAllocated, 0)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <FileText className="w-6 h-6 text-blue-600" />
            Milestone Templates
          </h2>
          <p className="text-gray-600">
            Pre-built milestone templates for different project types
          </p>
        </div>
        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Filter by project type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Project Types</SelectItem>
            <SelectItem value="Residential">Residential</SelectItem>
            <SelectItem value="Commercial">Commercial</SelectItem>
            <SelectItem value="Industrial">Industrial</SelectItem>
            <SelectItem value="Special Purpose">Special Purpose</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Template Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTemplates.map((template) => (
          <Card key={template.id} className="relative">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{template.name}</CardTitle>
                  <CardDescription className="mt-2">
                    {template.description}
                  </CardDescription>
                </div>
                <Badge variant="outline">{template.projectType}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Template Stats */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Target className="w-4 h-4 text-blue-600" />
                  <div>
                    <p className="font-medium">{template.milestones.length}</p>
                    <p className="text-gray-500">Milestones</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-green-600" />
                  <div>
                    <p className="font-medium">{formatCurrency(getTotalBudget(template))}</p>
                    <p className="text-gray-500">Total Budget</p>
                  </div>
                </div>
              </div>

              {/* Sample Milestones Preview */}
              <div className="space-y-2">
                <p className="text-sm font-medium text-gray-700">Sample Milestones:</p>
                <div className="space-y-1">
                  {template.milestones.slice(0, 3).map((milestone, index) => (
                    <div key={index} className="text-xs text-gray-600 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                      <span className="truncate flex-1">{milestone.title}</span>
                      <Badge className={cn("text-xs", priorityColors[milestone.priority])}>
                        {milestone.priority}
                      </Badge>
                    </div>
                  ))}
                  {template.milestones.length > 3 && (
                    <div className="text-xs text-gray-500 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-gray-300" />
                      <span>+{template.milestones.length - 3} more milestones</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSelectedTemplate(template)
                    setIsViewDialogOpen(true)
                  }}
                  className="flex-1"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  Preview
                </Button>
                <Button
                  size="sm"
                  onClick={() => onTemplateSelect?.(template)}
                  className="flex-1"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Use Template
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredTemplates.length === 0 && (
        <div className="text-center py-12">
          <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No templates found</h3>
          <p className="text-gray-500">No milestone templates match your current filter criteria.</p>
          <Button
            variant="outline"
            onClick={() => setFilterType("all")}
            className="mt-4"
          >
            Show All Templates
          </Button>
        </div>
      )}

      {/* Template Preview Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="sm:max-w-[800px] max-h-[80vh] overflow-y-auto">
          {selectedTemplate && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  {selectedTemplate.name}
                </DialogTitle>
                <DialogDescription>
                  {selectedTemplate.description} • {selectedTemplate.milestones.length} milestones
                </DialogDescription>
              </DialogHeader>

              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="milestones">Milestone Details</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-4">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <p className="text-2xl font-bold text-blue-600">{selectedTemplate.milestones.length}</p>
                      <p className="text-sm text-gray-500">Total Milestones</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-green-600">
                        {formatCurrency(getTotalBudget(selectedTemplate))}
                      </p>
                      <p className="text-sm text-gray-500">Total Budget</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-red-600">
                        {selectedTemplate.milestones.filter(m => m.priority === 'critical').length}
                      </p>
                      <p className="text-sm text-gray-500">Critical Milestones</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-medium">Template Features:</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div className="space-y-2">
                        <p className="font-medium text-green-600">✅ Pre-configured Milestones</p>
                        <p className="text-gray-600">Ready-to-use milestone structure with proven sequences</p>
                      </div>
                      <div className="space-y-2">
                        <p className="font-medium text-blue-600">📊 Budget Allocation</p>
                        <p className="text-gray-600">Industry-standard budget distribution across milestones</p>
                      </div>
                      <div className="space-y-2">
                        <p className="font-medium text-purple-600">🎯 Priority Levels</p>
                        <p className="text-gray-600">Appropriate priority assignment for risk management</p>
                      </div>
                      <div className="space-y-2">
                        <p className="font-medium text-orange-600">⏱️ Timeline Ready</p>
                        <p className="text-gray-600">Structured for easy date assignment and scheduling</p>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="milestones" className="space-y-4">
                  <div className="space-y-3">
                    {selectedTemplate.milestones.map((milestone, index) => (
                      <Card key={index}>
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex-1">
                              <h4 className="font-medium text-sm">{milestone.title}</h4>
                              <p className="text-xs text-gray-600 mt-1">{milestone.description}</p>
                            </div>
                            <div className="flex flex-col items-end gap-1 ml-4">
                              <Badge className={cn("text-xs", priorityColors[milestone.priority])}>
                                {milestone.priority}
                              </Badge>
                              <p className="text-xs font-medium text-green-600">
                                {formatCurrency(milestone.budgetAllocated)}
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>

              <DialogFooter>
                <Button variant="outline" onClick={() => setIsViewDialogOpen(false)}>
                  Close
                </Button>
                <Button onClick={() => {
                  onTemplateSelect?.(selectedTemplate)
                  setIsViewDialogOpen(false)
                }}>
                  <Plus className="w-4 h-4 mr-2" />
                  Use This Template
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}