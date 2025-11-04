"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  ArrowLeft,
  Building2,
  Calendar,
  DollarSign,
  MapPin,
  Target,
  TrendingUp,
  Users,
} from "lucide-react"
import { ProjectEvents } from "@/components/projects/project-events"
import { useAuth } from "@/contexts/auth-context"

interface ProjectDetailProps {
  projectId?: string
}

// Simple Hardy St Duplex project data for demonstration
const hardyStProject = {
  id: "proj-004",
  name: "25 Hardy St Duplex",
  type: "Residential Development",
  shortSummary: "Premium duplex development in South Yarra featuring luxury residences with modern amenities and strong investor returns.",
  location: {
    country: "Australia", 
    state: "VIC",
    city: "South Yarra",
    address: "25 Hardy Street, South Yarra VIC 3141"
  },
  totalInvestment: 2850000,
  targetIRR: 18.5,
  status: "Completed",
  progress: 100,
  raisedAmount: 2850000,
  targetAmount: 2850000,
  investors: 2,
  startDate: "2023-04-01",
  expectedCompletionDate: "2025-06-30",
  description: "A premium residential development featuring two luxury duplex units in the prestigious South Yarra location. The project combines modern architectural design with sustainable building practices to deliver exceptional returns for investors.",
  highlights: [
    "Premium South Yarra location",
    "Two luxury duplex units",
    "Sustainable design features",
    "Strong rental yield potential",
    "Professional property management"
  ],
  financials: {
    totalCost: 2850000,
    raised: 2850000,
    currentValue: 4700000,
    projectedROI: 59.3
  }
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString("en-AU", {
    year: "numeric",
    month: "long", 
    day: "numeric"
  })
}

const getStatusColor = (status: string) => {
  switch (status.toLowerCase()) {
    case "active":
      return "bg-green-100 text-green-800"
    case "completed":
      return "bg-blue-100 text-blue-800"
    case "pending":
      return "bg-yellow-100 text-yellow-800"
    case "delayed":
      return "bg-red-100 text-red-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

export function ProjectDetailSimple({ projectId = "proj-004" }: ProjectDetailProps) {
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
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <Button variant="ghost" size="sm">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Projects
        </Button>
      </div>

      {/* Project Overview */}
      <div className="mb-8">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-4">
              <Building2 className="h-8 w-8 text-blue-600" />
              <div>
                <h1 className="text-3xl font-bold text-gray-900">{project.name}</h1>
                <p className="text-lg text-gray-600">{project.type}</p>
              </div>
            </div>
            
            <div className="flex flex-wrap items-center gap-4 mb-4">
              <Badge className={getStatusColor(project.status)}>
                {project.status}
              </Badge>
              <div className="flex items-center gap-1 text-sm text-gray-600">
                <MapPin className="h-4 w-4" />
                {project.location.city}, {project.location.state}
              </div>
              <div className="flex items-center gap-1 text-sm text-gray-600">
                <Calendar className="h-4 w-4" />
                Expected: {formatDate(project.expectedCompletionDate)}
              </div>
            </div>

            <p className="text-gray-700 leading-relaxed max-w-3xl">
              {project.shortSummary}
            </p>
          </div>

          <Card className="lg:w-80">
            <CardHeader>
              <CardTitle className="text-lg">Investment Overview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Total Investment</p>
                  <p className="text-xl font-semibold">{formatCurrency(project.totalInvestment)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Target IRR</p>
                  <p className="text-xl font-semibold text-green-600">{project.targetIRR}%</p>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600">Progress</span>
                  <span className="text-sm font-medium">{progressPercentage}%</span>
                </div>
                <Progress value={progressPercentage} className="h-2" />
              </div>
              
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div>
                  <p className="text-sm text-gray-600">Investors</p>
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4 text-gray-400" />
                    <span className="font-medium">{project.investors}</span>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Funding</p>
                  <div className="flex items-center gap-1">
                    <DollarSign className="h-4 w-4 text-green-500" />
                    <span className="font-medium text-green-600">100%</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="financials">Financials</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
          <TabsTrigger value="events">Events</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Project Description</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 leading-relaxed mb-4">
                {project.description}
              </p>
              
              <h4 className="font-semibold mb-2">Key Highlights</h4>
              <ul className="space-y-1">
                {project.highlights.map((highlight, index) => (
                  <li key={index} className="flex items-center gap-2 text-gray-700">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Financials Tab */}
        <TabsContent value="financials" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <DollarSign className="h-5 w-5 text-blue-600" />
                  <span className="text-sm font-medium text-gray-600">Total Cost</span>
                </div>
                <div className="text-2xl font-bold">{formatCurrency(project.financials.totalCost)}</div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="h-5 w-5 text-green-600" />
                  <span className="text-sm font-medium text-gray-600">Current Value</span>
                </div>
                <div className="text-2xl font-bold text-green-600">{formatCurrency(project.financials.currentValue)}</div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <Target className="h-5 w-5 text-purple-600" />
                  <span className="text-sm font-medium text-gray-600">Projected ROI</span>
                </div>
                <div className="text-2xl font-bold text-purple-600">{project.financials.projectedROI}%</div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <Users className="h-5 w-5 text-orange-600" />
                  <span className="text-sm font-medium text-gray-600">Funding Raised</span>
                </div>
                <div className="text-2xl font-bold">{formatCurrency(project.financials.raised)}</div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Documents Tab */}
        <TabsContent value="documents" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Project Documents</CardTitle>
              <CardDescription>
                Access all project-related documents and reports
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <p className="text-gray-500">Document management coming soon...</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Events Tab */}
        <TabsContent value="events" className="space-y-6">
          <ProjectEvents projectId={projectId} />
        </TabsContent>
      </Tabs>
    </div>
  )
}