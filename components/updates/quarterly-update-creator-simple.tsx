"use client"

import { useState, useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { 
  Calendar, 
  Users, 
  Send, 
  Save, 
  Upload, 
  X, 
  CheckCircle,
  AlertTriangle,
  Info,
  Clock,
  FileText,
  Image,
  FileIcon
} from "lucide-react"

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
  onUpdateCreated?: (update: any) => void
  initialData?: any
}

interface AttachedFile {
  id: string
  name: string
  size: number
  type: string
  url?: string
  uploadProgress?: number
}

export function QuarterlyUpdateCreator({ 
  projectId, 
  projectName, 
  investors, 
  onUpdateCreated,
  initialData 
}: QuarterlyUpdateCreatorProps) {
  const [formData, setFormData] = useState({
    quarter: initialData?.quarter || `Q${Math.ceil((new Date().getMonth() + 1) / 3)}`,
    year: initialData?.year?.toString() || new Date().getFullYear().toString(),
    title: initialData?.title || '',
    summary: initialData?.summary || '',
    content: initialData?.content || '',
    budgetAllocated: initialData?.budgetAllocated || '',
    budgetSpent: initialData?.budgetSpent || '',
    milestonesCompleted: initialData?.milestonesCompleted || '',
    milestonesTotal: initialData?.milestonesTotal || '',
    expectedCompletion: initialData?.expectedCompletion || ''
  })

  const [attachments, setAttachments] = useState<AttachedFile[]>(
    initialData?.attachments?.map((att: any) => ({
      id: att.id,
      name: att.name,
      size: att.size,
      type: att.type,
      url: att.url
    })) || []
  )
  const [isUploading, setIsUploading] = useState(false)
  const [isSending, setIsSending] = useState(false)
  const [sendConfirmation, setSendConfirmation] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const quarters = ['Q1', 'Q2', 'Q3', 'Q4']
  const currentYear = new Date().getFullYear()
  const years = [currentYear - 1, currentYear, currentYear + 1]

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleFileUpload = async (files: FileList) => {
    if (!files.length) return

    setIsUploading(true)
    
    for (const file of Array.from(files)) {
      // Validate file
      if (file.size > 50 * 1024 * 1024) { // 50MB limit
        alert(`File "${file.name}" is too large. Maximum size is 50MB.`)
        continue
      }

      const attachment: AttachedFile = {
        id: `file-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        name: file.name,
        size: file.size,
        type: file.type,
        uploadProgress: 0
      }

      setAttachments(prev => [...prev, attachment])

      // Simulate upload progress
      const uploadInterval = setInterval(() => {
        attachment.uploadProgress = Math.min((attachment.uploadProgress || 0) + 10, 90)
        setAttachments(prev => prev.map(a => a.id === attachment.id ? attachment : a))
      }, 200)

      // Simulate upload completion
      setTimeout(() => {
        clearInterval(uploadInterval)
        attachment.uploadProgress = 100
        attachment.url = URL.createObjectURL(file)
        setAttachments(prev => prev.map(a => a.id === attachment.id ? attachment : a))
      }, 2500)
    }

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

  const validateForm = () => {
    const errors = []
    if (!formData.title.trim()) errors.push('Title is required')
    if (!formData.summary.trim()) errors.push('Summary is required')
    if (!formData.content.trim()) errors.push('Content is required')
    return errors
  }

  const calculateBudgetUtilization = () => {
    const allocated = parseInt(formData.budgetAllocated) || 0
    const spent = parseInt(formData.budgetSpent) || 0
    return allocated > 0 ? Math.round((spent / allocated) * 100) : 0
  }

  const calculateCompletionPercentage = () => {
    const total = parseInt(formData.milestonesTotal) || 0
    const completed = parseInt(formData.milestonesCompleted) || 0
    return total > 0 ? Math.round((completed / total) * 100) : 0
  }

  const handleSendUpdate = async () => {
    const validationErrors = validateForm()
    if (validationErrors.length > 0) {
      alert(`Please fix the following errors:\n${validationErrors.join('\n')}`)
      return
    }

    setIsSending(true)
    try {
      const update = {
        id: `update-${Date.now()}`,
        projectId,
        ...formData,
        attachments,
        createdAt: new Date().toISOString(),
        sentAt: new Date().toISOString(),
        recipientCount: investors.length,
        status: 'sent'
      }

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
                value={formData.quarter} 
                onValueChange={(value) => handleInputChange('quarter', value)}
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
                value={formData.year} 
                onValueChange={(value) => handleInputChange('year', value)}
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
                Draft
              </Badge>
            </div>
          </div>

          <div>
            <Label>Update Title</Label>
            <Input
              placeholder="e.g., Q3 2025 Progress Update - Construction Milestone Reached"
              value={formData.title}
              onChange={(e) => handleInputChange('title', e.target.value)}
            />
          </div>

          <div>
            <Label>Executive Summary</Label>
            <Textarea
              placeholder="Brief overview of key highlights and progress for this quarter..."
              rows={3}
              value={formData.summary}
              onChange={(e) => handleInputChange('summary', e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Financial Metrics */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Financial & Progress Metrics</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-medium">Budget Information</h4>
              <div className="space-y-3">
                <div>
                  <Label>Budget Allocated</Label>
                  <Input
                    type="number"
                    placeholder="0"
                    value={formData.budgetAllocated}
                    onChange={(e) => handleInputChange('budgetAllocated', e.target.value)}
                  />
                </div>
                <div>
                  <Label>Budget Spent</Label>
                  <Input
                    type="number"
                    placeholder="0"
                    value={formData.budgetSpent}
                    onChange={(e) => handleInputChange('budgetSpent', e.target.value)}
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
                    value={formData.milestonesCompleted}
                    onChange={(e) => handleInputChange('milestonesCompleted', e.target.value)}
                  />
                </div>
                <div>
                  <Label>Total</Label>
                  <Input
                    type="number"
                    placeholder="0"
                    value={formData.milestonesTotal}
                    onChange={(e) => handleInputChange('milestonesTotal', e.target.value)}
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
                  value={formData.expectedCompletion}
                  onChange={(e) => handleInputChange('expectedCompletion', e.target.value)}
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Content */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Detailed Update Content</CardTitle>
        </CardHeader>
        <CardContent>
          <Label>Update Content</Label>
          <Textarea
            placeholder="Write your detailed quarterly update here. Include project progress, milestones achieved, upcoming activities, financial updates, and any other relevant information for investors..."
            rows={10}
            value={formData.content}
            onChange={(e) => handleInputChange('content', e.target.value)}
          />
        </CardContent>
      </Card>

      {/* File Attachments */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Attachments</CardTitle>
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
              className="flex-1"
            >
              <Save className="w-4 h-4 mr-2" />
              Save as Draft
            </Button>
            
            <Button
              onClick={() => setSendConfirmation(true)}
              className="flex-1 bg-green-600 hover:bg-green-700"
              disabled={validateForm().length > 0}
            >
              <Send className="w-4 h-4 mr-2" />
              Send to Investors ({investors.length})
            </Button>
          </div>

          {validateForm().length > 0 && (
            <Alert className="mt-4">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                Please complete all required fields: {validateForm().join(', ')}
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
              This will send your {formData.quarter} {formData.year} update to all {investors.length} investors.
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