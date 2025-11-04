import { Phase5MilestoneDashboard } from "@/components/milestones/phase5-milestone-dashboard"
import { MilestoneRequestCreation } from "@/components/milestones/milestone-request-creation"
import { MilestoneApprovalInterface } from "@/components/milestones/milestone-approval-interface"
import { ProjectMilestoneManager } from "@/components/milestones/project-milestone-manager"
import { MilestoneTemplateLibrary } from "@/components/milestones/milestone-template-simple"
import { sampleProject25Hardy } from "@/lib/project-types"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Building2, CalendarDays, DollarSign, TrendingUp } from "lucide-react"

export default function MilestonePage() {
  const project = sampleProject25Hardy

  return (
    <div className="container mx-auto py-6">
      <div className="space-y-6">
        {/* Header */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Building2 className="w-6 h-6 text-emerald-600" />
            <h1 className="text-3xl font-bold">Project Milestone Management</h1>
          </div>
          <p className="text-gray-600">
            Comprehensive milestone tracking and management system for investment projects
          </p>
        </div>

        <Tabs defaultValue="manager" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="manager">Milestone Manager</TabsTrigger>
            <TabsTrigger value="templates">Templates</TabsTrigger>
            <TabsTrigger value="dashboard">Phase 5 Dashboard</TabsTrigger>
            <TabsTrigger value="request">Submit Request</TabsTrigger>
            <TabsTrigger value="approval">Admin Approval</TabsTrigger>
          </TabsList>
          
          <TabsContent value="manager" className="space-y-6">
            {/* Project Overview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>{project.basics.name}</span>
                  <div className="flex gap-2">
                    <Badge variant="outline">{project.status}</Badge>
                    <Badge variant="outline">{project.financialStatus}</Badge>
                  </div>
                </CardTitle>
                <CardDescription>
                  {project.basics.shortSummary}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="flex items-center space-x-3">
                    <DollarSign className="w-5 h-5 text-green-600" />
                    <div>
                      <p className="text-sm font-medium">Total Investment</p>
                      <p className="text-lg font-bold">
                        ${(project.variance?.actualTotalCost || 11000000).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <TrendingUp className="w-5 h-5 text-blue-600" />
                    <div>
                      <p className="text-sm font-medium">Expected IRR</p>
                      <p className="text-lg font-bold">
                        {project.investmentTerms.projectedReturns?.irr}%
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CalendarDays className="w-5 h-5 text-purple-600" />
                    <div>
                      <p className="text-sm font-medium">Project Duration</p>
                      <p className="text-lg font-bold">
                        {project.variance?.actualDurationYears || 5} years
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Building2 className="w-5 h-5 text-orange-600" />
                    <div>
                      <p className="text-sm font-medium">Location</p>
                      <p className="text-lg font-bold">
                        {project.basics.location.city}, {project.basics.location.state}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Milestone Manager */}
            <ProjectMilestoneManager 
              project={project}
            />
          </TabsContent>
          
          <TabsContent value="templates">
            <MilestoneTemplateLibrary 
              onTemplateSelect={(template) => {
                console.log('Template selected:', template)
                // Here you could integrate with the milestone manager
                // to create milestones from the template
              }}
            />
          </TabsContent>
          
          <TabsContent value="dashboard">
            <Phase5MilestoneDashboard />
          </TabsContent>
          
          <TabsContent value="request">
            <MilestoneRequestCreation />
          </TabsContent>
          
          <TabsContent value="approval">
            <MilestoneApprovalInterface />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}