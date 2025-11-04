"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, Building2, Users, TrendingUp, DollarSign } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"

interface ProjectDetailProps {
  projectId?: string
  onBack: () => void
}

const hardyStProject = {
  id: "proj-004",
  name: "25 Hardy St Duplex",
  shortSummary: "Premium duplex development featuring two luxury residential units with modern amenities and prime location.",
  totalInvestment: 2850000, // Corrected to actual project value
  targetIRR: 18.5, // Corrected to match sample data
  investors: 2, // Corrected to match sample data
  progress: 100, // Updated to show completed project
  status: "Completed",
  location: "South Yarra, VIC",
  type: "Real Estate",
  investmentType: "Development",
  duration: "36 months", // Corrected to match actual timeline (2026-2027)
  minInvestment: 100000,
  startDate: "2023-04-01",
  expectedCompletion: "2027-05-03", // Corrected to match final milestone due date
  raisedAmount: 2850000,
  milestones: {
    completed: 2,
    total: 2,
    delayed: 0
  }
}

function getStatusColor(status: string) {
  switch (status) {
    case "completed":
      return "bg-green-100 text-green-800"
    case "in_progress":
    case "In Progress": 
      return "bg-blue-100 text-blue-800"
    case "delayed":
      return "bg-red-100 text-red-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

export function ProjectDetailWithMilestones({ projectId = "proj-004", onBack }: ProjectDetailProps) {
  const { user } = useAuth()
  const project = hardyStProject

  if (!project) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Project Not Found</h1>
          <p className="text-gray-600">The requested project could not be found.</p>
        </div>
      </div>
    )
  }

  const progressPercentage = Math.round(project.progress)

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="sm" onClick={onBack}>
                <ArrowLeft className="h-4 w-4 mr-2" />
              </Button>
              <Building2 className="h-6 w-6 text-blue-600" />
              <div>
                <h1 className="text-xl font-bold text-gray-900">{project.name}</h1>
                <p className="text-sm text-gray-600">{project.shortSummary}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="outline" className={getStatusColor(project.status)}>
                {project.status}
              </Badge>
            </div>
          </div>

          {/* Key Metrics Row */}
          <div className="grid grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-sm text-gray-500 mb-1">Total Investment</div>
              <div className="text-2xl font-bold text-gray-900">
                ${(project.totalInvestment / 1000000).toFixed(2)}M
              </div>
              <div className="text-xs text-gray-400">AUD</div>
            </div>
            
            <div className="text-center">
              <div className="text-sm text-gray-500 mb-1">Progress</div>
              <div className="text-2xl font-bold text-gray-900">{progressPercentage}%</div>
            </div>
            
            <div className="text-center">
              <div className="text-sm text-gray-500 mb-1">Target IRR</div>
              <div className="text-2xl font-bold text-gray-900">{project.targetIRR}%</div>
            </div>
            
            <div className="text-center">
              <div className="text-sm text-gray-500 mb-1">Investors</div>
              <div className="text-2xl font-bold text-gray-900">{project.investors}</div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="milestones">Milestones</TabsTrigger>
            <TabsTrigger value="financial">Financial</TabsTrigger>
            <TabsTrigger value="investors">Investors</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="documents">Documents</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Project Overview</CardTitle>
                <CardDescription>Comprehensive project information and current status</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold text-lg mb-3">Project Details</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Type:</span>
                        <span className="font-medium">Real Estate</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Investment Type:</span>
                        <span className="font-medium">Development</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Duration:</span>
                        <span className="font-medium">18 months</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Min Investment:</span>
                        <span className="font-medium">$100,000</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Location:</span>
                        <span className="font-medium">25 Hardy Street, South Yarra NSW 2000 Sydney, NSW, Australia</span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-lg mb-3">Progress Summary</h3>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between mb-2">
                          <span className="text-sm text-gray-600">Overall Progress</span>
                          <span className="text-sm font-medium">100%</span>
                        </div>
                        <Progress value={100} className="h-3" />
                      </div>
                      
                      <div className="grid grid-cols-1 gap-4">
                        <div className="text-center p-3 bg-green-50 rounded-lg">
                          <div className="text-sm text-gray-600">Completed</div>
                          <div className="text-lg font-bold">2</div>
                          <div className="text-xs text-gray-500">of 2 milestones</div>
                        </div>
                      </div>
                      
                      <div>
                        <div className="flex justify-between mb-2">
                          <span className="text-sm text-gray-600">Budget Utilization</span>
                          <span className="text-sm font-medium">100%</span>
                        </div>
                        <div className="text-xs text-gray-500 flex justify-between">
                          <span>Spent: $2,850,000</span>
                          <span>Remaining: $0</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <h3 className="font-semibold text-lg mb-3">Recent Milestone Activity</h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 p-3 border rounded-lg bg-green-50">
                      <div className="w-3 h-3 rounded-full bg-green-500" />
                      <div className="flex-1">
                        <div className="font-medium">Site Preparation & Foundation</div>
                        <div className="text-sm text-gray-600">Completed on Jul 19, 2026</div>
                      </div>
                      <Badge className="bg-green-500 hover:bg-green-600">Completed</Badge>
                    </div>

                    <div className="flex items-center space-x-3 p-3 border rounded-lg bg-green-50">
                      <div className="w-3 h-3 rounded-full bg-green-500" />
                      <div className="flex-1">
                        <div className="font-medium">Final Inspections & Handover</div>
                        <div className="text-sm text-gray-600">Completed on Apr 19, 2027</div>
                      </div>
                      <Badge className="bg-green-500 hover:bg-green-600">Completed</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="milestones" className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-semibold">Project Milestones</h2>
                  <p className="text-sm text-gray-600">Manage and track all project milestones</p>
                </div>
              </div>

              {/* Milestone Summary */}
              <div className="grid grid-cols-4 gap-4 mb-8">
                <div className="text-center">
                  <div className="text-2xl font-bold">2</div>
                  <div className="text-sm text-gray-600">Completed</div>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl font-bold">0</div>
                  <div className="text-sm text-gray-600">In Progress</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">0</div>
                  <div className="text-sm text-gray-600">Pending</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">0</div>
                  <div className="text-sm text-gray-600">Delayed</div>
                </div>
              </div>

              {/* Milestone Details */}
              <div className="space-y-6">
                {/* Milestone 1 - Site Preparation & Foundation */}
                <div className="border rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center text-white text-sm mt-1">
                      ✓
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold mb-1">Site Preparation & Foundation - completed</h3>
                      <p className="text-sm text-gray-600 mb-3">Site clearing, excavation, and foundation work</p>
                      
                      <div className="mb-3">
                        <div className="text-sm text-gray-600 mb-1">Progress</div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-green-500 h-2 rounded-full w-full"></div>
                        </div>
                        <div className="text-right text-sm text-gray-600 mt-1">100%</div>
                      </div>
                      
                      <div className="grid grid-cols-4 gap-4 text-sm">
                        <div>
                          <div className="text-gray-600">Planned Date</div>
                          <div>02-08-2026</div>
                        </div>
                        <div>
                          <div className="text-gray-600">Actual Date</div>
                          <div>03-08-2026</div>
                        </div>
                        <div>
                          <div className="text-gray-600">Budget</div>
                          <div>$1,715,000</div>
                        </div>
                        <div>
                          <div className="text-gray-600">Spent</div>
                          <div>$1,715,000</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Milestone 2 - Final Inspections & Handover */}
                <div className="border rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center text-white text-sm mt-1">
                      ✓
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold mb-1">Final Inspections & Handover - completed</h3>
                      <p className="text-sm text-gray-600 mb-3">Architectural plans and council development approval</p>
                      
                      <div className="mb-3">
                        <div className="text-sm text-gray-600 mb-1">Progress</div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-green-500 h-2 rounded-full w-full"></div>
                        </div>
                        <div className="text-right text-sm text-gray-600 mt-1">100%</div>
                      </div>
                      
                      <div className="grid grid-cols-4 gap-4 text-sm">
                        <div>
                          <div className="text-gray-600">Planned Date</div>
                          <div>03-05-2027</div>
                        </div>
                        <div>
                          <div className="text-gray-600">Actual Date</div>
                          <div>04-05-2027</div>
                        </div>
                        <div>
                          <div className="text-gray-600">Budget</div>
                          <div>$1,140,000</div>
                        </div>
                        <div>
                          <div className="text-gray-600">Spent</div>
                          <div>$1,140,000</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Add New Milestone Button */}
              <div className="mt-6 text-center">
                <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                  + Add New Milestone
                </button>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="financial" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Investment Summary */}
              <Card>
                <CardHeader>
                  <CardTitle>Investment Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Total Project Value</span>
                      <span className="font-semibold">$2,850,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Amount Raised</span>
                      <span className="font-semibold text-green-600">$2,850,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Target IRR</span>
                      <span className="font-semibold">18.5%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Investment Period</span>
                      <span className="font-semibold">18 months</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-4">
                      <div className="bg-green-600 h-2 rounded-full w-full"></div>
                    </div>
                    <div className="text-sm text-green-600 text-center">100% Funded</div>
                  </div>
                </CardContent>
              </Card>

              {/* Cost Breakdown */}
              <Card>
                <CardHeader>
                  <CardTitle>Cost Breakdown</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Land Acquisition</span>
                      <span className="font-semibold">$950,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Construction</span>
                      <span className="font-semibold">$1,480,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Professional Fees</span>
                      <span className="font-semibold">$165,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Marketing & Sales</span>
                      <span className="font-semibold">$85,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Contingency</span>
                      <span className="font-semibold">$120,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Financing Costs</span>
                      <span className="font-semibold">$50,000</span>
                    </div>
                    <div className="border-t pt-2 flex justify-between font-bold">
                      <span>Total Project Cost</span>
                      <span>$2,850,000</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Revenue Projections */}
              <Card>
                <CardHeader>
                  <CardTitle>Revenue Projections</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Unit A Sale Price</span>
                      <span className="font-semibold">$1,850,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Unit B Sale Price</span>
                      <span className="font-semibold">$1,750,000</span>
                    </div>
                    <div className="border-t pt-2 flex justify-between font-bold">
                      <span>Total Gross Revenue</span>
                      <span>$3,600,000</span>
                    </div>
                    <div className="flex justify-between text-green-600 font-semibold">
                      <span>Projected Profit</span>
                      <span>$750,000</span>
                    </div>
                    <div className="flex justify-between text-green-600 font-semibold">
                      <span>Projected ROI</span>
                      <span>26.3%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Cash Flow */}
              <Card>
                <CardHeader>
                  <CardTitle>Monthly Cash Flow</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Apr 2023 - Land Purchase</span>
                      <span className="text-red-600">-$950,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span>May-Jul 2023 - Permits</span>
                      <span className="text-red-600">-$85,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Aug-Oct 2023 - Foundation</span>
                      <span className="text-red-600">-$280,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Nov 2023-Mar 2024 - Structure</span>
                      <span className="text-red-600">-$420,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Apr-Dec 2024 - Interior</span>
                      <span className="text-red-600">-$580,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Jan 2025 - Completion</span>
                      <span className="text-red-600">-$95,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Feb-Mar 2025 - Sales</span>
                      <span className="text-green-600">+$3,600,000</span>
                    </div>
                    <div className="border-t pt-2 flex justify-between font-bold text-green-600">
                      <span>Net Cash Flow</span>
                      <span>+$750,000</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="investors" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Investor Summary */}
              <Card className="lg:col-span-3">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>Investor Overview</span>
                    <Badge variant="outline">{project.investors} Active Investors</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">{project.investors}</div>
                      <div className="text-sm text-gray-500">Total Investors</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">$2.85M</div>
                      <div className="text-sm text-gray-500">Total Invested</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-600">$356K</div>
                      <div className="text-sm text-gray-500">Avg Investment</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-orange-600">100%</div>
                      <div className="text-sm text-gray-500">Funding Complete</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Individual Investors */}
              <div className="lg:col-span-2 space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Investor Details</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold">JD</div>
                          <div>
                            <div className="font-semibold">James Developer</div>
                            <div className="text-sm text-gray-500">Lead Investor</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold">$1,425,000</div>
                          <div className="text-sm text-gray-500">50.0%</div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center text-white font-semibold">SC</div>
                          <div>
                            <div className="font-semibold">Sarah Chen</div>
                            <div className="text-sm text-gray-500">Co-Investor</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold">$1,425,000</div>
                          <div className="text-sm text-gray-500">50.0%</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Investment Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle>Investment Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center mb-4">
                      <div className="w-24 h-24 mx-auto mb-2 bg-gradient-to-br from-blue-400 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                        100%
                      </div>
                      <div className="text-sm text-gray-500">Fully Funded</div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                          James Developer
                        </span>
                        <span>50.0%</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full bg-green-500"></div>
                          Sarah Chen
                        </span>
                        <span>50.0%</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="performance" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Project Performance Metrics */}
              <Card>
                <CardHeader>
                  <CardTitle>Performance Metrics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Schedule Performance</span>
                      <div className="text-right">
                        <span className="font-semibold text-green-600">Completed</span>
                        <div className="text-xs text-gray-500">100% Complete</div>
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Budget Performance</span>
                      <div className="text-right">
                        <span className="font-semibold text-green-600">On Budget</span>
                        <div className="text-xs text-gray-500">$2.85M spent of $2.85M</div>
                      </div>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Quality Rating</span>
                      <div className="text-right">
                        <span className="font-semibold text-blue-600">Excellent</span>
                        <div className="text-xs text-gray-500">4.8/5.0 Inspector Rating</div>
                      </div>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Risk Level</span>
                      <div className="text-right">
                        <span className="font-semibold text-green-600">Low</span>
                        <div className="text-xs text-gray-500">No major issues identified</div>
                      </div>
                    </div>

                    <div className="border-t pt-4">
                      <div className="flex justify-between items-center">
                        <span className="font-semibold">Overall Performance</span>
                        <div className="text-right">
                          <span className="font-bold text-green-600">Excellent</span>
                          <div className="text-xs text-gray-500">92/100 Score</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Timeline Performance */}
              <Card>
                <CardHeader>
                  <CardTitle>Timeline Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span>Project Start</span>
                      <span>April 2023</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Current Phase</span>
                      <span className="text-blue-600">Interior Fit-out</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Expected Completion</span>
                      <span>June 2025</span>
                    </div>
                    <div className="flex justify-between text-sm font-semibold">
                      <span>Timeline Status</span>
                      <span className="text-green-600">On Schedule</span>
                    </div>

                    <div className="border-t pt-3 mt-4">
                      <div className="text-sm font-medium mb-2">Progress by Phase</div>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-green-500"></div>
                          <span className="text-xs flex-1">Foundation</span>
                          <span className="text-xs text-green-600">100%</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-green-500"></div>
                          <span className="text-xs flex-1">Structure</span>
                          <span className="text-xs text-green-600">100%</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                          <span className="text-xs flex-1">Interior</span>
                          <span className="text-xs text-blue-600">75%</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-gray-300"></div>
                          <span className="text-xs flex-1">Final</span>
                          <span className="text-xs text-gray-500">0%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Financial Performance */}
              <Card>
                <CardHeader>
                  <CardTitle>Financial Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">22.5%</div>
                      <div className="text-sm text-gray-500">Target IRR</div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div>
                        <div className="text-lg font-semibold">$2.85M</div>
                        <div className="text-xs text-gray-500">Total Investment</div>
                      </div>
                      <div>
                        <div className="text-lg font-semibold text-green-600">$3.6M</div>
                        <div className="text-xs text-gray-500">Projected Value</div>
                      </div>
                    </div>

                    <div className="border-t pt-3">
                      <div className="text-sm font-medium mb-2">Spend vs Budget</div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div className="bg-green-600 h-3 rounded-full" style={{width: "84%"}}></div>
                      </div>
                      <div className="flex justify-between text-xs mt-1">
                        <span>$2.4M Spent</span>
                        <span>84% of Budget</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-xs">
                      <div className="text-center">
                        <div className="font-semibold text-green-600">+$750K</div>
                        <div className="text-gray-500">Projected Profit</div>
                      </div>
                      <div className="text-center">
                        <div className="font-semibold text-blue-600">26.3%</div>
                        <div className="text-gray-500">Projected ROI</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Market Performance */}
              <Card>
                <CardHeader>
                  <CardTitle>Market Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Market Conditions</span>
                      <span className="font-semibold text-green-600">Favorable</span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">South Yarra Market</span>
                      <span className="font-semibold text-blue-600">Strong</span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Comparable Sales</span>
                      <span className="font-semibold">$1.7-1.9M</span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Market Growth</span>
                      <span className="font-semibold text-green-600">+8.2%</span>
                    </div>

                    <div className="border-t pt-3">
                      <div className="text-sm font-medium mb-2">Competitive Position</div>
                      <div className="text-xs text-gray-600">
                        Premium duplex in high-demand South Yarra location. 
                        Strong buyer interest expected based on comparable sales 
                        and market trends in the area.
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="documents" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Legal Documents */}
              <Card>
                <CardHeader>
                  <CardTitle>Legal Documents</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                          <span className="text-red-600 text-xs font-bold">PDF</span>
                        </div>
                        <div>
                          <div className="font-medium text-sm">Investment Agreement</div>
                          <div className="text-xs text-gray-500">2.4 MB • Updated Oct 15, 2024</div>
                        </div>
                      </div>
                      <Button size="sm" variant="outline">Download</Button>
                    </div>

                    <div className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                          <span className="text-red-600 text-xs font-bold">PDF</span>
                        </div>
                        <div>
                          <div className="font-medium text-sm">Land Title & Ownership</div>
                          <div className="text-xs text-gray-500">1.8 MB • Apr 12, 2023</div>
                        </div>
                      </div>
                      <Button size="sm" variant="outline">Download</Button>
                    </div>

                    <div className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                          <span className="text-red-600 text-xs font-bold">PDF</span>
                        </div>
                        <div>
                          <div className="font-medium text-sm">Planning Permits</div>
                          <div className="text-xs text-gray-500">3.2 MB • Jul 30, 2023</div>
                        </div>
                      </div>
                      <Button size="sm" variant="outline">Download</Button>
                    </div>

                    <div className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                          <span className="text-red-600 text-xs font-bold">PDF</span>
                        </div>
                        <div>
                          <div className="font-medium text-sm">Insurance Policy</div>
                          <div className="text-xs text-gray-500">1.1 MB • Sep 28, 2024</div>
                        </div>
                      </div>
                      <Button size="sm" variant="outline">Download</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Technical Documents */}
              <Card>
                <CardHeader>
                  <CardTitle>Technical Documents</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                          <span className="text-blue-600 text-xs font-bold">DWG</span>
                        </div>
                        <div>
                          <div className="font-medium text-sm">Architectural Plans</div>
                          <div className="text-xs text-gray-500">18.4 MB • Updated Nov 5, 2024</div>
                        </div>
                      </div>
                      <Button size="sm" variant="outline">Download</Button>
                    </div>

                    <div className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                          <span className="text-green-600 text-xs font-bold">XLS</span>
                        </div>
                        <div>
                          <div className="font-medium text-sm">Engineering Reports</div>
                          <div className="text-xs text-gray-500">4.7 MB • Oct 20, 2023</div>
                        </div>
                      </div>
                      <Button size="sm" variant="outline">Download</Button>
                    </div>

                    <div className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                          <span className="text-purple-600 text-xs font-bold">ZIP</span>
                        </div>
                        <div>
                          <div className="font-medium text-sm">Construction Drawings</div>
                          <div className="text-xs text-gray-500">25.3 MB • Mar 15, 2024</div>
                        </div>
                      </div>
                      <Button size="sm" variant="outline">Download</Button>
                    </div>

                    <div className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                          <span className="text-orange-600 text-xs font-bold">IMG</span>
                        </div>
                        <div>
                          <div className="font-medium text-sm">Site Photos & Progress</div>
                          <div className="text-xs text-gray-500">12.8 MB • Nov 12, 2024</div>
                        </div>
                      </div>
                      <Button size="sm" variant="outline">Download</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Financial Documents */}
              <Card>
                <CardHeader>
                  <CardTitle>Financial Documents</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                          <span className="text-green-600 text-xs font-bold">XLS</span>
                        </div>
                        <div>
                          <div className="font-medium text-sm">Financial Projections</div>
                          <div className="text-xs text-gray-500">892 KB • Updated Oct 15, 2024</div>
                        </div>
                      </div>
                      <Button size="sm" variant="outline">Download</Button>
                    </div>

                    <div className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                          <span className="text-red-600 text-xs font-bold">PDF</span>
                        </div>
                        <div>
                          <div className="font-medium text-sm">Investor Reports</div>
                          <div className="text-xs text-gray-500">2.1 MB • Monthly Updates</div>
                        </div>
                      </div>
                      <Button size="sm" variant="outline">Download</Button>
                    </div>

                    <div className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                          <span className="text-green-600 text-xs font-bold">XLS</span>
                        </div>
                        <div>
                          <div className="font-medium text-sm">Budget Breakdown</div>
                          <div className="text-xs text-gray-500">654 KB • Apr 1, 2023</div>
                        </div>
                      </div>
                      <Button size="sm" variant="outline">Download</Button>
                    </div>

                    <div className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                          <span className="text-red-600 text-xs font-bold">PDF</span>
                        </div>
                        <div>
                          <div className="font-medium text-sm">Tax Documentation</div>
                          <div className="text-xs text-gray-500">1.4 MB • Jun 30, 2024</div>
                        </div>
                      </div>
                      <Button size="sm" variant="outline">Download</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Compliance Documents */}
              <Card>
                <CardHeader>
                  <CardTitle>Compliance & Regulatory</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                          <span className="text-red-600 text-xs font-bold">PDF</span>
                        </div>
                        <div>
                          <div className="font-medium text-sm">Council Approvals</div>
                          <div className="text-xs text-gray-500">2.8 MB • Sep 28, 2024</div>
                        </div>
                      </div>
                      <Button size="sm" variant="outline">Download</Button>
                    </div>

                    <div className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                          <span className="text-red-600 text-xs font-bold">PDF</span>
                        </div>
                        <div>
                          <div className="font-medium text-sm">Safety Compliance</div>
                          <div className="text-xs text-gray-500">1.6 MB • Nov 1, 2024</div>
                        </div>
                      </div>
                      <Button size="sm" variant="outline">Download</Button>
                    </div>

                    <div className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                          <span className="text-red-600 text-xs font-bold">PDF</span>
                        </div>
                        <div>
                          <div className="font-medium text-sm">Environmental Reports</div>
                          <div className="text-xs text-gray-500">3.9 MB • May 15, 2023</div>
                        </div>
                      </div>
                      <Button size="sm" variant="outline">Download</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}