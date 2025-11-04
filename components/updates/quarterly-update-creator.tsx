"use client"

import { useState, useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { 
  FileText, 
  Upload, 
  X, 
  Calendar, 
  Users, 
  Building2, 
  Send, 
  Save, 
  Eye, 
  Paperclip,
  Image,
  FileIcon,
  AlertTriangle,
  CheckCircle,
  Info,
  TrendingUp,
  DollarSign,
  Clock
} from "lucide-react"

// Rich text editor imports (using a simple implementation)
import dynamic from 'next/dynamic'

// Dynamically import rich text editor to avoid SSR issues
const RichTextEditor = dynamic(() => import('./rich-text-editor'), { 
  ssr: false,
  loading: () => <div className="h-40 bg-gray-100 rounded animate-pulse" />
})

interface QuarterlyUpdateCreatorProps {
  projectId: string
  projectName: string
  investors: Array<{
    id: string
    name: string
    email: string
    investmentAmount: number
    shareholding: number
  }>
  onUpdateCreated?: (update: QuarterlyUpdate) => void
}

interface AttachedFile {
  id: string
  name: string
  size: number
  type: string
  url?: string
  uploadProgress?: number
}

interface QuarterlyUpdate {
  id: string
  projectId: string
  quarter: string
  year: number
  title: string
  summary: string
  content: string
  attachments: AttachedFile[]
  financialMetrics: {
    currentValue?: number
    expectedCompletion?: string
    budget: {
      allocated: number
      spent: number
      remaining: number
    }
    milestones: {
      completed: number
      total: number
    }
  }
  createdAt: string
  sentAt?: string
  recipientCount: number
  status: 'draft' | 'sent' | 'scheduled'
}

export function QuarterlyUpdateCreator({ 
  projectId, 
  projectName, 
  investors, 
  onUpdateCreated 
}: QuarterlyUpdateCreatorProps) {
  const [updateData, setUpdateData] = useState<Partial<QuarterlyUpdate>>({
    projectId,
    quarter: `Q${Math.ceil((new Date().getMonth() + 1) / 3)}`,
    year: new Date().getFullYear(),
    title: '',
    summary: '',
    content: '',
    attachments: [],
    financialMetrics: {
      budget: {
        allocated: 0,
        spent: 0,
        remaining: 0
      },
      milestones: {
        completed: 0,
        total: 0
      }
    },
    status: 'draft'
  })

  const [attachments, setAttachments] = useState<AttachedFile[]>([])
  const [isUploading, setIsUploading] = useState(false)
  const [previewMode, setPreviewMode] = useState(false)
  const [isSending, setIsSending] = useState(false)
  const [sendConfirmation, setSendConfirmation] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const quarters = ['Q1', 'Q2', 'Q3', 'Q4']
  const currentYear = new Date().getFullYear()
  const years = [currentYear - 1, currentYear, currentYear + 1]

  const handleFileUpload = async (files: FileList) => {
    if (!files.length) return

    setIsUploading(true)
    const newAttachments: AttachedFile[] = []

    for (const file of Array.from(files)) {
      // Validate file
      if (file.size > 50 * 1024 * 1024) { // 50MB limit
        alert(`File "${file.name}" is too large. Maximum size is 50MB.`)
        continue
      }

      const allowedTypes = [
        'image/jpeg', 'image/png', 'image/gif', 'image/webp',
        'application/pdf', 'application/msword', 
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'application/vnd.ms-excel',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'text/plain', 'text/csv'
      ]

      if (!allowedTypes.includes(file.type)) {
        alert(`File type "${file.type}" is not supported.`)
        continue
      }

      const attachment: AttachedFile = {
        id: `file-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        name: file.name,
        size: file.size,
        type: file.type,
        uploadProgress: 0
      }

      newAttachments.push(attachment)

      // Simulate upload progress
      const uploadInterval = setInterval(() => {
        attachment.uploadProgress = Math.min((attachment.uploadProgress || 0) + 10, 90)
        setAttachments(prev => [...prev.filter(a => a.id !== attachment.id), attachment])
      }, 200)

      // Simulate upload completion
      setTimeout(() => {
        clearInterval(uploadInterval)
        attachment.uploadProgress = 100
        attachment.url = URL.createObjectURL(file) // In real app, this would be the server URL
        setAttachments(prev => [...prev.filter(a => a.id !== attachment.id), attachment])
      }, 2500)
    }

    setAttachments(prev => [...prev, ...newAttachments])
    setIsUploading(false)
  }

  const removeAttachment = (attachmentId: string) => {
    setAttachments(prev => prev.filter(a => a.id !== attachmentId))
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const getFileIcon = (fileType: string) => {
    if (fileType.startsWith('image/')) return <Image className="w-4 h-4" />
    if (fileType === 'application/pdf') return <FileText className="w-4 h-4" />
    return <FileIcon className="w-4 h-4" />
  }

  const calculateCompletionPercentage = () => {
    const metrics = updateData.financialMetrics
    if (!metrics) return 0
    return metrics.milestones.total > 0 
      ? Math.round((metrics.milestones.completed / metrics.milestones.total) * 100)
      : 0
  }

  const calculateBudgetUtilization = () => {
    const budget = updateData.financialMetrics?.budget
    if (!budget || budget.allocated === 0) return 0
    return Math.round((budget.spent / budget.allocated) * 100)
  }

  const validateUpdate = () => {
    const errors = []
    if (!updateData.title?.trim()) errors.push('Title is required')
    if (!updateData.summary?.trim()) errors.push('Summary is required')
    if (!updateData.content?.trim()) errors.push('Content is required')
    return errors
  }

  const handleSaveUpdate = async () => {
    const validationErrors = validateUpdate()
    if (validationErrors.length > 0) {
      alert(`Please fix the following errors:\n${validationErrors.join('\n')}`)
      return
    }

    try {
      const update: QuarterlyUpdate = {
        ...updateData,
        id: `update-${Date.now()}`,
        attachments,
        createdAt: new Date().toISOString(),
        recipientCount: investors.length,
        status: 'draft'
      } as QuarterlyUpdate

      // Save to API
      const response = await fetch('/api/updates/quarterly', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(update)
      })

      if (response.ok) {
        alert('✅ Update saved successfully!')
        onUpdateCreated?.(update)
      } else {
        throw new Error('Failed to save update')
      }
    } catch (error) {
      alert('❌ Failed to save update. Please try again.')
      console.error('Save error:', error)
    }
  }

  const handleSendUpdate = async () => {
    const validationErrors = validateUpdate()
    if (validationErrors.length > 0) {
      alert(`Please fix the following errors:\n${validationErrors.join('\n')}`)
      return
    }

    setIsSending(true)
    try {
      const update: QuarterlyUpdate = {
        ...updateData,
        id: `update-${Date.now()}`,
        attachments,
        createdAt: new Date().toISOString(),
        sentAt: new Date().toISOString(),
        recipientCount: investors.length,
        status: 'sent'
      } as QuarterlyUpdate

      // Send via API
      const response = await fetch('/api/updates/quarterly/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          update,
          recipients: investors.map(inv => ({ 
            id: inv.id, 
            email: inv.email, 
            name: inv.name 
          }))
        })
      })

      if (response.ok) {
        alert(`✅ Quarterly update sent successfully to ${investors.length} investors!`)
        setSendConfirmation(false)
        onUpdateCreated?.(update)
      } else {
        throw new Error('Failed to send update')
      }
    } catch (error) {
      alert('❌ Failed to send update. Please try again.')
      console.error('Send error:', error)
    } finally {
      setIsSending(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-blue-600" />
            Create Quarterly Update
          </CardTitle>
          <CardDescription>
            Send project updates to {investors.length} investors for {projectName}
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Basic Information */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Update Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label>Quarter</Label>
              <Select 
                value={updateData.quarter} 
                onValueChange={(value) => setUpdateData(prev => ({ ...prev, quarter: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {quarters.map(quarter => (
                    <SelectItem key={quarter} value={quarter}>{quarter}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label>Year</Label>
              <Select 
                value={updateData.year?.toString()} 
                onValueChange={(value) => setUpdateData(prev => ({ ...prev, year: parseInt(value) }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {years.map(year => (
                    <SelectItem key={year} value={year.toString()}>{year}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Status</Label>
              <Badge variant="outline" className="w-full justify-center py-2">
                {updateData.status === 'draft' ? 'Draft' : 'Sent'}
              </Badge>
            </div>
          </div>

          <div>
            <Label>Update Title</Label>
            <Input
              placeholder="e.g., Q3 2025 Progress Update - Construction Milestone Reached"
              value={updateData.title || ''}
              onChange={(e) => setUpdateData(prev => ({ ...prev, title: e.target.value }))}
            />
          </div>

          <div>
            <Label>Executive Summary</Label>
            <Textarea
              placeholder="Brief overview of key highlights and progress for this quarter..."
              rows={3}
              value={updateData.summary || ''}
              onChange={(e) => setUpdateData(prev => ({ ...prev, summary: e.target.value }))}
            />
          </div>
        </CardContent>
      </Card>

      {/* Financial Metrics */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Financial & Progress Metrics
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-medium">Budget Information</h4>
              <div className="grid grid-cols-1 gap-3">
                <div>
                  <Label>Budget Allocated</Label>
                  <Input
                    type="number"
                    placeholder="0"
                    value={updateData.financialMetrics?.budget.allocated || ''}
  const updateFinancialMetrics = (field: string, value: any) => {
    setUpdateData(prev => {
      const currentMetrics = prev.financialMetrics || {
        budget: { allocated: 0, spent: 0, remaining: 0 },
        milestones: { completed: 0, total: 0 }
      }
      
      if (field === 'budget.allocated') {
        const allocated = parseInt(value) || 0
        const spent = currentMetrics.budget?.spent || 0
        return {
          ...prev,
          financialMetrics: {
            ...currentMetrics,
            budget: { allocated, spent, remaining: allocated - spent }
          }
        }
      } else if (field === 'budget.spent') {
        const spent = parseInt(value) || 0
        const allocated = currentMetrics.budget?.allocated || 0
        return {
          ...prev,
          financialMetrics: {
            ...currentMetrics,
            budget: { allocated, spent, remaining: allocated - spent }
          }
        }
      } else if (field === 'milestones.completed') {
        return {
          ...prev,
          financialMetrics: {
            ...currentMetrics,
            milestones: {
              completed: parseInt(value) || 0,
              total: currentMetrics.milestones?.total || 0
            }
          }
        }
      } else if (field === 'milestones.total') {
        return {
          ...prev,
          financialMetrics: {
            ...currentMetrics,
            milestones: {
              completed: currentMetrics.milestones?.completed || 0,
              total: parseInt(value) || 0
            }
          }
        }
      } else if (field === 'expectedCompletion') {
        return {
          ...prev,
          financialMetrics: {
            ...currentMetrics,
            expectedCompletion: value
          }
        }
      }
      
      return prev
    })
  }}}
                  />
                </div>
                <div>
                  <Label>Budget Spent</Label>
                  <Input
                    type="number"
                    placeholder="0"
                    value={updateData.financialMetrics?.budget.spent || ''}
                    onChange={(e) => setUpdateData(prev => ({
                      ...prev,
                      financialMetrics: {
                        ...prev.financialMetrics,
                        budget: {
                          ...prev.financialMetrics?.budget,
                          allocated: prev.financialMetrics?.budget?.allocated || 0,
                          spent: parseInt(e.target.value) || 0,
                          remaining: (prev.financialMetrics?.budget?.allocated || 0) - (parseInt(e.target.value) || 0)
                        }
                      }
                    }))}
                  />
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <Label className="text-sm text-muted-foreground">Budget Utilization</Label>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all"
                        style={{ width: `${Math.min(calculateBudgetUtilization(), 100)}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium">{calculateBudgetUtilization()}%</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-medium">Project Milestones</h4>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label>Completed</Label>
                  <Input
                    type="number"
                    placeholder="0"
                    value={updateData.financialMetrics?.milestones.completed || ''}
                    onChange={(e) => setUpdateData(prev => ({
                      ...prev,
                      financialMetrics: {
                        ...prev.financialMetrics,
                        milestones: {
                          ...prev.financialMetrics?.milestones,
                          completed: parseInt(e.target.value) || 0,
                          total: prev.financialMetrics?.milestones?.total || 0
                        }
                      }
                    }))}
                  />
                </div>
                <div>
                  <Label>Total</Label>
                  <Input
                    type="number"
                    placeholder="0"
                    value={updateData.financialMetrics?.milestones.total || ''}
                    onChange={(e) => setUpdateData(prev => ({
                      ...prev,
                      financialMetrics: {
                        ...prev.financialMetrics,
                        milestones: {
                          ...prev.financialMetrics?.milestones,
                          completed: prev.financialMetrics?.milestones?.completed || 0,
                          total: parseInt(e.target.value) || 0
                        }
                      }
                    }))}
                  />
                </div>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg">
                <Label className="text-sm text-muted-foreground">Project Completion</Label>
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-green-600 h-2 rounded-full transition-all"
                      style={{ width: `${calculateCompletionPercentage()}%` }}
                    />
                  </div>
                  <span className="text-sm font-medium">{calculateCompletionPercentage()}%</span>
                </div>
              </div>
              
              <div>
                <Label>Expected Completion</Label>
                <Input
                  type="date"
                  value={updateData.financialMetrics?.expectedCompletion || ''}
                  onChange={(e) => setUpdateData(prev => ({
                    ...prev,
                    financialMetrics: {
                      ...prev.financialMetrics,
                      expectedCompletion: e.target.value
                    }
                  }))}
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Rich Text Content */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Detailed Update Content</CardTitle>
          <CardDescription>
            Use the editor below to create rich content with formatting, images, and detailed project information
          </CardDescription>
        </CardHeader>
        <CardContent>
          <RichTextEditor
            content={updateData.content || ''}
            onChange={(content) => setUpdateData(prev => ({ ...prev, content }))}
            placeholder="Write your detailed quarterly update here. You can include project progress, milestones achieved, upcoming activities, financial updates, photos, and any other relevant information for investors..."
          />
        </CardContent>
      </Card>

      {/* File Attachments */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Paperclip className="w-5 h-5" />
            Attachments
          </CardTitle>
          <CardDescription>
            Add documents, photos, reports, or other files to include with your update
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="image/*,.pdf,.doc,.docx,.xls,.xlsx,.txt,.csv"
              onChange={(e) => e.target.files && handleFileUpload(e.target.files)}
              className="hidden"
            />
            <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
            <p className="text-lg font-medium mb-2">Drop files here or click to browse</p>
            <p className="text-sm text-gray-500 mb-4">
              Supports: Images, PDF, Word, Excel, Text files (Max 50MB each)
            </p>
            <Button
              variant="outline"
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploading}
            >
              <Upload className="w-4 h-4 mr-2" />
              {isUploading ? 'Uploading...' : 'Select Files'}
            </Button>
          </div>

          {attachments.length > 0 && (
            <div className="space-y-2">
              <h4 className="font-medium">Attached Files ({attachments.length})</h4>
              <div className="space-y-2">
                {attachments.map((file) => (
                  <div key={file.id} className="flex items-center gap-3 p-3 border rounded-lg">
                    {getFileIcon(file.type)}
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{file.name}</p>
                      <p className="text-sm text-gray-500">{formatFileSize(file.size)}</p>
                      {file.uploadProgress !== undefined && file.uploadProgress < 100 && (
                        <div className="w-full bg-gray-200 rounded-full h-1 mt-1">
                          <div 
                            className="bg-blue-600 h-1 rounded-full transition-all"
                            style={{ width: `${file.uploadProgress}%` }}
                          />
                        </div>
                      )}
                    </div>
                    {file.uploadProgress === 100 && (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeAttachment(file.id)}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              variant="outline"
              onClick={() => setPreviewMode(true)}
              className="flex-1"
            >
              <Eye className="w-4 h-4 mr-2" />
              Preview Update
            </Button>
            
            <Button
              variant="outline"
              onClick={handleSaveUpdate}
              className="flex-1"
            >
              <Save className="w-4 h-4 mr-2" />
              Save as Draft
            </Button>
            
            <Button
              onClick={() => setSendConfirmation(true)}
              className="flex-1 bg-green-600 hover:bg-green-700"
              disabled={validateUpdate().length > 0}
            >
              <Send className="w-4 h-4 mr-2" />
              Send to Investors ({investors.length})
            </Button>
          </div>

          {validateUpdate().length > 0 && (
            <Alert className="mt-4">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                Please complete all required fields before sending: {validateUpdate().join(', ')}
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Send Confirmation Dialog */}
      <Dialog open={sendConfirmation} onOpenChange={setSendConfirmation}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Send Quarterly Update</DialogTitle>
            <DialogDescription>
              This will send your {updateData.quarter} {updateData.year} update to all {investors.length} investors.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <Alert>
              <Info className="h-4 w-4" />
              <AlertDescription>
                <ul className="space-y-1 text-sm">
                  <li>• Investors will receive an email notification with the update content</li>
                  <li>• All attachments will be included in the email</li>
                  <li>• The update will also appear in investors' property dashboards</li>
                  <li>• This action cannot be undone</li>
                </ul>
              </AlertDescription>
            </Alert>

            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-medium mb-2">Recipients ({investors.length})</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                {investors.slice(0, 6).map(investor => (
                  <div key={investor.id} className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-gray-400" />
                    <span>{investor.name}</span>
                  </div>
                ))}
                {investors.length > 6 && (
                  <div className="text-gray-500">
                    and {investors.length - 6} more investors...
                  </div>
                )}
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => setSendConfirmation(false)}
              disabled={isSending}
            >
              Cancel
            </Button>
            <Button 
              onClick={handleSendUpdate}
              disabled={isSending}
              className="bg-green-600 hover:bg-green-700"
            >
              {isSending ? (
                <>
                  <Clock className="w-4 h-4 mr-2 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  Send Update
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}