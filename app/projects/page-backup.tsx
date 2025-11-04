"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/comconst statuimport { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { SearchFilters } from "@/components/ui/search-filters"
import { useAuth } from "@/contexts/auth-context"
import {
  Building2,
  MapPin,
  TrendingUp,
  Target,
  Eye,
  Calendar,
  DollarSign,
  Plus,
  Users,
  AlertTriangle,
  Clock,
} from "lucide-react"
import { cn } from "@/lib/utils"

// Mock project data - in real app this would come from APIraft": { color: "bg-gray-100 text-gray-700 border-gray-300", icon: "📝" },
  "Submitted": { color: "bg-blue-100 text-blue-700 border-blue-300", icon: "📤" },
  "Approved": { color: "bg-green-100 text-green-700 border-green-300", icon: "✅" },
  "Rejected": { color: "bg-red-100 text-red-700 border-red-300", icon: "❌" },
  "Active": { color: "bg-emerald-100 text-emerald-700 border-emerald-300", icon: "🚀" },
  "Completed": { color: "bg-purple-100 text-purple-700 border-purple-300", icon: "🏆" },
  // Legacy statuses for backward compatibility
  "Planning": { color: "bg-blue-100 text-blue-700 border-blue-300", icon: "📋" },
  "Construction": { color: "bg-orange-100 text-orange-700 border-orange-300", icon: "🏗️" },
  "On Hold": { color: "bg-gray-100 text-gray-700 border-gray-300", icon: "⏸️" }
}utton"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { SearchFilters } from "@/components/ui/search-filters"
import { useAuth } from "@/contexts/auth-context"
import {
  Building2,
  MapPin,
  TrendingUp,
  Target,
  Eye,
  Calendar,
  DollarSign,
  Plus,
  Users,
  AlertTriangle,
  Clock,
} from "lucide-react"
import { cn } from "@/lib/utils"

// Mock project data - in real app this would come from API
const mockProjects = [
  {
    id: "proj-001",
    name: "Melbourne CBD Development",
    type: "Residential",
    description: "Premium mixed-use development in Melbourne's CBD featuring residential apartments, commercial spaces, and retail outlets.",
    location: {
      city: "Melbourne",
      state: "VIC",
      country: "Australia"
    },
    totalInvestment: 5200000,
    targetIRR: 18.5,
    status: "Active",
    progress: 42,
    completedMilestones: 2,
    totalMilestones: 6,
    investorCount: 7,
    raisedAmount: 3120000,
    createdAt: "2024-01-15",
    thumbnailColor: "bg-emerald-500"
  },
  {
    id: "proj-004",
    name: "25 Hardy St Duplex",
    type: "Residential",
    description: "Luxurious duplex development in South Yarra featuring modern architecture, premium finishes, and prime location. Two spacious 3-bedroom residences with private gardens, garage spaces, and high-end appointments throughout.",
    location: {
      city: "South Yarra",
      state: "VIC",
      country: "Australia"
    },
    totalInvestment: 2950000, // Updated actual cost
    projectedInvestment: 2850000, // Original projection
    targetIRR: 22.5,
    status: "Construction",
    progress: 68,
    completedMilestones: 4,
    totalMilestones: 6,
    investorCount: 28,
    raisedAmount: 1950000,
    createdAt: "2024-11-01",
    thumbnailColor: "bg-orange-500",
    hasVariance: true, // Special flag for variance display
    costVariance: 100000, // $100K over budget
    timelineVariance: 2 // 2 months over
  },
  {
    id: "proj-002", 
    name: "Sydney Harbour Apartments",
    type: "Residential",
    description: "Luxury waterfront residential development with panoramic harbour views and premium amenities.",
    location: {
      city: "Sydney",
      state: "NSW", 
      country: "Australia"
    },
    totalInvestment: 8500000,
    targetIRR: 22.3,
    status: "Planning",
    progress: 15,
    completedMilestones: 1,
    totalMilestones: 8,
    investorCount: 12,
    raisedAmount: 4200000,
    createdAt: "2024-02-01",
    thumbnailColor: "bg-blue-500"
  },
  {
    id: "proj-003",
    name: "Brisbane Commercial Plaza", 
    type: "Commercial",
    description: "Modern commercial office complex with retail spaces and underground parking in Brisbane's business district.",
    location: {
      city: "Brisbane",
      state: "QLD",
      country: "Australia"
    },
    totalInvestment: 3800000,
    targetIRR: 16.8,
    status: "Construction", 
    progress: 68,
    completedMilestones: 4,
    totalMilestones: 6,
    investorCount: 8,
    raisedAmount: 3800000,
    createdAt: "2023-11-20",
    thumbnailColor: "bg-purple-500"
  }
]

