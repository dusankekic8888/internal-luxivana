"use client""use client""use client""use client"



import React, { useState } from 'react'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

import { Badge } from "@/components/ui/badge"import React, { useState } from 'react'

import { Button } from "@/components/ui/button"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

import { Input } from "@/components/ui/input"

import { Textarea } from "@/components/ui/textarea"import { Badge } from "@/components/ui/badge"import React, { useState } from 'react'import { useState } from "react"

import { 

  Building2, import { Button } from "@/components/ui/button"

  MapPin, 

  TrendingUp,import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"import { Button } from "@/components/ui/button"

  Eye,

  Heart,import { Input } from "@/components/ui/input"

  Star,

  CheckCircle,import { Textarea } from "@/components/ui/textarea"import { Badge } from "@/components/ui/badge"import { Input } from "@/components/ui/input"

  Clock,

  XCircle,import { 

  FileText,

  Search,  Building2, import { Button } from "@/components/ui/button"import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

  ArrowUpDown

} from 'lucide-react'  MapPin, 

import type { Project, ProjectFilters, ProjectStatus } from "@/lib/phase2-types"

  TrendingUp,import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface ProjectListProps {

  projects: Project[]  Eye,

  isAdmin?: boolean

  isDeveloper?: boolean  Heart,import { Input } from "@/components/ui/input"import { Badge } from "@/components/ui/badge"

  isInvestor?: boolean

  onProjectSelect?: (project: Project) => void  Star,

  onProjectApprove?: (projectId: string) => void

  onProjectReject?: (projectId: string, reason: string) => void  CheckCircle,import { Textarea } from "@/components/ui/textarea"import { Checkbox } from "@/components/ui/checkbox"

}

  Clock,

export function ProjectList({ 

  projects,   XCircle,import { import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

  isAdmin = false, 

  isDeveloper = false,  FileText,

  isInvestor = false,

  onProjectSelect,  Search,  Building2, import { Search, Plus, MoreHorizontal, Star, MapPin, DollarSign, Calendar } from "lucide-react"

  onProjectApprove,

  onProjectReject   ArrowUpDown

}: ProjectListProps) {

  const [filters, setFilters] = useState<ProjectFilters>({})} from 'lucide-react'  MapPin, import type { Project, ProjectFilters, InvestmentType } from "@/lib/project-types"

  const [sortBy, setSortBy] = useState<string>('createdAt')

  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc')import type { Project, ProjectFilters, ProjectStatus } from "@/lib/phase2-types"

  const [searchTerm, setSearchTerm] = useState('')

  const [selectedProject, setSelectedProject] = useState<Project | null>(null)  TrendingUp,import { sampleProject25Hardy } from "@/lib/project-types"

  const [showRejectModal, setShowRejectModal] = useState(false)

  const [rejectionReason, setRejectionReason] = useState('')interface ProjectListProps {



  // Status configuration  projects: Project[]  Eye,import { ProjectFiltersComponent } from "./project-filters"

  const statusConfig = {

    'draft': {   isAdmin?: boolean

      label: 'Draft', 

      color: 'bg-gray-100 text-gray-800 border-gray-200',  isDeveloper?: boolean  Heart,import Link from "next/link"

      icon: <FileText className="h-3 w-3" />

    },  isInvestor?: boolean

    'pending_admin_review': { 

      label: 'Pending Review',   onProjectSelect?: (project: Project) => void  Star,

      color: 'bg-orange-100 text-orange-800 border-orange-200',

      icon: <Clock className="h-3 w-3" />  onProjectApprove?: (projectId: string) => void

    },

    'approved': {   onProjectReject?: (projectId: string, reason: string) => void  CheckCircle,interface ProjectListProps {

      label: 'Approved', 

      color: 'bg-green-100 text-green-800 border-green-200',}

      icon: <CheckCircle className="h-3 w-3" />

    },  Clock,  projects?: Project[]

    'rejected': { 

      label: 'Rejected', export function ProjectList({ 

      color: 'bg-red-100 text-red-800 border-red-200',

      icon: <XCircle className="h-3 w-3" />  projects,   XCircle,  isAdmin?: boolean

    },

    'active': {   isAdmin = false, 

      label: 'Active', 

      color: 'bg-blue-100 text-blue-800 border-blue-200',  isDeveloper = false,  FileText,}

      icon: <TrendingUp className="h-3 w-3" />

    },  isInvestor = false,

    'completed': { 

      label: 'Completed',   onProjectSelect,  Search,

      color: 'bg-emerald-100 text-emerald-800 border-emerald-200',

      icon: <CheckCircle className="h-3 w-3" />  onProjectApprove,

    },

    'cancelled': {   onProjectReject   ArrowUpDown"use client"

      label: 'Cancelled', 

      color: 'bg-gray-100 text-gray-800 border-gray-200',}: ProjectListProps) {

      icon: <XCircle className="h-3 w-3" />

    }  const [filters, setFilters] = useState<ProjectFilters>({})} from 'lucide-react'

  }

  const [sortBy, setSortBy] = useState<string>('createdAt')

  // Filter and sort projects

  const filteredProjects = projects  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc')import type { Project, ProjectFilters, ProjectStatus } from "@/lib/phase2-types"import React, { useState } from 'react'

    .filter(project => {

      if (searchTerm) {  const [searchTerm, setSearchTerm] = useState('')

        const searchLower = searchTerm.toLowerCase()

        if (!project.title.toLowerCase().includes(searchLower) &&   const [selectedProject, setSelectedProject] = useState<Project | null>(null)import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

            !project.developer.name.toLowerCase().includes(searchLower) &&

            !project.location.city.toLowerCase().includes(searchLower)) {  const [showRejectModal, setShowRejectModal] = useState(false)

          return false

        }  const [rejectionReason, setRejectionReason] = useState('')interface ProjectListProps {import { Badge } from "@/components/ui/badge"

      }

      

      if (filters.status && !filters.status.includes(project.status)) return false

      if (filters.type && !filters.type.includes(project.type)) return false  // Status configuration  projects: Project[]import { Button } from "@/components/ui/button"

      if (filters.minInvestment && project.fundingStructure.minInvestment < filters.minInvestment) return false

      if (filters.maxInvestment && project.fundingStructure.minInvestment > filters.maxInvestment) return false  const statusConfig = {

      

      return true    'draft': {   isAdmin?: booleanimport { Progress } from "@/components/ui/progress"

    })

    .sort((a, b) => {      label: 'Draft', 

      let aVal: any, bVal: any

            color: 'bg-gray-100 text-gray-800 border-gray-200',  isDeveloper?: booleanimport { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

      switch (sortBy) {

        case 'title':      icon: <FileText className="h-3 w-3" />

          aVal = a.title

          bVal = b.title    },  isInvestor?: booleanimport { Input } from "@/components/ui/input"

          break

        case 'createdAt':    'pending_admin_review': { 

          aVal = new Date(a.createdAt)

          bVal = new Date(b.createdAt)      label: 'Pending Review',   onProjectSelect?: (project: Project) => voidimport { Textarea } from "@/components/ui/textarea"

          break

        case 'fundingTarget':      color: 'bg-orange-100 text-orange-800 border-orange-200',

          aVal = a.fundingStructure.totalRaiseTarget

          bVal = b.fundingStructure.totalRaiseTarget      icon: <Clock className="h-3 w-3" />  onProjectApprove?: (projectId: string) => voidimport { Alert, AlertDescription } from "@/components/ui/alert"

          break

        case 'irr':    },

          aVal = a.financials.projectedReturns.irr

          bVal = b.financials.projectedReturns.irr    'approved': {   onProjectReject?: (projectId: string, reason: string) => voidimport { 

          break

        case 'rating':      label: 'Approved', 

          aVal = a.developer.credentials.rating

          bVal = b.developer.credentials.rating      color: 'bg-green-100 text-green-800 border-green-200',}  Building2, 

          break

        default:      icon: <CheckCircle className="h-3 w-3" />

          return 0

      }    },  MapPin, 

      

      if (sortOrder === 'asc') {    'rejected': { 

        return aVal > bVal ? 1 : -1

      } else {      label: 'Rejected', export function ProjectList({   DollarSign, 

        return aVal < bVal ? 1 : -1

      }      color: 'bg-red-100 text-red-800 border-red-200',

    })

      icon: <XCircle className="h-3 w-3" />  projects,   Calendar, 

  const handleProjectClick = (project: Project) => {

    setSelectedProject(project)    },

    onProjectSelect?.(project)

  }    'active': {   isAdmin = false,   TrendingUp,



  const handleApprove = (projectId: string) => {      label: 'Active', 

    onProjectApprove?.(projectId)

  }      color: 'bg-blue-100 text-blue-800 border-blue-200',  isDeveloper = false,  Users,



  const handleReject = (projectId: string) => {      icon: <TrendingUp className="h-3 w-3" />

    if (rejectionReason.trim()) {

      onProjectReject?.(projectId, rejectionReason)    },  isInvestor = false,  Eye,

      setShowRejectModal(false)

      setRejectionReason('')    'completed': { 

      setSelectedProject(null)

    }      label: 'Completed',   onProjectSelect,  Heart,

  }

      color: 'bg-emerald-100 text-emerald-800 border-emerald-200',

  const formatCurrency = (amount: number) => {

    return new Intl.NumberFormat('en-US', {      icon: <CheckCircle className="h-3 w-3" />  onProjectApprove,  Star,

      style: 'currency',

      currency: 'USD',    },

      minimumFractionDigits: 0,

      maximumFractionDigits: 0    'cancelled': {   onProjectReject   CheckCircle,

    }).format(amount)

  }      label: 'Cancelled', 



  const formatDate = (dateString: string) => {      color: 'bg-gray-100 text-gray-800 border-gray-200',}: ProjectListProps) {  Clock,

    return new Date(dateString).toLocaleDateString('en-US', {

      year: 'numeric',      icon: <XCircle className="h-3 w-3" />

      month: 'short',

      day: 'numeric'    }  const [filters, setFilters] = useState<ProjectFilters>({})  AlertTriangle,

    })

  }  }



  return (  const [sortBy, setSortBy] = useState<string>('createdAt')  XCircle,

    <div className="space-y-6">

      {/* Header */}  // Filter and sort projects

      <div className="flex justify-between items-center">

        <div>  const filteredProjects = projects  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc')  MessageSquare,

          <h1 className="text-3xl font-bold text-gray-900">

            {isAdmin && 'Project Review Dashboard'}    .filter(project => {

            {isDeveloper && 'My Projects'}

            {isInvestor && 'Investment Opportunities'}      if (searchTerm) {  const [searchTerm, setSearchTerm] = useState('')  FileText,

            {!isAdmin && !isDeveloper && !isInvestor && 'Projects'}

          </h1>        const searchLower = searchTerm.toLowerCase()

          <p className="mt-2 text-gray-600">

            {isAdmin && 'Review and approve project submissions'}        if (!project.title.toLowerCase().includes(searchLower) &&   const [selectedProject, setSelectedProject] = useState<Project | null>(null)  BarChart3,

            {isDeveloper && 'Manage your project portfolio'}

            {isInvestor && 'Discover vetted investment opportunities'}            !project.developer.name.toLowerCase().includes(searchLower) &&

            {!isAdmin && !isDeveloper && !isInvestor && 'Browse all projects'}

          </p>            !project.location.city.toLowerCase().includes(searchLower)) {  const [showRejectModal, setShowRejectModal] = useState(false)  Settings,

        </div>

        <div className="text-right">          return false

          <div className="text-2xl font-bold text-blue-600">{filteredProjects.length}</div>

          <div className="text-sm text-gray-500">        }  const [rejectionReason, setRejectionReason] = useState('')  Search,

            {filteredProjects.length === 1 ? 'Project' : 'Projects'}

          </div>      }

        </div>

      </div>        Filter,



      {/* Filters and Search */}      if (filters.status && !filters.status.includes(project.status)) return false

      <Card>

        <CardContent className="pt-6">      if (filters.type && !filters.type.includes(project.type)) return false  // Status configuration  ArrowUpDown,

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

            <div>      if (filters.minInvestment && project.fundingStructure.minInvestment < filters.minInvestment) return false

              <label className="block text-sm font-medium mb-2">Search</label>

              <div className="relative">      if (filters.maxInvestment && project.fundingStructure.minInvestment > filters.maxInvestment) return false  const statusConfig = {  ExternalLink

                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />

                <Input      

                  placeholder="Search projects..."

                  value={searchTerm}      return true    'draft': { } from 'lucide-react'

                  onChange={(e) => setSearchTerm(e.target.value)}

                  className="pl-10"    })

                />

              </div>    .sort((a, b) => {      label: 'Draft', import type { Project, ProjectFilters, ProjectStatus } from "@/lib/phase2-types"

            </div>

      let aVal: any, bVal: any

            <div>

              <label className="block text-sm font-medium mb-2">Status</label>            color: 'bg-gray-100 text-gray-800 border-gray-200',

              <Select onValueChange={(value) => setFilters({...filters, status: value ? [value as ProjectStatus] : undefined})}>

                <SelectTrigger>      switch (sortBy) {

                  <SelectValue placeholder="All statuses" />

                </SelectTrigger>        case 'title':      icon: <FileText className="h-3 w-3" />interface ProjectListProps {

                <SelectContent>

                  <SelectItem value="">All statuses</SelectItem>          aVal = a.title

                  <SelectItem value="pending_admin_review">Pending Review</SelectItem>

                  <SelectItem value="approved">Approved</SelectItem>          bVal = b.title    },  projects: Project[]

                  <SelectItem value="active">Active</SelectItem>

                  <SelectItem value="rejected">Rejected</SelectItem>          break

                </SelectContent>

              </Select>        case 'createdAt':    'pending_admin_review': {   isAdmin?: boolean

            </div>

          aVal = new Date(a.createdAt)

            <div>

              <label className="block text-sm font-medium mb-2">Type</label>          bVal = new Date(b.createdAt)      label: 'Pending Review',   isDeveloper?: boolean

              <Select onValueChange={(value) => setFilters({...filters, type: value ? [value] : undefined})}>

                <SelectTrigger>          break

                  <SelectValue placeholder="All types" />

                </SelectTrigger>        case 'fundingTarget':      color: 'bg-orange-100 text-orange-800 border-orange-200',  isInvestor?: boolean

                <SelectContent>

                  <SelectItem value="">All types</SelectItem>          aVal = a.fundingStructure.totalRaiseTarget

                  <SelectItem value="residential">Residential</SelectItem>

                  <SelectItem value="commercial">Commercial</SelectItem>          bVal = b.fundingStructure.totalRaiseTarget      icon: <Clock className="h-3 w-3" />  onProjectSelect?: (project: Project) => void

                  <SelectItem value="mixed_use">Mixed Use</SelectItem>

                  <SelectItem value="hospitality">Hospitality</SelectItem>          break

                  <SelectItem value="industrial">Industrial</SelectItem>

                </SelectContent>        case 'irr':    },  onProjectApprove?: (projectId: string) => void

              </Select>

            </div>          aVal = a.financials.projectedReturns.irr



            <div>          bVal = b.financials.projectedReturns.irr    'approved': {   onProjectReject?: (projectId: string, reason: string) => void

              <label className="block text-sm font-medium mb-2">Sort By</label>

              <div className="flex space-x-2">          break

                <Select value={sortBy} onValueChange={setSortBy}>

                  <SelectTrigger className="flex-1">        case 'rating':      label: 'Approved', }

                    <SelectValue />

                  </SelectTrigger>          aVal = a.developer.credentials.rating

                  <SelectContent>

                    <SelectItem value="createdAt">Date Created</SelectItem>          bVal = b.developer.credentials.rating      color: 'bg-green-100 text-green-800 border-green-200',

                    <SelectItem value="title">Title</SelectItem>

                    <SelectItem value="fundingTarget">Funding Target</SelectItem>          break

                    <SelectItem value="irr">Expected IRR</SelectItem>

                    <SelectItem value="rating">Developer Rating</SelectItem>        default:      icon: <CheckCircle className="h-3 w-3" />export function ProjectList({ 

                  </SelectContent>

                </Select>          return 0

                <Button

                  variant="outline"      }    },  projects, 

                  size="icon"

                  onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}      

                >

                  <ArrowUpDown className="h-4 w-4" />      if (sortOrder === 'asc') {    'rejected': {   isAdmin = false, 

                </Button>

              </div>        return aVal > bVal ? 1 : -1

            </div>

          </div>      } else {      label: 'Rejected',   isDeveloper = false,

        </CardContent>

      </Card>        return aVal < bVal ? 1 : -1



      {/* Project Grid */}      }      color: 'bg-red-100 text-red-800 border-red-200',  isInvestor = false,

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {filteredProjects.map((project) => {    })

          const status = statusConfig[project.status]

                icon: <XCircle className="h-3 w-3" />  onProjectSelect,

          return (

            <Card   const handleProjectClick = (project: Project) => {

              key={project.id} 

              className="hover:shadow-lg transition-shadow cursor-pointer group"    setSelectedProject(project)    },  onProjectApprove,

              onClick={() => handleProjectClick(project)}

            >    onProjectSelect?.(project)

              <CardHeader className="pb-3">

                <div className="flex justify-between items-start">  }    'active': {   onProjectReject 

                  <div className="flex-1">

                    <CardTitle className="text-lg group-hover:text-blue-600 transition-colors">

                      {project.title}

                    </CardTitle>  const handleApprove = (projectId: string) => {      label: 'Active', }: ProjectListProps) {

                    <div className="flex items-center space-x-2 mt-2">

                      <Badge className={status.color}>    onProjectApprove?.(projectId)

                        {status.icon}

                        <span className="ml-1">{status.label}</span>  }      color: 'bg-blue-100 text-blue-800 border-blue-200',  const [filters, setFilters] = useState<ProjectFilters>({})

                      </Badge>

                      <Badge variant="outline" className="text-xs">

                        {project.type.replace('_', ' ').toUpperCase()}

                      </Badge>  const handleReject = (projectId: string) => {      icon: <TrendingUp className="h-3 w-3" />  const [sortBy, setSortBy] = useState<string>('createdAt')

                    </div>

                  </div>    if (rejectionReason.trim()) {

                  <div className="flex items-center space-x-1">

                    <Heart className="h-4 w-4 text-gray-400" />      onProjectReject?.(projectId, rejectionReason)    },  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc')

                    <span className="text-sm text-gray-500">{project.favoriteCount}</span>

                  </div>      setShowRejectModal(false)

                </div>

              </CardHeader>      setRejectionReason('')    'completed': {   const [searchTerm, setSearchTerm] = useState('')



              <CardContent className="space-y-4">      setSelectedProject(null)

                {/* Location */}

                <div className="flex items-center text-sm text-gray-600">    }      label: 'Completed',   const [selectedProject, setSelectedProject] = useState<Project | null>(null)

                  <MapPin className="h-4 w-4 mr-2" />

                  {project.location.city}, {project.location.state}  }

                </div>

      color: 'bg-emerald-100 text-emerald-800 border-emerald-200',  const [showRejectModal, setShowRejectModal] = useState(false)

                {/* Developer */}

                <div className="flex items-center justify-between">  const formatCurrency = (amount: number) => {

                  <div className="flex items-center">

                    <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mr-3">    return new Intl.NumberFormat('en-US', {      icon: <CheckCircle className="h-3 w-3" />  const [rejectionReason, setRejectionReason] = useState('')

                      <span className="text-white font-semibold text-xs">

                        {project.developer.name.split(' ').map(n => n[0]).join('')}      style: 'currency',

                      </span>

                    </div>      currency: 'USD',    },

                    <div>

                      <div className="text-sm font-medium">{project.developer.name}</div>      minimumFractionDigits: 0,

                      <div className="flex items-center">

                        <Star className="h-3 w-3 text-yellow-400 mr-1" />      maximumFractionDigits: 0    'cancelled': {   // Status configuration

                        <span className="text-xs text-gray-500">{project.developer.credentials.rating}/5</span>

                      </div>    }).format(amount)

                    </div>

                  </div>  }      label: 'Cancelled',   const statusConfig = {

                </div>



                {/* Financial Summary */}

                <div className="grid grid-cols-2 gap-4 pt-2 border-t">  const formatDate = (dateString: string) => {      color: 'bg-gray-100 text-gray-800 border-gray-200',    'draft': { 

                  <div>

                    <div className="text-xs text-gray-500">Funding Target</div>    return new Date(dateString).toLocaleDateString('en-US', {

                    <div className="font-semibold text-sm">

                      {formatCurrency(project.fundingStructure.totalRaiseTarget)}      year: 'numeric',      icon: <XCircle className="h-3 w-3" />      label: 'Draft', 

                    </div>

                  </div>      month: 'short',

                  <div>

                    <div className="text-xs text-gray-500">Expected IRR</div>      day: 'numeric'    }      color: 'bg-gray-100 text-gray-800 border-gray-200',

                    <div className="font-semibold text-sm text-green-600">

                      {project.financials.projectedReturns.irr}%    })

                    </div>

                  </div>  }  }      icon: <FileText className="h-3 w-3" />

                  <div>

                    <div className="text-xs text-gray-500">Min Investment</div>

                    <div className="font-semibold text-sm">

                      {formatCurrency(project.fundingStructure.minInvestment)}  return (    },

                    </div>

                  </div>    <div className="space-y-6">

                  <div>

                    <div className="text-xs text-gray-500">Completion</div>      {/* Header */}  // Filter and sort projects    'pending_admin_review': { 

                    <div className="font-semibold text-sm">

                      {formatDate(project.basics.expectedCompletion)}      <div className="flex justify-between items-center">

                    </div>

                  </div>        <div>  const filteredProjects = projects      label: 'Pending Review', 

                </div>

          <h1 className="text-3xl font-bold text-gray-900">

                {/* Admin Actions */}

                {isAdmin && project.status === 'pending_admin_review' && (            {isAdmin && 'Project Review Dashboard'}    .filter(project => {      color: 'bg-orange-100 text-orange-800 border-orange-200',

                  <div className="flex space-x-2 pt-2 border-t">

                    <Button             {isDeveloper && 'My Projects'}

                      size="sm" 

                      className="flex-1 bg-green-600 hover:bg-green-700"            {isInvestor && 'Investment Opportunities'}      if (searchTerm) {      icon: <Clock className="h-3 w-3" />

                      onClick={(e) => {

                        e.stopPropagation()            {!isAdmin && !isDeveloper && !isInvestor && 'Projects'}

                        handleApprove(project.id)

                      }}          </h1>        const searchLower = searchTerm.toLowerCase()    },

                    >

                      <CheckCircle className="h-3 w-3 mr-1" />          <p className="mt-2 text-gray-600">

                      Approve

                    </Button>            {isAdmin && 'Review and approve project submissions'}        if (!project.title.toLowerCase().includes(searchLower) &&     'approved': { 

                    <Button 

                      size="sm"             {isDeveloper && 'Manage your project portfolio'}

                      variant="destructive" 

                      className="flex-1"            {isInvestor && 'Discover vetted investment opportunities'}            !project.developer.name.toLowerCase().includes(searchLower) &&      label: 'Approved', 

                      onClick={(e) => {

                        e.stopPropagation()            {!isAdmin && !isDeveloper && !isInvestor && 'Browse all projects'}

                        setSelectedProject(project)

                        setShowRejectModal(true)          </p>            !project.location.city.toLowerCase().includes(searchLower)) {      color: 'bg-green-100 text-green-800 border-green-200',

                      }}

                    >        </div>

                      <XCircle className="h-3 w-3 mr-1" />

                      Reject        <div className="text-right">          return false      icon: <CheckCircle className="h-3 w-3" />

                    </Button>

                  </div>          <div className="text-2xl font-bold text-blue-600">{filteredProjects.length}</div>

                )}

          <div className="text-sm text-gray-500">        }    },

                {/* Investment Button for Approved Projects */}

                {isInvestor && project.status === 'approved' && project.isReadyForInvestment && (            {filteredProjects.length === 1 ? 'Project' : 'Projects'}

                  <Button className="w-full" onClick={(e) => e.stopPropagation()}>

                    <TrendingUp className="h-4 w-4 mr-2" />          </div>      }    'rejected': { 

                    View Investment Details

                  </Button>        </div>

                )}

      </div>            label: 'Rejected', 

                {/* View Count */}

                <div className="flex items-center justify-between text-xs text-gray-500 pt-2 border-t">

                  <div className="flex items-center">

                    <Eye className="h-3 w-3 mr-1" />      {/* Filters and Search */}      if (filters.status && !filters.status.includes(project.status)) return false      color: 'bg-red-100 text-red-800 border-red-200',

                    {project.viewCount} views

                  </div>      <Card>

                  <div>

                    Created {formatDate(project.createdAt)}        <CardContent className="pt-6">      if (filters.type && !filters.type.includes(project.type)) return false      icon: <XCircle className="h-3 w-3" />

                  </div>

                </div>          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

              </CardContent>

            </Card>            <div>      if (filters.minInvestment && project.fundingStructure.minInvestment < filters.minInvestment) return false    },

          )

        })}              <label className="block text-sm font-medium mb-2">Search</label>

      </div>

              <div className="relative">      if (filters.maxInvestment && project.fundingStructure.minInvestment > filters.maxInvestment) return false    'active': { 

      {/* Empty State */}

      {filteredProjects.length === 0 && (                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />

        <Card>

          <CardContent className="text-center py-12">                <Input            label: 'Active', 

            <Building2 className="h-12 w-12 text-gray-400 mx-auto mb-4" />

            <h3 className="text-lg font-medium text-gray-900 mb-2">No projects found</h3>                  placeholder="Search projects..."

            <p className="text-gray-500">

              {searchTerm || filters.status || filters.type                   value={searchTerm}      return true      color: 'bg-blue-100 text-blue-800 border-blue-200',

                ? 'Try adjusting your filters or search terms'

                : 'No projects have been created yet'}                  onChange={(e) => setSearchTerm(e.target.value)}

            </p>

          </CardContent>                  className="pl-10"    })      icon: <TrendingUp className="h-3 w-3" />

        </Card>

      )}                />



      {/* Reject Modal */}              </div>    .sort((a, b) => {    },

      {showRejectModal && selectedProject && (

        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">            </div>

          <Card className="w-full max-w-md mx-4">

            <CardHeader>      let aVal: any, bVal: any    'completed': { 

              <CardTitle>Reject Project</CardTitle>

              <CardDescription>            <div>

                Please provide a reason for rejecting "{selectedProject.title}"

              </CardDescription>              <label className="block text-sm font-medium mb-2">Status</label>            label: 'Completed', 

            </CardHeader>

            <CardContent className="space-y-4">              <Select onValueChange={(value) => setFilters({...filters, status: value ? [value as ProjectStatus] : undefined})}>

              <Textarea

                value={rejectionReason}                <SelectTrigger>      switch (sortBy) {      color: 'bg-emerald-100 text-emerald-800 border-emerald-200',

                onChange={(e) => setRejectionReason(e.target.value)}

                placeholder="Enter rejection reason..."                  <SelectValue placeholder="All statuses" />

                rows={4}

              />                </SelectTrigger>        case 'title':      icon: <CheckCircle className="h-3 w-3" />

              <div className="flex justify-end space-x-2">

                <Button                 <SelectContent>

                  variant="outline"

                  onClick={() => {                  <SelectItem value="">All statuses</SelectItem>          aVal = a.title    },

                    setShowRejectModal(false)

                    setRejectionReason('')                  <SelectItem value="pending_admin_review">Pending Review</SelectItem>

                    setSelectedProject(null)

                  }}                  <SelectItem value="approved">Approved</SelectItem>          bVal = b.title    'cancelled': { 

                >

                  Cancel                  <SelectItem value="active">Active</SelectItem>

                </Button>

                <Button                   <SelectItem value="rejected">Rejected</SelectItem>          break      label: 'Cancelled', 

                  variant="destructive"

                  onClick={() => handleReject(selectedProject.id)}                </SelectContent>

                  disabled={!rejectionReason.trim()}

                >              </Select>        case 'createdAt':      color: 'bg-gray-100 text-gray-800 border-gray-200',

                  Reject Project

                </Button>            </div>

              </div>

            </CardContent>          aVal = new Date(a.createdAt)      icon: <XCircle className="h-3 w-3" />

          </Card>

        </div>            <div>

      )}

    </div>              <label className="block text-sm font-medium mb-2">Type</label>          bVal = new Date(b.createdAt)    }

  )

}              <Select onValueChange={(value) => setFilters({...filters, type: value ? [value] : undefined})}>

                <SelectTrigger>          break  }

                  <SelectValue placeholder="All types" />

                </SelectTrigger>        case 'fundingTarget':

                <SelectContent>

                  <SelectItem value="">All types</SelectItem>          aVal = a.fundingStructure.totalRaiseTarget  // Filter and sort projects

                  <SelectItem value="residential">Residential</SelectItem>

                  <SelectItem value="commercial">Commercial</SelectItem>          bVal = b.fundingStructure.totalRaiseTarget  const filteredProjects = projects

                  <SelectItem value="mixed_use">Mixed Use</SelectItem>

                  <SelectItem value="hospitality">Hospitality</SelectItem>          break    .filter(project => {

                  <SelectItem value="industrial">Industrial</SelectItem>

                </SelectContent>        case 'irr':      if (searchTerm) {

              </Select>

            </div>          aVal = a.financials.projectedReturns.irr        const searchLower = searchTerm.toLowerCase()



            <div>          bVal = b.financials.projectedReturns.irr        if (!project.title.toLowerCase().includes(searchLower) && 

              <label className="block text-sm font-medium mb-2">Sort By</label>

              <div className="flex space-x-2">          break            !project.developer.name.toLowerCase().includes(searchLower) &&

                <Select value={sortBy} onValueChange={setSortBy}>

                  <SelectTrigger className="flex-1">        case 'rating':            !project.location.city.toLowerCase().includes(searchLower)) {

                    <SelectValue />

                  </SelectTrigger>          aVal = a.developer.credentials.rating          return false

                  <SelectContent>

                    <SelectItem value="createdAt">Date Created</SelectItem>          bVal = b.developer.credentials.rating        }

                    <SelectItem value="title">Title</SelectItem>

                    <SelectItem value="fundingTarget">Funding Target</SelectItem>          break      }

                    <SelectItem value="irr">Expected IRR</SelectItem>

                    <SelectItem value="rating">Developer Rating</SelectItem>        default:      

                  </SelectContent>

                </Select>          return 0      if (filters.status && !filters.status.includes(project.status)) return false

                <Button

                  variant="outline"      }      if (filters.type && !filters.type.includes(project.type)) return false

                  size="icon"

                  onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}            if (filters.minInvestment && project.fundingStructure.minInvestment < filters.minInvestment) return false

                >

                  <ArrowUpDown className="h-4 w-4" />      if (sortOrder === 'asc') {      if (filters.maxInvestment && project.fundingStructure.minInvestment > filters.maxInvestment) return false

                </Button>

              </div>        return aVal > bVal ? 1 : -1      

            </div>

          </div>      } else {      return true

        </CardContent>

      </Card>        return aVal < bVal ? 1 : -1    })



      {/* Project Grid */}      }    .sort((a, b) => {

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {filteredProjects.map((project) => {    })      let aVal: any, bVal: any

          const status = statusConfig[project.status]

                

          return (

            <Card   const handleProjectClick = (project: Project) => {      switch (sortBy) {

              key={project.id} 

              className="hover:shadow-lg transition-shadow cursor-pointer group"    setSelectedProject(project)        case 'title':

              onClick={() => handleProjectClick(project)}

            >    onProjectSelect?.(project)          aVal = a.title

              <CardHeader className="pb-3">

                <div className="flex justify-between items-start">  }          bVal = b.title

                  <div className="flex-1">

                    <CardTitle className="text-lg group-hover:text-blue-600 transition-colors">          break

                      {project.title}

                    </CardTitle>  const handleApprove = (projectId: string) => {        case 'createdAt':

                    <div className="flex items-center space-x-2 mt-2">

                      <Badge className={status.color}>    onProjectApprove?.(projectId)          aVal = new Date(a.createdAt)

                        {status.icon}

                        <span className="ml-1">{status.label}</span>  }          bVal = new Date(b.createdAt)

                      </Badge>

                      <Badge variant="outline" className="text-xs">          break

                        {project.type.replace('_', ' ').toUpperCase()}

                      </Badge>  const handleReject = (projectId: string) => {        case 'fundingTarget':

                    </div>

                  </div>    if (rejectionReason.trim()) {          aVal = a.fundingStructure.totalRaiseTarget

                  <div className="flex items-center space-x-1">

                    <Heart className="h-4 w-4 text-gray-400" />      onProjectReject?.(projectId, rejectionReason)          bVal = b.fundingStructure.totalRaiseTarget

                    <span className="text-sm text-gray-500">{project.favoriteCount}</span>

                  </div>      setShowRejectModal(false)          break

                </div>

              </CardHeader>      setRejectionReason('')        case 'irr':



              <CardContent className="space-y-4">      setSelectedProject(null)          aVal = a.financials.projectedReturns.irr

                {/* Location */}

                <div className="flex items-center text-sm text-gray-600">    }          bVal = b.financials.projectedReturns.irr

                  <MapPin className="h-4 w-4 mr-2" />

                  {project.location.city}, {project.location.state}  }          break

                </div>

        case 'rating':

                {/* Developer */}

                <div className="flex items-center justify-between">  const formatCurrency = (amount: number) => {          aVal = a.developer.credentials.rating

                  <div className="flex items-center">

                    <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mr-3">    return new Intl.NumberFormat('en-US', {          bVal = b.developer.credentials.rating

                      <span className="text-white font-semibold text-xs">

                        {project.developer.name.split(' ').map(n => n[0]).join('')}      style: 'currency',          break

                      </span>

                    </div>      currency: 'USD',        default:

                    <div>

                      <div className="text-sm font-medium">{project.developer.name}</div>      minimumFractionDigits: 0,          return 0

                      <div className="flex items-center">

                        <Star className="h-3 w-3 text-yellow-400 mr-1" />      maximumFractionDigits: 0      }

                        <span className="text-xs text-gray-500">{project.developer.credentials.rating}/5</span>

                      </div>    }).format(amount)      

                    </div>

                  </div>  }      if (sortOrder === 'asc') {

                </div>

        return aVal > bVal ? 1 : -1

                {/* Financial Summary */}

                <div className="grid grid-cols-2 gap-4 pt-2 border-t">  const formatDate = (dateString: string) => {      } else {

                  <div>

                    <div className="text-xs text-gray-500">Funding Target</div>    return new Date(dateString).toLocaleDateString('en-US', {        return aVal < bVal ? 1 : -1

                    <div className="font-semibold text-sm">

                      {formatCurrency(project.fundingStructure.totalRaiseTarget)}      year: 'numeric',      }

                    </div>

                  </div>      month: 'short',    })

                  <div>

                    <div className="text-xs text-gray-500">Expected IRR</div>      day: 'numeric'

                    <div className="font-semibold text-sm text-green-600">

                      {project.financials.projectedReturns.irr}%    })  const handleProjectClick = (project: Project) => {

                    </div>

                  </div>  }    setSelectedProject(project)

                  <div>

                    <div className="text-xs text-gray-500">Min Investment</div>    onProjectSelect?.(project)

                    <div className="font-semibold text-sm">

                      {formatCurrency(project.fundingStructure.minInvestment)}  return (  }

                    </div>

                  </div>    <div className="space-y-6">

                  <div>

                    <div className="text-xs text-gray-500">Completion</div>      {/* Header */}  const handleApprove = (projectId: string) => {

                    <div className="font-semibold text-sm">

                      {formatDate(project.basics.expectedCompletion)}      <div className="flex justify-between items-center">    onProjectApprove?.(projectId)

                    </div>

                  </div>        <div>  }

                </div>

          <h1 className="text-3xl font-bold text-gray-900">

                {/* Admin Actions */}

                {isAdmin && project.status === 'pending_admin_review' && (            {isAdmin && 'Project Review Dashboard'}  const handleReject = (projectId: string) => {

                  <div className="flex space-x-2 pt-2 border-t">

                    <Button             {isDeveloper && 'My Projects'}    if (rejectionReason.trim()) {

                      size="sm" 

                      className="flex-1 bg-green-600 hover:bg-green-700"            {isInvestor && 'Investment Opportunities'}      onProjectReject?.(projectId, rejectionReason)

                      onClick={(e) => {

                        e.stopPropagation()            {!isAdmin && !isDeveloper && !isInvestor && 'Projects'}      setShowRejectModal(false)

                        handleApprove(project.id)

                      }}          </h1>      setRejectionReason('')

                    >

                      <CheckCircle className="h-3 w-3 mr-1" />          <p className="mt-2 text-gray-600">      setSelectedProject(null)

                      Approve

                    </Button>            {isAdmin && 'Review and approve project submissions'}    }

                    <Button 

                      size="sm"             {isDeveloper && 'Manage your project portfolio'}  }

                      variant="destructive" 

                      className="flex-1"            {isInvestor && 'Discover vetted investment opportunities'}

                      onClick={(e) => {

                        e.stopPropagation()            {!isAdmin && !isDeveloper && !isInvestor && 'Browse all projects'}  const formatCurrency = (amount: number) => {

                        setSelectedProject(project)

                        setShowRejectModal(true)          </p>    return new Intl.NumberFormat('en-US', {

                      }}

                    >        </div>      style: 'currency',

                      <XCircle className="h-3 w-3 mr-1" />

                      Reject        <div className="text-right">      currency: 'USD',

                    </Button>

                  </div>          <div className="text-2xl font-bold text-blue-600">{filteredProjects.length}</div>      minimumFractionDigits: 0,

                )}

          <div className="text-sm text-gray-500">      maximumFractionDigits: 0

                {/* Investment Button for Approved Projects */}

                {isInvestor && project.status === 'approved' && project.isReadyForInvestment && (            {filteredProjects.length === 1 ? 'Project' : 'Projects'}    }).format(amount)

                  <Button className="w-full" onClick={(e) => e.stopPropagation()}>

                    <TrendingUp className="h-4 w-4 mr-2" />          </div>  }

                    View Investment Details

                  </Button>        </div>

                )}

      </div>  const formatDate = (dateString: string) => {

                {/* View Count */}

                <div className="flex items-center justify-between text-xs text-gray-500 pt-2 border-t">    return new Date(dateString).toLocaleDateString('en-US', {

                  <div className="flex items-center">

                    <Eye className="h-3 w-3 mr-1" />      {/* Filters and Search */}      year: 'numeric',

                    {project.viewCount} views

                  </div>      <Card>      month: 'short',

                  <div>

                    Created {formatDate(project.createdAt)}        <CardContent className="pt-6">      day: 'numeric'

                  </div>

                </div>          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">    })

              </CardContent>

            </Card>            <div>  }

          )

        })}              <label className="block text-sm font-medium mb-2">Search</label>

      </div>

              <div className="relative">  return (

      {/* Empty State */}

      {filteredProjects.length === 0 && (                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />    <div className="space-y-6">

        <Card>

          <CardContent className="text-center py-12">                <Input      {/* Header */}

            <Building2 className="h-12 w-12 text-gray-400 mx-auto mb-4" />

            <h3 className="text-lg font-medium text-gray-900 mb-2">No projects found</h3>                  placeholder="Search projects..."      <div className="flex justify-between items-center">

            <p className="text-gray-500">

              {searchTerm || filters.status || filters.type                   value={searchTerm}        <div>

                ? 'Try adjusting your filters or search terms'

                : 'No projects have been created yet'}                  onChange={(e) => setSearchTerm(e.target.value)}          <h1 className="text-3xl font-bold text-gray-900">

            </p>

          </CardContent>                  className="pl-10"            {isAdmin && 'Project Review Dashboard'}

        </Card>

      )}                />            {isDeveloper && 'My Projects'}



      {/* Reject Modal */}              </div>            {isInvestor && 'Investment Opportunities'}

      {showRejectModal && selectedProject && (

        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">            </div>            {!isAdmin && !isDeveloper && !isInvestor && 'Projects'}

          <Card className="w-full max-w-md mx-4">

            <CardHeader>          </h1>

              <CardTitle>Reject Project</CardTitle>

              <CardDescription>            <div>          <p className="mt-2 text-gray-600">

                Please provide a reason for rejecting "{selectedProject.title}"

              </CardDescription>              <label className="block text-sm font-medium mb-2">Status</label>            {isAdmin && 'Review and approve project submissions'}

            </CardHeader>

            <CardContent className="space-y-4">              <Select onValueChange={(value) => setFilters({...filters, status: value ? [value as ProjectStatus] : undefined})}>            {isDeveloper && 'Manage your project portfolio'}

              <Textarea

                value={rejectionReason}                <SelectTrigger>            {isInvestor && 'Discover vetted investment opportunities'}

                onChange={(e) => setRejectionReason(e.target.value)}

                placeholder="Enter rejection reason..."                  <SelectValue placeholder="All statuses" />            {!isAdmin && !isDeveloper && !isInvestor && 'Browse all projects'}

                rows={4}

              />                </SelectTrigger>          </p>

              <div className="flex justify-end space-x-2">

                <Button                 <SelectContent>        </div>

                  variant="outline"

                  onClick={() => {                  <SelectItem value="">All statuses</SelectItem>        <div className="text-right">

                    setShowRejectModal(false)

                    setRejectionReason('')                  <SelectItem value="pending_admin_review">Pending Review</SelectItem>          <div className="text-2xl font-bold text-blue-600">{filteredProjects.length}</div>

                    setSelectedProject(null)

                  }}                  <SelectItem value="approved">Approved</SelectItem>          <div className="text-sm text-gray-500">

                >

                  Cancel                  <SelectItem value="active">Active</SelectItem>            {filteredProjects.length === 1 ? 'Project' : 'Projects'}

                </Button>

                <Button                   <SelectItem value="rejected">Rejected</SelectItem>          </div>

                  variant="destructive"

                  onClick={() => handleReject(selectedProject.id)}                </SelectContent>        </div>

                  disabled={!rejectionReason.trim()}

                >              </Select>      </div>

                  Reject Project

                </Button>            </div>

              </div>

            </CardContent>      {/* Filters and Search */}

          </Card>

        </div>            <div>      <Card>

      )}

    </div>              <label className="block text-sm font-medium mb-2">Type</label>        <CardContent className="pt-6">

  )

}              <Select onValueChange={(value) => setFilters({...filters, type: value ? [value] : undefined})}>          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

                <SelectTrigger>            <div>

                  <SelectValue placeholder="All types" />              <label className="block text-sm font-medium mb-2">Search</label>

                </SelectTrigger>              <div className="relative">

                <SelectContent>                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />

                  <SelectItem value="">All types</SelectItem>                <Input

                  <SelectItem value="residential">Residential</SelectItem>                  placeholder="Search projects..."

                  <SelectItem value="commercial">Commercial</SelectItem>                  value={searchTerm}

                  <SelectItem value="mixed_use">Mixed Use</SelectItem>                  onChange={(e) => setSearchTerm(e.target.value)}

                  <SelectItem value="hospitality">Hospitality</SelectItem>                  className="pl-10"

                  <SelectItem value="industrial">Industrial</SelectItem>                />

                </SelectContent>              </div>

              </Select>            </div>

            </div>

            <div>

            <div>              <label className="block text-sm font-medium mb-2">Status</label>

              <label className="block text-sm font-medium mb-2">Sort By</label>              <Select onValueChange={(value) => setFilters({...filters, status: value ? [value as ProjectStatus] : undefined})}>

              <div className="flex space-x-2">                <SelectTrigger>

                <Select value={sortBy} onValueChange={setSortBy}>                  <SelectValue placeholder="All statuses" />

                  <SelectTrigger className="flex-1">                </SelectTrigger>

                    <SelectValue />                <SelectContent>

                  </SelectTrigger>                  <SelectItem value="">All statuses</SelectItem>

                  <SelectContent>                  <SelectItem value="pending_admin_review">Pending Review</SelectItem>

                    <SelectItem value="createdAt">Date Created</SelectItem>                  <SelectItem value="approved">Approved</SelectItem>

                    <SelectItem value="title">Title</SelectItem>                  <SelectItem value="active">Active</SelectItem>

                    <SelectItem value="fundingTarget">Funding Target</SelectItem>                  <SelectItem value="rejected">Rejected</SelectItem>

                    <SelectItem value="irr">Expected IRR</SelectItem>                </SelectContent>

                    <SelectItem value="rating">Developer Rating</SelectItem>              </Select>

                  </SelectContent>            </div>

                </Select>

                <Button            <div>

                  variant="outline"              <label className="block text-sm font-medium mb-2">Type</label>

                  size="icon"              <Select onValueChange={(value) => setFilters({...filters, type: value ? [value] : undefined})}>

                  onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}                <SelectTrigger>

                >                  <SelectValue placeholder="All types" />

                  <ArrowUpDown className="h-4 w-4" />                </SelectTrigger>

                </Button>                <SelectContent>

              </div>                  <SelectItem value="">All types</SelectItem>

            </div>                  <SelectItem value="residential">Residential</SelectItem>

          </div>                  <SelectItem value="commercial">Commercial</SelectItem>

        </CardContent>                  <SelectItem value="mixed_use">Mixed Use</SelectItem>

      </Card>                  <SelectItem value="hospitality">Hospitality</SelectItem>

                  <SelectItem value="industrial">Industrial</SelectItem>

      {/* Project Grid */}                </SelectContent>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">              </Select>

        {filteredProjects.map((project) => {            </div>

          const status = statusConfig[project.status]

                      <div>

          return (              <label className="block text-sm font-medium mb-2">Sort By</label>

            <Card               <div className="flex space-x-2">

              key={project.id}                 <Select value={sortBy} onValueChange={setSortBy}>

              className="hover:shadow-lg transition-shadow cursor-pointer group"                  <SelectTrigger className="flex-1">

              onClick={() => handleProjectClick(project)}                    <SelectValue />

            >                  </SelectTrigger>

              <CardHeader className="pb-3">                  <SelectContent>

                <div className="flex justify-between items-start">                    <SelectItem value="createdAt">Date Created</SelectItem>

                  <div className="flex-1">                    <SelectItem value="title">Title</SelectItem>

                    <CardTitle className="text-lg group-hover:text-blue-600 transition-colors">                    <SelectItem value="fundingTarget">Funding Target</SelectItem>

                      {project.title}                    <SelectItem value="irr">Expected IRR</SelectItem>

                    </CardTitle>                    <SelectItem value="rating">Developer Rating</SelectItem>

                    <div className="flex items-center space-x-2 mt-2">                  </SelectContent>

                      <Badge className={status.color}>                </Select>

                        {status.icon}                <Button

                        <span className="ml-1">{status.label}</span>                  variant="outline"

                      </Badge>                  size="icon"

                      <Badge variant="outline" className="text-xs">                  onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}

                        {project.type.replace('_', ' ').toUpperCase()}                >

                      </Badge>                  <ArrowUpDown className="h-4 w-4" />

                    </div>                </Button>

                  </div>              </div>

                  <div className="flex items-center space-x-1">            </div>

                    <Heart className="h-4 w-4 text-gray-400" />          </div>

                    <span className="text-sm text-gray-500">{project.favoriteCount}</span>        </CardContent>

                  </div>      </Card>

                </div>

              </CardHeader>      {/* Project Grid */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

              <CardContent className="space-y-4">        {filteredProjects.map((project) => {

                {/* Location */}          const status = statusConfig[project.status]

                <div className="flex items-center text-sm text-gray-600">          

                  <MapPin className="h-4 w-4 mr-2" />          return (

                  {project.location.city}, {project.location.state}            <Card 

                </div>              key={project.id} 

              className="hover:shadow-lg transition-shadow cursor-pointer group"

                {/* Developer */}              onClick={() => handleProjectClick(project)}

                <div className="flex items-center justify-between">            >

                  <div className="flex items-center">              <CardHeader className="pb-3">

                    <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mr-3">                <div className="flex justify-between items-start">

                      <span className="text-white font-semibold text-xs">                  <div className="flex-1">

                        {project.developer.name.split(' ').map(n => n[0]).join('')}                    <CardTitle className="text-lg group-hover:text-blue-600 transition-colors">

                      </span>                      {project.title}

                    </div>                    </CardTitle>

                    <div>                    <div className="flex items-center space-x-2 mt-2">

                      <div className="text-sm font-medium">{project.developer.name}</div>                      <Badge className={status.color}>

                      <div className="flex items-center">                        {status.icon}

                        <Star className="h-3 w-3 text-yellow-400 mr-1" />                        <span className="ml-1">{status.label}</span>

                        <span className="text-xs text-gray-500">{project.developer.credentials.rating}/5</span>                      </Badge>

                      </div>                      <Badge variant="outline" className="text-xs">

                    </div>                        {project.type.replace('_', ' ').toUpperCase()}

                  </div>                      </Badge>

                </div>                    </div>

                  </div>

                {/* Financial Summary */}                  <div className="flex items-center space-x-1">

                <div className="grid grid-cols-2 gap-4 pt-2 border-t">                    <Heart className="h-4 w-4 text-gray-400" />

                  <div>                    <span className="text-sm text-gray-500">{project.favoriteCount}</span>

                    <div className="text-xs text-gray-500">Funding Target</div>                  </div>

                    <div className="font-semibold text-sm">                </div>

                      {formatCurrency(project.fundingStructure.totalRaiseTarget)}              </CardHeader>

                    </div>

                  </div>              <CardContent className="space-y-4">

                  <div>                {/* Location */}

                    <div className="text-xs text-gray-500">Expected IRR</div>                <div className="flex items-center text-sm text-gray-600">

                    <div className="font-semibold text-sm text-green-600">                  <MapPin className="h-4 w-4 mr-2" />

                      {project.financials.projectedReturns.irr}%                  {project.location.city}, {project.location.state}

                    </div>                </div>

                  </div>

                  <div>                {/* Developer */}

                    <div className="text-xs text-gray-500">Min Investment</div>                <div className="flex items-center justify-between">

                    <div className="font-semibold text-sm">                  <div className="flex items-center">

                      {formatCurrency(project.fundingStructure.minInvestment)}                    <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mr-3">

                    </div>                      <span className="text-white font-semibold text-xs">

                  </div>                        {project.developer.name.split(' ').map(n => n[0]).join('')}

                  <div>                      </span>

                    <div className="text-xs text-gray-500">Completion</div>                    </div>

                    <div className="font-semibold text-sm">                    <div>

                      {formatDate(project.basics.expectedCompletion)}                      <div className="text-sm font-medium">{project.developer.name}</div>

                    </div>                      <div className="flex items-center">

                  </div>                        <Star className="h-3 w-3 text-yellow-400 mr-1" />

                </div>                        <span className="text-xs text-gray-500">{project.developer.credentials.rating}/5</span>

                      </div>

                {/* Admin Actions */}                    </div>

                {isAdmin && project.status === 'pending_admin_review' && (                  </div>

                  <div className="flex space-x-2 pt-2 border-t">                </div>

                    <Button 

                      size="sm"                 {/* Financial Summary */}

                      className="flex-1 bg-green-600 hover:bg-green-700"                <div className="grid grid-cols-2 gap-4 pt-2 border-t">

                      onClick={(e) => {                  <div>

                        e.stopPropagation()                    <div className="text-xs text-gray-500">Funding Target</div>

                        handleApprove(project.id)                    <div className="font-semibold text-sm">

                      }}                      {formatCurrency(project.fundingStructure.totalRaiseTarget)}

                    >                    </div>

                      <CheckCircle className="h-3 w-3 mr-1" />                  </div>

                      Approve                  <div>

                    </Button>                    <div className="text-xs text-gray-500">Expected IRR</div>

                    <Button                     <div className="font-semibold text-sm text-green-600">

                      size="sm"                       {project.financials.projectedReturns.irr}%

                      variant="destructive"                     </div>

                      className="flex-1"                  </div>

                      onClick={(e) => {                  <div>

                        e.stopPropagation()                    <div className="text-xs text-gray-500">Min Investment</div>

                        setSelectedProject(project)                    <div className="font-semibold text-sm">

                        setShowRejectModal(true)                      {formatCurrency(project.fundingStructure.minInvestment)}

                      }}                    </div>

                    >                  </div>

                      <XCircle className="h-3 w-3 mr-1" />                  <div>

                      Reject                    <div className="text-xs text-gray-500">Completion</div>

                    </Button>                    <div className="font-semibold text-sm">

                  </div>                      {formatDate(project.basics.expectedCompletion)}

                )}                    </div>

                  </div>

                {/* Investment Button for Approved Projects */}                </div>

                {isInvestor && project.status === 'approved' && project.isReadyForInvestment && (

                  <Button className="w-full" onClick={(e) => e.stopPropagation()}>                {/* Admin Actions */}

                    <TrendingUp className="h-4 w-4 mr-2" />                {isAdmin && project.status === 'pending_admin_review' && (

                    View Investment Details                  <div className="flex space-x-2 pt-2 border-t">

                  </Button>                    <Button 

                )}                      size="sm" 

                      className="flex-1 bg-green-600 hover:bg-green-700"

                {/* View Count */}                      onClick={(e) => {

                <div className="flex items-center justify-between text-xs text-gray-500 pt-2 border-t">                        e.stopPropagation()

                  <div className="flex items-center">                        handleApprove(project.id)

                    <Eye className="h-3 w-3 mr-1" />                      }}

                    {project.viewCount} views                    >

                  </div>                      <CheckCircle className="h-3 w-3 mr-1" />

                  <div>                      Approve

                    Created {formatDate(project.createdAt)}                    </Button>

                  </div>                    <Button 

                </div>                      size="sm" 

              </CardContent>                      variant="destructive" 

            </Card>                      className="flex-1"

          )                      onClick={(e) => {

        })}                        e.stopPropagation()

      </div>                        setSelectedProject(project)

                        setShowRejectModal(true)

      {/* Empty State */}                      }}

      {filteredProjects.length === 0 && (                    >

        <Card>                      <XCircle className="h-3 w-3 mr-1" />

          <CardContent className="text-center py-12">                      Reject

            <Building2 className="h-12 w-12 text-gray-400 mx-auto mb-4" />                    </Button>

            <h3 className="text-lg font-medium text-gray-900 mb-2">No projects found</h3>                  </div>

            <p className="text-gray-500">                )}

              {searchTerm || filters.status || filters.type 

                ? 'Try adjusting your filters or search terms'                {/* Investment Button for Approved Projects */}

                : 'No projects have been created yet'}                {isInvestor && project.status === 'approved' && project.isReadyForInvestment && (

            </p>                  <Button className="w-full" onClick={(e) => e.stopPropagation()}>

          </CardContent>                    <TrendingUp className="h-4 w-4 mr-2" />

        </Card>                    View Investment Details

      )}                  </Button>

                )}

      {/* Reject Modal */}

      {showRejectModal && selectedProject && (                {/* View Count */}

        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">                <div className="flex items-center justify-between text-xs text-gray-500 pt-2 border-t">

          <Card className="w-full max-w-md mx-4">                  <div className="flex items-center">

            <CardHeader>                    <Eye className="h-3 w-3 mr-1" />

              <CardTitle>Reject Project</CardTitle>                    {project.viewCount} views

              <CardDescription>                  </div>

                Please provide a reason for rejecting "{selectedProject.title}"                  <div>

              </CardDescription>                    Created {formatDate(project.createdAt)}

            </CardHeader>                  </div>

            <CardContent className="space-y-4">                </div>

              <Textarea              </CardContent>

                value={rejectionReason}            </Card>

                onChange={(e) => setRejectionReason(e.target.value)}          )

                placeholder="Enter rejection reason..."        })}

                rows={4}      </div>

              />

              <div className="flex justify-end space-x-2">      {/* Empty State */}

                <Button       {filteredProjects.length === 0 && (

                  variant="outline"        <Card>

                  onClick={() => {          <CardContent className="text-center py-12">

                    setShowRejectModal(false)            <Building2 className="h-12 w-12 text-gray-400 mx-auto mb-4" />

                    setRejectionReason('')            <h3 className="text-lg font-medium text-gray-900 mb-2">No projects found</h3>

                    setSelectedProject(null)            <p className="text-gray-500">

                  }}              {searchTerm || filters.status || filters.type 

                >                ? 'Try adjusting your filters or search terms'

                  Cancel                : 'No projects have been created yet'}

                </Button>            </p>

                <Button           </CardContent>

                  variant="destructive"        </Card>

                  onClick={() => handleReject(selectedProject.id)}      )}

                  disabled={!rejectionReason.trim()}

                >      {/* Reject Modal */}

                  Reject Project      {showRejectModal && selectedProject && (

                </Button>        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">

              </div>          <Card className="w-full max-w-md mx-4">

            </CardContent>            <CardHeader>

          </Card>              <CardTitle>Reject Project</CardTitle>

        </div>              <CardDescription>

      )}                Please provide a reason for rejecting "{selectedProject.title}"

    </div>              </CardDescription>

  )            </CardHeader>

}            <CardContent className="space-y-4">
              <Textarea
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                placeholder="Enter rejection reason..."
                rows={4}
              />
              <div className="flex justify-end space-x-2">
                <Button 
                  variant="outline"
                  onClick={() => {
                    setShowRejectModal(false)
                    setRejectionReason('')
                    setSelectedProject(null)
                  }}
                >
                  Cancel
                </Button>
                <Button 
                  variant="destructive"
                  onClick={() => handleReject(selectedProject.id)}
                  disabled={!rejectionReason.trim()}
                >
                  Reject Project
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
