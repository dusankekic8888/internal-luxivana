"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { useAuth } from "@/contexts/auth-context"
import { 
  Building2, 
  Calendar, 
  Download, 
  TrendingUp, 
  DollarSign, 
  Target, 
  Clock, 
  FileText, 
  Image, 
  FileIcon,
  ChevronDown,
  ChevronUp,
  Mail,
  Eye,
  CheckCircle,
  AlertCircle,
  Info
} from "lucide-react"

interface PropertyDashboardProps {
  projectId: string
}

interface QuarterlyUpdate {
  id: string
  projectId: string
  projectName: string
  quarter: string
  year: number
  title: string
  summary: string
  content: string
  budgetAllocated: string
  budgetSpent: string
  milestonesCompleted: string
  milestonesTotal: string
  expectedCompletion?: string
  attachments: Array<{
    id: string
    name: string
    size: number
    type: string
    url: string
  }>
  createdAt: string
  sentAt?: string
  status: 'draft' | 'sent'
}

interface ProjectInfo {
  id: string
  name: string
  type: string
  status: string
  expectedCompletion: string
  totalInvestment: number
  yourInvestment: number
  shareholding: number
  expectedReturn: number
  currentValuation: number
}

export function InvestorPropertyDashboard({ projectId }: PropertyDashboardProps) {
  const { user } = useAuth()
  const [updates, setUpdates] = useState<QuarterlyUpdate[]>([])
  const [projectInfo, setProjectInfo] = useState<ProjectInfo | null>(null)
  const [loading, setLoading] = useState(true)
  const [expandedUpdate, setExpandedUpdate] = useState<string | null>(null)
  const [selectedTab, setSelectedTab] = useState('overview')

  useEffect(() => {
    fetchProjectData()
    fetchQuarterlyUpdates()
  }, [projectId])

  const fetchProjectData = async () => {
    try {
      // Mock project data - in real app, fetch from API
      const mockProjectInfo: ProjectInfo = {
        id: projectId,
        name: '25 Hardy St Duplex',
        type: 'Residential Development',
        status: 'Under Construction',
        expectedCompletion: '2026-06-30',
        totalInvestment: 2850000,
        yourInvestment: 1425000,
        shareholding: 50,
        expectedReturn: 2125000,
        currentValuation: 3200000
      }
      setProjectInfo(mockProjectInfo)
    } catch (error) {
      console.error('Failed to fetch project data:', error)
    }
  }

  const fetchQuarterlyUpdates = async () => {
    try {
      setLoading(true)
      const response = await fetch(
        `/api/updates/quarterly?projectId=${projectId}&investorId=${user?.id || 'current-user'}`
      )
      
      if (response.ok) {
        const result = await response.json()
        setUpdates(result.data.updates || [])
      }
    } catch (error) {
      console.error('Failed to fetch quarterly updates:', error)
    } finally {
      setLoading(false)
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
    }).format(amount)
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const getFileIcon = (fileType: string) => {
    if (fileType.startsWith('image/')) return <Image className="w-4 h-4 text-blue-600" />
    if (fileType === 'application/pdf') return <FileText className="w-4 h-4 text-red-600" />
    return <FileIcon className="w-4 h-4 text-gray-600" />
  }

  const calculateBudgetUtilization = (update: QuarterlyUpdate) => {
    const allocated = parseInt(update.budgetAllocated) || 0
    const spent = parseInt(update.budgetSpent) || 0
    return allocated > 0 ? Math.round((spent / allocated) * 100) : 0
  }

  const calculateCompletionPercentage = (update: QuarterlyUpdate) => {
    const total = parseInt(update.milestonesTotal) || 0
    const completed = parseInt(update.milestonesCompleted) || 0
    return total > 0 ? Math.round((completed / total) * 100) : 0
  }

  const getLatestUpdate = () => {
    return updates.length > 0 ? updates[0] : null
  }

  const calculateProjectROI = () => {
    if (!projectInfo) return 0
    return ((projectInfo.expectedReturn - projectInfo.yourInvestment) / projectInfo.yourInvestment * 100).toFixed(1)
  }

  const getProjectStatusColor = () => {
    if (!projectInfo) return 'bg-gray-100 text-gray-800'
    switch (projectInfo.status.toLowerCase()) {
      case 'completed': return 'bg-green-100 text-green-800'
      case 'under construction': return 'bg-blue-100 text-blue-800'
      case 'planning': return 'bg-yellow-100 text-yellow-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  if (!projectInfo) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <Building2 className="w-8 h-8 text-blue-600" />
            {projectInfo.name}
          </h1>
          <p className="text-muted-foreground mt-1">{projectInfo.type}</p>
          <div className="flex items-center gap-2 mt-2">
            <Badge className={getProjectStatusColor()}>
              {projectInfo.status}
            </Badge>
            <Badge variant="outline">
              Expected: {new Date(projectInfo.expectedCompletion).toLocaleDateString('en-AU')}
            </Badge>
          </div>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Your Investment</p>
                <p className="text-2xl font-bold text-blue-600">
                  {formatCurrency(projectInfo.yourInvestment)}
                </p>
                <p className="text-sm text-muted-foreground">{projectInfo.shareholding}% ownership</p>
              </div>
              <DollarSign className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Expected Return</p>
                <p className="text-2xl font-bold text-green-600">
                  {formatCurrency(projectInfo.expectedReturn)}
                </p>
                <p className="text-sm text-green-600">+{calculateProjectROI()}% ROI</p>
              </div>
              <TrendingUp className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Current Valuation</p>
                <p className="text-2xl font-bold text-purple-600">
                  {formatCurrency(projectInfo.currentValuation)}
                </p>
                <p className="text-sm text-purple-600">
                  {((projectInfo.currentValuation / projectInfo.totalInvestment - 1) * 100).toFixed(1)}% growth
                </p>
              </div>
              <Target className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Expected Completion</p>
                <p className="text-lg font-bold text-orange-600">
                  {new Date(projectInfo.expectedCompletion).toLocaleDateString('en-AU', {
                    month: 'short',
                    year: 'numeric'
                  })}
                </p>
                <p className="text-sm text-muted-foreground">
                  {Math.round((new Date(projectInfo.expectedCompletion).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24 * 30))} months
                </p>
              </div>
              <Clock className="w-8 h-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview">Project Overview</TabsTrigger>
          <TabsTrigger value="updates">Quarterly Updates ({updates.length})</TabsTrigger>
          <TabsTrigger value="timeline">Project Timeline</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <div className="space-y-6">
            {/* Latest Update Summary */}
            {getLatestUpdate() && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-blue-600" />
                    Latest Update - {getLatestUpdate()?.quarter} {getLatestUpdate()?.year}
                  </CardTitle>
                  <CardDescription>
                    Most recent quarterly update from property management
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-2">{getLatestUpdate()?.title}</h4>
                      <p className="text-muted-foreground">{getLatestUpdate()?.summary}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium">Budget Utilization</span>
                          <span className="text-sm text-blue-600">{calculateBudgetUtilization(getLatestUpdate()!)}%</span>
                        </div>
                        <Progress value={calculateBudgetUtilization(getLatestUpdate()!)} className="h-2" />
                      </div>
                      
                      <div className="bg-green-50 p-4 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium">Project Completion</span>
                          <span className="text-sm text-green-600">{calculateCompletionPercentage(getLatestUpdate()!)}%</span>
                        </div>
                        <Progress value={calculateCompletionPercentage(getLatestUpdate()!)} className="h-2" />
                      </div>
                    </div>

                    <Button 
                      variant="outline" 
                      onClick={() => setSelectedTab('updates')}
                      className="w-full"
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      View All Updates
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Project Financial Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Financial Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <span className="font-medium">Total Project Investment</span>
                      <span className="font-bold">{formatCurrency(projectInfo.totalInvestment)}</span>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                      <span className="font-medium">Your Investment</span>
                      <span className="font-bold text-blue-600">{formatCurrency(projectInfo.yourInvestment)}</span>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <span className="font-medium">Ownership Percentage</span>
                      <span className="font-bold">{projectInfo.shareholding}%</span>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                      <span className="font-medium">Expected Return</span>
                      <span className="font-bold text-green-600">{formatCurrency(projectInfo.expectedReturn)}</span>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
                      <span className="font-medium">Current Valuation</span>
                      <span className="font-bold text-purple-600">{formatCurrency(projectInfo.currentValuation)}</span>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-orange-50 rounded-lg">
                      <span className="font-medium">Projected ROI</span>
                      <span className="font-bold text-orange-600">+{calculateProjectROI()}%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="updates">
          <div className="space-y-6">
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              </div>
            ) : updates.length === 0 ? (
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center py-8">
                    <Calendar className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                    <h3 className="text-lg font-semibold mb-2">No Updates Available</h3>
                    <p className="text-muted-foreground">
                      Quarterly updates will appear here once property management sends them.
                    </p>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {updates.map((update) => (
                  <Card key={update.id} className="border-l-4 border-l-blue-500">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="text-lg">{update.title}</CardTitle>
                          <CardDescription className="flex items-center gap-2 mt-1">
                            <Calendar className="w-4 h-4" />
                            {update.quarter} {update.year} • Sent {new Date(update.sentAt || update.createdAt).toLocaleDateString('en-AU')}
                          </CardDescription>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setExpandedUpdate(expandedUpdate === update.id ? null : update.id)}
                        >
                          {expandedUpdate === update.id ? (
                            <ChevronUp className="w-4 h-4" />
                          ) : (
                            <ChevronDown className="w-4 h-4" />
                          )}
                        </Button>
                      </div>
                    </CardHeader>
                    
                    <CardContent>
                      <div className="space-y-4">
                        <p className="text-muted-foreground">{update.summary}</p>

                        {/* Quick Metrics */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="bg-blue-50 p-3 rounded-lg">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-sm font-medium">Budget Progress</span>
                              <span className="text-sm text-blue-600">{calculateBudgetUtilization(update)}%</span>
                            </div>
                            <Progress value={calculateBudgetUtilization(update)} className="h-2" />
                            <div className="text-xs text-muted-foreground mt-1">
                              {formatCurrency(parseInt(update.budgetSpent))} of {formatCurrency(parseInt(update.budgetAllocated))}
                            </div>
                          </div>
                          
                          <div className="bg-green-50 p-3 rounded-lg">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-sm font-medium">Completion</span>
                              <span className="text-sm text-green-600">{calculateCompletionPercentage(update)}%</span>
                            </div>
                            <Progress value={calculateCompletionPercentage(update)} className="h-2" />
                            <div className="text-xs text-muted-foreground mt-1">
                              {update.milestonesCompleted} of {update.milestonesTotal} milestones
                            </div>
                          </div>
                        </div>

                        {/* Expanded Content */}
                        {expandedUpdate === update.id && (
                          <div className="space-y-4 pt-4 border-t">
                            <div>
                              <h4 className="font-medium mb-2">Detailed Update</h4>
                              <div className="bg-gray-50 p-4 rounded-lg">
                                <div className="whitespace-pre-line text-sm">{update.content}</div>
                              </div>
                            </div>

                            {update.expectedCompletion && (
                              <div className="bg-yellow-50 border border-yellow-200 p-3 rounded-lg">
                                <div className="flex items-center gap-2">
                                  <Clock className="w-4 h-4 text-yellow-600" />
                                  <span className="font-medium text-yellow-800">Expected Completion</span>
                                </div>
                                <p className="text-yellow-700 mt-1">
                                  {new Date(update.expectedCompletion).toLocaleDateString('en-AU', {
                                    weekday: 'long',
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric'
                                  })}
                                </p>
                              </div>
                            )}

                            {/* Attachments */}
                            {update.attachments && update.attachments.length > 0 && (
                              <div>
                                <h4 className="font-medium mb-3 flex items-center gap-2">
                                  <FileText className="w-4 h-4" />
                                  Attachments ({update.attachments.length})
                                </h4>
                                <div className="space-y-2">
                                  {update.attachments.map((attachment) => (
                                    <div key={attachment.id} className="flex items-center gap-3 p-3 bg-white border rounded-lg">
                                      {getFileIcon(attachment.type)}
                                      <div className="flex-1 min-w-0">
                                        <p className="font-medium truncate">{attachment.name}</p>
                                        <p className="text-sm text-gray-500">{formatFileSize(attachment.size)}</p>
                                      </div>
                                      <Button variant="outline" size="sm" asChild>
                                        <a href={attachment.url} download={attachment.name}>
                                          <Download className="w-4 h-4 mr-2" />
                                          Download
                                        </a>
                                      </Button>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="timeline">
          <Card>
            <CardHeader>
              <CardTitle>Project Timeline</CardTitle>
              <CardDescription>
                Key milestones and expected completion dates
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Timeline items based on updates */}
                {updates.map((update, index) => (
                  <div key={update.id} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                        {index + 1}
                      </div>
                      {index < updates.length - 1 && (
                        <div className="w-px h-16 bg-gray-200 mt-2"></div>
                      )}
                    </div>
                    <div className="flex-1 pb-8">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-medium">{update.quarter} {update.year} Update</h4>
                        <Badge variant="outline" className="text-xs">
                          {new Date(update.sentAt || update.createdAt).toLocaleDateString('en-AU')}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{update.title}</p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span>🏗️ {calculateCompletionPercentage(update)}% Complete</span>
                        <span>💰 {calculateBudgetUtilization(update)}% Budget Used</span>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Future milestone */}
                <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 bg-gray-300 text-gray-600 rounded-full flex items-center justify-center text-sm font-bold">
                      <Target className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-medium">Project Completion</h4>
                      <Badge variant="outline" className="text-xs">
                        Expected {new Date(projectInfo.expectedCompletion).toLocaleDateString('en-AU')}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">Final completion and investor distribution</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}