const statusConfig = {
  "Draft": { color: "bg-gray-100 text-gray-700 border-gray-300", icon: "�" },
  "Submitted": { color: "bg-blue-100 text-blue-700 border-blue-300", icon: "�" },
  "Approved": { color: "bg-green-100 text-green-700 border-green-300", icon: "✅" },
  "Rejected": { color: "bg-red-100 text-red-700 border-red-300", icon: "❌" },
  "Active": { color: "bg-emerald-100 text-emerald-700 border-emerald-300", icon: "🚀" },
  "Completed": { color: "bg-purple-100 text-purple-700 border-purple-300", icon: "🏆" },
  // Legacy statuses for backward compatibility
  "Planning": { color: "bg-blue-100 text-blue-700 border-blue-300", icon: "📋" },
  "Construction": { color: "bg-orange-100 text-orange-700 border-orange-300", icon: "🏗️" },
  "On Hold": { color: "bg-gray-100 text-gray-700 border-gray-300", icon: "⏸️" }
}

export default function ProjectsPage() {
  const { user } = useAuth()
  const [projects, setProjects] = useState(mockProjects)
  
  // Load projects from localStorage on component mount
  useEffect(() => {
    const storedProjects = localStorage.getItem('luxivana_project_list')
    if (storedProjects) {
      try {
        const parsedProjects = JSON.parse(storedProjects)
        // Combine stored projects with mock projects
        setProjects([...mockProjects, ...parsedProjects])
      } catch (error) {
        console.error('Error loading projects from localStorage:', error)
      }
    }
  }, [])
  
  // Search and filter states
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [typeFilter, setTypeFilter] = useState("all")
  const [locationFilter, setLocationFilter] = useState("all")

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Authentication Required</h2>
          <p className="text-gray-600">Please log in to view projects.</p>
        </div>
      </div>
    )
  }

  // Filter projects based on search and filters
  const filteredProjects = projects.filter(project => {
    // Search filter
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase()
      const matchesSearch = 
        project.name.toLowerCase().includes(searchLower) ||
        project.description.toLowerCase().includes(searchLower) ||
        project.location.city.toLowerCase().includes(searchLower) ||
        project.location.state.toLowerCase().includes(searchLower) ||
        project.type.toLowerCase().includes(searchLower)
      
      if (!matchesSearch) return false
    }

    // Status filter
    if (statusFilter !== "all" && project.status !== statusFilter) return false

    // Type filter  
    if (typeFilter !== "all" && project.type !== typeFilter) return false

    // Location filter
    if (locationFilter !== "all" && project.location.state !== locationFilter) return false

    return true
  })

  // Get unique states for location filter
  const uniqueStates = [...new Set(projects.map(p => p.location.state))].sort()
  const uniqueStatuses = [...new Set(projects.map(p => p.status))].sort()
  const uniqueTypes = [...new Set(projects.map(p => p.type))].sort()

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-AU', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const canCreateProjects = user.role === "luxivana_admin" || user.role === "developer"
  const canViewProjects = true // All users can view projects

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-2">
              <Building2 className="w-8 h-8 text-emerald-600" />
              Projects
            </h1>
            <p className="text-gray-600 mt-2">
              {canCreateProjects 
                ? "Manage your investment projects and track milestone progress" 
                : "Explore available investment opportunities"}
            </p>
          </div>
          
          {canCreateProjects && (
            <Link href="/projects/new">
              <Button className="bg-emerald-600 hover:bg-emerald-700">
                <Plus className="w-4 h-4 mr-2" />
                Create New Project
              </Button>
            </Link>
          )}
        </div>

        {/* Search and Filters */}
        <SearchFilters
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          searchPlaceholder="Search projects by name, location, or type..."
          filters={[
            {
              key: "status",
              label: "Status",
              value: statusFilter,
              options: uniqueStatuses.map(status => ({ value: status, label: status })),
              onChange: setStatusFilter
            },
            {
              key: "type", 
              label: "Type",
              value: typeFilter,
              options: uniqueTypes.map(type => ({ value: type, label: type })),
              onChange: setTypeFilter
            },
            {
              key: "location",
              label: "Location", 
              value: locationFilter,
              options: uniqueStates.map(state => ({ value: state, label: state })),
              onChange: setLocationFilter
            }
          ]}
          onClearAll={() => {
            setSearchTerm("")
            setStatusFilter("all")
            setTypeFilter("all") 
            setLocationFilter("all")
          }}
          resultCount={{
            filtered: filteredProjects.length,
            total: projects.length
          }}
          className="mb-6"
        />

        {/* Project Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Total Projects</p>
                  <p className="text-2xl font-bold">{filteredProjects.length}</p>
                  {filteredProjects.length !== projects.length && (
                    <p className="text-xs text-gray-400">of {projects.length} total</p>
                  )}
                </div>
                <Building2 className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Active Projects</p>
                  <p className="text-2xl font-bold text-green-600">
                    {filteredProjects.filter(p => p.status === "Active" || p.status === "Construction").length}
                  </p>
                </div>
                <Target className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Total Investment</p>
                  <p className="text-2xl font-bold text-emerald-600">
                    {formatCurrency(filteredProjects.reduce((sum, p) => sum + p.totalInvestment, 0))}
                  </p>
                </div>
                <DollarSign className="w-8 h-8 text-emerald-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Avg Target IRR</p>
                  <p className="text-2xl font-bold text-purple-600">
                    {filteredProjects.length > 0 
                      ? (filteredProjects.reduce((sum, p) => sum + p.targetIRR, 0) / filteredProjects.length).toFixed(1)
                      : "0.0"
                    }%
                  </p>
                </div>
                <TrendingUp className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredProjects.map((project) => {
            const status = statusConfig[project.status as keyof typeof statusConfig]
            
            return (
              <Card key={project.id} className="hover:shadow-lg transition-all duration-200 group cursor-pointer">
                <Link href={`/projects/${project.id}`}>
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        <div className={cn(
                          "w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold text-lg",
                          project.thumbnailColor
                        )}>
                          {project.name.charAt(0)}
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-lg group-hover:text-emerald-600 transition-colors">
                            {project.name}
                          </CardTitle>
                          <div className="flex items-center gap-2 mt-2">
                            <Badge className={cn("text-xs font-medium border", status.color)}>
                              <span className="mr-1">{status.icon}</span>
                              {project.status}
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                              {project.type}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {/* Description */}
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {project.description}
                    </p>

                    {/* Variance Indicators (Hardy St Project specific) */}
                    {project.hasVariance && (
                      <div className="space-y-2 p-3 bg-orange-50 rounded-lg border border-orange-200">
                        <div className="flex items-center gap-2 mb-2">
                          <AlertTriangle className="w-4 h-4 text-orange-600" />
                          <span className="text-sm font-medium text-orange-700">Project Variances</span>
                        </div>
                        <div className="grid grid-cols-2 gap-3 text-xs">
                          <div className="flex items-center gap-1">
                            <DollarSign className="w-3 h-3 text-red-500" />
                            <span className="text-red-600">
                              +{formatCurrency(project.costVariance)} over budget
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3 text-orange-500" />
                            <span className="text-orange-600">
                              +{project.timelineVariance} months delayed
                            </span>
                          </div>
                        </div>
                        <div className="text-xs text-orange-600">
                          <strong>Original:</strong> {formatCurrency(project.projectedInvestment)} • 
                          <strong> Actual:</strong> {formatCurrency(project.totalInvestment)}
                        </div>
                      </div>
                    )}

                    {/* Location */}
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <MapPin className="w-4 h-4" />
                      {project.location.city}, {project.location.state}
                    </div>

                    {/* Progress */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Progress</span>
                        <span className="font-medium">{project.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-emerald-500 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${project.progress}%` }}
                        />
                      </div>
                    </div>

                    {/* Milestones */}
                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-1">
                        <Target className="w-4 h-4 text-emerald-600" />
                        <span className="text-gray-500">Milestones:</span>
                        <span className="font-medium">
                          {project.completedMilestones}/{project.totalMilestones}
                        </span>
                      </div>
                    </div>

                    {/* Financial Info */}
                    <div className="grid grid-cols-2 gap-4 pt-2 border-t">
                      <div>
                        <p className="text-xs text-gray-500">Total Investment</p>
                        <p className="font-semibold text-sm">
                          {formatCurrency(project.totalInvestment)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Target IRR</p>
                        <p className="font-semibold text-sm text-emerald-600">
                          {project.targetIRR}%
                        </p>
                      </div>
                    </div>

                    {/* Investor Info */}
                    <div className="grid grid-cols-2 gap-4 pt-2 border-t">
                      <div>
                        <p className="text-xs text-gray-500">Investors</p>
                        <p className="font-semibold text-sm">
                          {project.investorCount} investors
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Raised</p>
                        <p className="font-semibold text-sm text-blue-600">
                          {formatCurrency(project.raisedAmount)}
                        </p>
                      </div>
                    </div>

                    {/* Created Date */}
                    <div className="flex items-center justify-between text-xs text-gray-500 pt-2 border-t">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        Created {formatDate(project.createdAt)}
                      </div>
                      <div className="flex items-center gap-1">
                        <Eye className="w-3 h-3" />
                        View Details →
                      </div>
                    </div>
                  </CardContent>
                </Link>
              </Card>
            )
          })}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <Card>
            <CardContent className="text-center py-12">
              <Building2 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              {projects.length === 0 ? (
                <>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">No Projects Yet</h3>
                  <p className="text-gray-500 mb-6">
                    {canCreateProjects 
                      ? "Create your first project to get started with milestone tracking and investment management"
                      : "No projects are currently available for investment"}
                  </p>
                  {canCreateProjects && (
                    <Link href="/projects/new">
                      <Button className="bg-emerald-600 hover:bg-emerald-700">
                        <Plus className="w-4 h-4 mr-2" />
                        Create Your First Project
                      </Button>
                    </Link>
                  )}
                </>
              ) : (
                <>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">No Projects Found</h3>
                  <p className="text-gray-500 mb-6">
                    No projects match your current search and filter criteria.
                    {searchTerm && ` Try different keywords or `}
                    {(statusFilter !== "all" || typeFilter !== "all" || locationFilter !== "all") && " adjust your filters or "}
                    clear all filters to see all projects.
                  </p>
                  <Button 
                    variant="outline"
                    onClick={() => {
                      setSearchTerm("")
                      setStatusFilter("all")
                      setTypeFilter("all")
                      setLocationFilter("all")
                    }}
                    className="mb-4"
                  >
                    Clear All Filters
                  </Button>
                  {canCreateProjects && (
                    <div>
                      <Link href="/projects/new">
                        <Button className="bg-emerald-600 hover:bg-emerald-700">
                          <Plus className="w-4 h-4 mr-2" />
                          Create New Project
                        </Button>
                      </Link>
                    </div>
                  )}
                </>
              )}
            </CardContent>
          </Card>
        )}

        {/* Feature Highlight */}
        <Card className="mt-8 bg-gradient-to-r from-emerald-50 to-blue-50 border-emerald-200">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-emerald-600 rounded-lg flex items-center justify-center">
                <Target className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-emerald-900 mb-1">Integrated Milestone Management</h3>
                <p className="text-emerald-700 text-sm">
                  Track project progress with built-in milestone management. Create projects with smart templates, 
                  monitor budget allocation, and track completion status all in one place.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}