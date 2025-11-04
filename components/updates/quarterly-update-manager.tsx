"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { useAuth } from "@/contexts/auth-context"
import { 
  Calendar, 
  Edit, 
  Eye, 
  Send, 
  Trash2, 
  Clock, 
  CheckCircle, 
  AlertTriangle,
  Plus,
  Search,
  Filter,
  Download,
  Users,
  FileText,
  Image,
  Building2,
  DollarSign,
  Target,
  Mail,
  MoreHorizontal,
  Copy,
  Archive
} from "lucide-react"
import { QuarterlyUpdateCreator } from "./quarterly-update-creator-simple"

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
  recipientCount: number
  status: 'draft' | 'sent' | 'scheduled'
  deliveryStatus?: {
    sent: number
    failed: number
    total: number
  }
  createdBy: {
    id: string
    name: string
    role: string
  }
}

interface Project {
  id: string
  name: string
  status: string
  investorCount: number
  expectedCompletion: string
}

export function QuarterlyUpdateManager() {
  const { user } = useAuth()
  const [updates, setUpdates] = useState<QuarterlyUpdate[]>([])
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedTab, setSelectedTab] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedProject, setSelectedProject] = useState('all')
  const [selectedYear, setSelectedYear] = useState('all')
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [editingUpdate, setEditingUpdate] = useState<QuarterlyUpdate | null>(null)
  const [deleteConfirmation, setDeleteConfirmation] = useState<string | null>(null)

  useEffect(() => {
    fetchUpdates()
    fetchProjects()
  }, [])

  const fetchUpdates = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/updates/quarterly')
      if (response.ok) {
        const result = await response.json()
        setUpdates(result.data.updates || [])
      }
    } catch (error) {
      console.error('Failed to fetch updates:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchProjects = () => {
    // Mock project data - in real app, fetch from API
    const mockProjects: Project[] = [
      {
        id: 'hardy-st-duplex',
        name: '25 Hardy St Duplex',
        status: 'Under Construction',
        investorCount: 2,
        expectedCompletion: '2026-06-30'
      },
      {
        id: 'melbourne-tower',
        name: 'Collins Street Tower',
        status: 'Planning',
        investorCount: 5,
        expectedCompletion: '2027-12-15'
      },
      {
        id: 'sydney-waterfront',
        name: 'Darling Harbour Waterfront',
        status: 'Under Construction',
        investorCount: 8,
        expectedCompletion: '2026-09-30'
      }
    ]
    setProjects(mockProjects)
  }

  const handleDeleteUpdate = async (updateId: string) => {
    try {
      const response = await fetch(`/api/updates/quarterly?id=${updateId}`, {
        method: 'DELETE'
      })
      
      if (response.ok) {
        setUpdates(updates.filter(update => update.id !== updateId))
        setDeleteConfirmation(null)
      } else {
        const error = await response.json()
        alert(`Error: ${error.error}`)
      }
    } catch (error) {
      console.error('Failed to delete update:', error)
      alert('Failed to delete update')
    }
  }

  const handleSendUpdate = async (update: QuarterlyUpdate) => {
    try {
      const response = await fetch('/api/updates/quarterly/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          updateId: update.id,
          projectId: update.projectId,
          recipients: [], // Will be fetched from project data
        })
      })

      if (response.ok) {
        // Update the update status to sent
        setUpdates(updates.map(u => 
          u.id === update.id 
            ? { ...u, status: 'sent', sentAt: new Date().toISOString() }
            : u
        ))
        alert('✅ Update sent successfully to all investors!')
      } else {
        throw new Error('Failed to send update')
      }
    } catch (error) {
      console.error('Failed to send update:', error)
      alert('❌ Failed to send update')
    }
  }

  const handleDuplicateUpdate = (update: QuarterlyUpdate) => {
    const currentQuarter = Math.ceil((new Date().getMonth() + 1) / 3)
    const currentYear = new Date().getFullYear()
    
    const duplicatedUpdate = {
      ...update,
      id: `update-${Date.now()}`,
      quarter: `Q${currentQuarter}`,
      year: currentYear,
      title: `${update.title} (Copy)`,
      status: 'draft' as const,
      sentAt: undefined,
      createdAt: new Date().toISOString(),
      deliveryStatus: undefined
    }
    
    setEditingUpdate(duplicatedUpdate)
    setShowCreateDialog(true)
  }

  const formatCurrency = (amount: string) => {
    const num = parseInt(amount) || 0
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
    }).format(num)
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
    return <FileText className="w-4 h-4 text-gray-600" />
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'sent': return 'bg-green-100 text-green-800'
      case 'draft': return 'bg-yellow-100 text-yellow-800'
      case 'scheduled': return 'bg-blue-100 text-blue-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'sent': return <CheckCircle className="w-4 h-4" />
      case 'draft': return <Edit className="w-4 h-4" />
      case 'scheduled': return <Clock className="w-4 h-4" />
      default: return <AlertTriangle className="w-4 h-4" />
    }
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

  // Filter updates based on search and filters
  const filteredUpdates = updates.filter(update => {
    const matchesSearch = update.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         update.projectName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         update.summary.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesTab = selectedTab === 'all' || update.status === selectedTab
    const matchesProject = selectedProject === 'all' || update.projectId === selectedProject
    const matchesYear = selectedYear === 'all' || update.year.toString() === selectedYear
    
    return matchesSearch && matchesTab && matchesProject && matchesYear
  })

  // Group updates by status for overview
  const updatesByStatus = {
    draft: updates.filter(u => u.status === 'draft').length,
    sent: updates.filter(u => u.status === 'sent').length,
    scheduled: updates.filter(u => u.status === 'scheduled').length,
    total: updates.length
  }

  const years = Array.from(new Set(updates.map(u => u.year.toString()))).sort().reverse()

  if (loading) {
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
            <Calendar className="w-8 h-8 text-blue-600" />
            Quarterly Update Manager
          </h1>
          <p className="text-muted-foreground mt-1">
            Create, manage, and send quarterly updates to investors
          </p>
        </div>
        <Button onClick={() => {
          setEditingUpdate(null)
          setShowCreateDialog(true)
        }} className="bg-blue-600 hover:bg-blue-700">
          <Plus className="w-4 h-4 mr-2" />
          Create Update
        </Button>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Updates</p>
                <p className="text-2xl font-bold text-blue-600">{updatesByStatus.total}</p>
              </div>
              <Calendar className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Sent Updates</p>
                <p className="text-2xl font-bold text-green-600">{updatesByStatus.sent}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Draft Updates</p>
                <p className="text-2xl font-bold text-yellow-600">{updatesByStatus.draft}</p>
              </div>
              <Edit className="w-8 h-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Projects</p>
                <p className="text-2xl font-bold text-purple-600">{projects.length}</p>
              </div>
              <Building2 className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <Input
                placeholder="Search updates..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full"
              />
            </div>
            <Select value={selectedProject} onValueChange={setSelectedProject}>
              <SelectTrigger>
                <SelectValue placeholder="All Projects" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Projects</SelectItem>
                {projects.map(project => (
                  <SelectItem key={project.id} value={project.id}>
                    {project.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedYear} onValueChange={setSelectedYear}>
              <SelectTrigger>
                <SelectValue placeholder="All Years" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Years</SelectItem>
                {years.map(year => (
                  <SelectItem key={year} value={year}>
                    {year}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button variant="outline" onClick={() => {
              setSearchTerm('')
              setSelectedProject('all')
              setSelectedYear('all')
            }}>
              Clear Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all">All Updates ({updatesByStatus.total})</TabsTrigger>
          <TabsTrigger value="draft">Drafts ({updatesByStatus.draft})</TabsTrigger>
          <TabsTrigger value="sent">Sent ({updatesByStatus.sent})</TabsTrigger>
          <TabsTrigger value="scheduled">Scheduled ({updatesByStatus.scheduled})</TabsTrigger>
        </TabsList>

        <TabsContent value={selectedTab}>
          {filteredUpdates.length === 0 ? (
            <Card>
              <CardContent className="pt-6">
                <div className="text-center py-8">
                  <Calendar className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                  <h3 className="text-lg font-semibold mb-2">No Updates Found</h3>
                  <p className="text-muted-foreground mb-4">
                    {selectedTab === 'all' 
                      ? 'Start by creating your first quarterly update.'
                      : `No ${selectedTab} updates match your current filters.`
                    }
                  </p>
                  <Button onClick={() => {
                    setEditingUpdate(null)
                    setShowCreateDialog(true)
                  }}>
                    <Plus className="w-4 h-4 mr-2" />
                    Create Update
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {filteredUpdates.map((update) => (
                <Card key={update.id} className="border-l-4 border-l-blue-500">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <CardTitle className="text-lg">{update.title}</CardTitle>
                          <Badge className={getStatusColor(update.status)}>
                            {getStatusIcon(update.status)}
                            <span className="ml-1">{update.status.toUpperCase()}</span>
                          </Badge>
                        </div>
                        <CardDescription className="flex items-center gap-4 text-sm">
                          <span className="flex items-center gap-1">
                            <Building2 className="w-4 h-4" />
                            {update.projectName}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {update.quarter} {update.year}
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            {update.recipientCount} investors
                          </span>
                        </CardDescription>
                      </div>
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Update Actions</DialogTitle>
                            <DialogDescription>
                              Choose an action for "{update.title}"
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-2">
                            <Button 
                              variant="outline" 
                              className="w-full justify-start"
                              onClick={() => {
                                setEditingUpdate(update)
                                setShowCreateDialog(true)
                              }}
                            >
                              <Edit className="w-4 h-4 mr-2" />
                              Edit Update
                            </Button>
                            <Button 
                              variant="outline" 
                              className="w-full justify-start"
                              onClick={() => handleDuplicateUpdate(update)}
                            >
                              <Copy className="w-4 h-4 mr-2" />
                              Duplicate Update
                            </Button>
                            {update.status === 'draft' && (
                              <Button 
                                variant="outline" 
                                className="w-full justify-start"
                                onClick={() => handleSendUpdate(update)}
                              >
                                <Send className="w-4 h-4 mr-2" />
                                Send to Investors
                              </Button>
                            )}
                            <Button 
                              variant="outline" 
                              className="w-full justify-start text-red-600 hover:text-red-700"
                              onClick={() => setDeleteConfirmation(update.id)}
                            >
                              <Trash2 className="w-4 h-4 mr-2" />
                              Delete Update
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    <div className="space-y-4">
                      <p className="text-muted-foreground">{update.summary}</p>

                      {/* Progress Metrics */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-blue-50 p-3 rounded-lg">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-sm font-medium">Budget Progress</span>
                            <span className="text-sm text-blue-600">{calculateBudgetUtilization(update)}%</span>
                          </div>
                          <Progress value={calculateBudgetUtilization(update)} className="h-2 mb-1" />
                          <div className="text-xs text-muted-foreground">
                            {formatCurrency(update.budgetSpent)} of {formatCurrency(update.budgetAllocated)}
                          </div>
                        </div>
                        
                        <div className="bg-green-50 p-3 rounded-lg">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-sm font-medium">Completion</span>
                            <span className="text-sm text-green-600">{calculateCompletionPercentage(update)}%</span>
                          </div>
                          <Progress value={calculateCompletionPercentage(update)} className="h-2 mb-1" />
                          <div className="text-xs text-muted-foreground">
                            {update.milestonesCompleted} of {update.milestonesTotal} milestones
                          </div>
                        </div>
                      </div>

                      {/* Attachments */}
                      {update.attachments && update.attachments.length > 0 && (
                        <div>
                          <p className="text-sm font-medium mb-2">Attachments ({update.attachments.length})</p>
                          <div className="flex flex-wrap gap-2">
                            {update.attachments.slice(0, 3).map((attachment) => (
                              <div key={attachment.id} className="flex items-center gap-2 bg-gray-50 px-3 py-2 rounded-lg text-sm">
                                {getFileIcon(attachment.type)}
                                <span className="truncate max-w-32">{attachment.name}</span>
                                <span className="text-xs text-gray-500">({formatFileSize(attachment.size)})</span>
                              </div>
                            ))}
                            {update.attachments.length > 3 && (
                              <div className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-lg text-sm text-gray-600">
                                +{update.attachments.length - 3} more
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Status Info */}
                      <div className="flex items-center justify-between pt-2 border-t">
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>Created: {new Date(update.createdAt).toLocaleDateString('en-AU')}</span>
                          {update.sentAt && (
                            <span>Sent: {new Date(update.sentAt).toLocaleDateString('en-AU')}</span>
                          )}
                        </div>
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              setEditingUpdate(update)
                              setShowCreateDialog(true)
                            }}
                          >
                            <Edit className="w-4 h-4 mr-1" />
                            Edit
                          </Button>
                          {update.status === 'draft' && (
                            <Button
                              size="sm"
                              onClick={() => handleSendUpdate(update)}
                              className="bg-green-600 hover:bg-green-700"
                            >
                              <Send className="w-4 h-4 mr-1" />
                              Send
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Create/Edit Update Dialog */}
      <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingUpdate ? 'Edit Quarterly Update' : 'Create New Quarterly Update'}
            </DialogTitle>
            <DialogDescription>
              {editingUpdate 
                ? 'Update your quarterly report and send it to investors'
                : 'Create a new quarterly update to keep investors informed about project progress'
              }
            </DialogDescription>
          </DialogHeader>
          
          <QuarterlyUpdateCreator
            projectId={editingUpdate?.projectId || 'hardy-st-duplex'}
            projectName={editingUpdate?.projectName || '25 Hardy St Duplex'}
            investors={[
              { id: 'inv-1', name: 'James Investor', email: 'equity@luxivana.com', investmentAmount: 1425000, shareholding: 50 },
              { id: 'inv-2', name: 'Michael Chen', email: 'michael@example.com', investmentAmount: 1425000, shareholding: 50 }
            ]}
            onUpdateCreated={(update) => {
              if (editingUpdate) {
                // Update existing
                setUpdates(updates.map(u => u.id === editingUpdate.id ? { ...update, id: editingUpdate.id } : u))
              } else {
                // Add new
                setUpdates([update, ...updates])
              }
              setShowCreateDialog(false)
              setEditingUpdate(null)
            }}
            initialData={editingUpdate}
          />
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={!!deleteConfirmation} onOpenChange={() => setDeleteConfirmation(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Update</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this quarterly update? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteConfirmation(null)}>
              Cancel
            </Button>
            <Button 
              variant="destructive" 
              onClick={() => deleteConfirmation && handleDeleteUpdate(deleteConfirmation)}
            >
              Delete Update
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}