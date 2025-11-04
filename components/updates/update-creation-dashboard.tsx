"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Checkbox } from "@/components/ui/checkbox"
import { 
  Upload, 
  FileText, 
  Image, 
  Video, 
  Calendar,
  Target,
  DollarSign,
  Percent,
  Save,
  Send,
  Eye,
  AlertTriangle,
  CheckCircle,
  X
} from "lucide-react"

export function UpdateCreationDashboard() {
  const [updateType, setUpdateType] = useState<string>("")
  const [updateForm, setUpdateForm] = useState({
    title: "",
    body: "",
    period_start: "",
    period_end: "",
    milestone: "",
    kpis: {} as Record<string, number>
  })
  const [attachments, setAttachments] = useState<File[]>([])
  const [requiresApproval, setRequiresApproval] = useState(true)

  const updateTypes = [
    { value: "construction", label: "Construction Update", icon: "🏗️" },
    { value: "operations", label: "Operations Update", icon: "🏢" },
    { value: "financial", label: "Financial Update", icon: "💰" },
    { value: "general", label: "General Update", icon: "📢" }
  ]

  const kpiTemplates = {
    construction: [
      { key: "completion_percentage", label: "Completion %", type: "percentage" },
      { key: "budget_spent_percentage", label: "Budget Spent %", type: "percentage" },
      { key: "timeline_variance_days", label: "Timeline Variance (days)", type: "number" },
      { key: "safety_incidents", label: "Safety Incidents", type: "number" }
    ],
    operations: [
      { key: "occupancy_percentage", label: "Occupancy %", type: "percentage" },
      { key: "average_rent_psm", label: "Average Rent ($/sqm)", type: "currency" },
      { key: "lease_renewals", label: "Lease Renewals", type: "number" },
      { key: "new_leases_signed", label: "New Leases Signed", type: "number" }
    ],
    financial: [
      { key: "net_rental_income", label: "Net Rental Income", type: "currency" },
      { key: "collection_rate", label: "Collection Rate %", type: "percentage" },
      { key: "dscr", label: "DSCR", type: "ratio" },
      { key: "average_lvr", label: "Average LVR %", type: "percentage" }
    ]
  }

  const handleKPIChange = (key: string, value: string) => {
    setUpdateForm(prev => ({
      ...prev,
      kpis: {
        ...prev.kpis,
        [key]: parseFloat(value) || 0
      }
    }))
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      setAttachments(prev => [...prev, ...Array.from(event.target.files!)])
    }
  }

  const removeAttachment = (index: number) => {
    setAttachments(prev => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = (action: 'draft' | 'review' | 'publish') => {
    console.log("Submitting update:", { updateForm, attachments, action })
    // API call would go here
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Create Project Update</h1>
          <p className="text-muted-foreground">
            Share progress updates with investors and stakeholders
          </p>
        </div>
      </div>

      <Tabs defaultValue="basic" className="space-y-6">
        <TabsList>
          <TabsTrigger value="basic">Basic Information</TabsTrigger>
          <TabsTrigger value="kpis">KPIs & Metrics</TabsTrigger>
          <TabsTrigger value="media">Media & Attachments</TabsTrigger>
          <TabsTrigger value="review">Review & Publish</TabsTrigger>
        </TabsList>

        {/* Basic Information */}
        <TabsContent value="basic">
          <Card>
            <CardHeader>
              <CardTitle>Update Details</CardTitle>
              <CardDescription>
                Provide the basic information for your project update
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="update-type">Update Type</Label>
                <Select value={updateType} onValueChange={setUpdateType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select update type" />
                  </SelectTrigger>
                  <SelectContent>
                    {updateTypes.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        <span className="flex items-center gap-2">
                          <span>{type.icon}</span>
                          {type.label}
                        </span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="title">Update Title</Label>
                <Input
                  id="title"
                  placeholder="e.g., Foundation Work Completed - Ahead of Schedule"
                  value={updateForm.title}
                  onChange={(e) => setUpdateForm(prev => ({ ...prev, title: e.target.value }))}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="period-start">Period Start</Label>
                  <Input
                    id="period-start"
                    type="date"
                    value={updateForm.period_start}
                    onChange={(e) => setUpdateForm(prev => ({ ...prev, period_start: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="period-end">Period End</Label>
                  <Input
                    id="period-end"
                    type="date"
                    value={updateForm.period_end}
                    onChange={(e) => setUpdateForm(prev => ({ ...prev, period_end: e.target.value }))}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="milestone">Milestone (Optional)</Label>
                <Input
                  id="milestone"
                  placeholder="e.g., Foundation Complete, Handover, First Tenant"
                  value={updateForm.milestone}
                  onChange={(e) => setUpdateForm(prev => ({ ...prev, milestone: e.target.value }))}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="body">Update Content</Label>
                <Textarea
                  id="body"
                  placeholder="Provide detailed information about the progress, achievements, challenges, and next steps..."
                  className="min-h-[200px]"
                  value={updateForm.body}
                  onChange={(e) => setUpdateForm(prev => ({ ...prev, body: e.target.value }))}
                />
                <div className="text-sm text-muted-foreground">
                  {updateForm.body.length}/2000 characters
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* KPIs & Metrics */}
        <TabsContent value="kpis">
          <Card>
            <CardHeader>
              <CardTitle>Key Performance Indicators</CardTitle>
              <CardDescription>
                Add relevant metrics for this update type
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {updateType && kpiTemplates[updateType as keyof typeof kpiTemplates] && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {kpiTemplates[updateType as keyof typeof kpiTemplates].map((kpi) => (
                    <div key={kpi.key} className="space-y-2">
                      <Label htmlFor={kpi.key}>
                        {kpi.label}
                        {kpi.type === 'currency' && <DollarSign className="inline h-4 w-4 ml-1" />}
                        {kpi.type === 'percentage' && <Percent className="inline h-4 w-4 ml-1" />}
                      </Label>
                      <Input
                        id={kpi.key}
                        type="number"
                        step={kpi.type === 'ratio' ? "0.01" : kpi.type === 'percentage' ? "0.1" : "1"}
                        placeholder={
                          kpi.type === 'currency' ? "0" :
                          kpi.type === 'percentage' ? "0.0" :
                          kpi.type === 'ratio' ? "0.00" : "0"
                        }
                        value={updateForm.kpis[kpi.key] || ""}
                        onChange={(e) => handleKPIChange(kpi.key, e.target.value)}
                      />
                    </div>
                  ))}
                </div>
              )}

              {!updateType && (
                <div className="text-center text-muted-foreground py-8">
                  <Target className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>Select an update type to see relevant KPI options</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Media & Attachments */}
        <TabsContent value="media">
          <Card>
            <CardHeader>
              <CardTitle>Media & Attachments</CardTitle>
              <CardDescription>
                Upload photos, videos, and documents to support your update
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                <input
                  type="file"
                  multiple
                  accept="image/*,video/*,.pdf,.doc,.docx,.xls,.xlsx"
                  onChange={handleFileUpload}
                  className="hidden"
                  id="file-upload"
                />
                <label
                  htmlFor="file-upload"
                  className="cursor-pointer flex flex-col items-center gap-2"
                >
                  <Upload className="h-12 w-12 text-gray-400" />
                  <p className="text-lg font-medium">Drop files here or click to browse</p>
                  <p className="text-sm text-muted-foreground">
                    Supports images, videos, and documents (max 10MB each)
                  </p>
                </label>
              </div>

              {attachments.length > 0 && (
                <div className="space-y-3">
                  <h4 className="font-medium">Uploaded Files</h4>
                  <div className="space-y-2">
                    {attachments.map((file, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                        <div className="flex items-center gap-3">
                          {file.type.startsWith('image/') && <Image className="h-5 w-5 text-blue-500" />}
                          {file.type.startsWith('video/') && <Video className="h-5 w-5 text-green-500" />}
                          {file.type.includes('pdf') && <FileText className="h-5 w-5 text-red-500" />}
                          <div>
                            <div className="font-medium">{file.name}</div>
                            <div className="text-sm text-muted-foreground">
                              {(file.size / 1024 / 1024).toFixed(2)} MB
                            </div>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeAttachment(index)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Review & Publish */}
        <TabsContent value="review">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Update Preview</CardTitle>
                <CardDescription>
                  Review your update before publishing
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-semibold">{updateForm.title || "Untitled Update"}</h3>
                    <div className="flex gap-2 mt-2">
                      {updateType && (
                        <Badge variant="outline" className="capitalize">
                          {updateType}
                        </Badge>
                      )}
                      {updateForm.milestone && (
                        <Badge className="bg-green-100 text-green-800">
                          {updateForm.milestone}
                        </Badge>
                      )}
                    </div>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {updateForm.period_start && updateForm.period_end && (
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        {updateForm.period_start} to {updateForm.period_end}
                      </div>
                    )}
                  </div>
                </div>

                {updateForm.body && (
                  <div className="prose max-w-none">
                    <p className="whitespace-pre-wrap">{updateForm.body}</p>
                  </div>
                )}

                {Object.keys(updateForm.kpis).length > 0 && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-gray-50 p-4 rounded-lg">
                    {Object.entries(updateForm.kpis).map(([key, value]) => (
                      <div key={key} className="text-center">
                        <div className="font-semibold">
                          {value < 1 ? (value * 100).toFixed(1) + '%' : value.toLocaleString()}
                        </div>
                        <div className="text-xs text-muted-foreground capitalize">
                          {key.replace(/_/g, ' ')}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {attachments.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="font-medium">Attachments</h4>
                    <div className="flex gap-2 flex-wrap">
                      {attachments.map((file, index) => (
                        <Badge key={index} variant="secondary">
                          {file.type.startsWith('image/') && '📷'}
                          {file.type.startsWith('video/') && '🎥'}
                          {file.type.includes('pdf') && '📄'}
                          {file.name}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Publishing Options */}
            <Card>
              <CardHeader>
                <CardTitle>Publishing Options</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="approval" 
                    checked={requiresApproval}
                    onCheckedChange={(checked) => setRequiresApproval(checked as boolean)}
                  />
                  <Label htmlFor="approval" className="text-sm">
                    Require admin approval before publishing
                  </Label>
                </div>

                <div className="flex gap-3">
                  <Button variant="outline" onClick={() => handleSubmit('draft')}>
                    <Save className="h-4 w-4 mr-2" />
                    Save Draft
                  </Button>
                  <Button variant="outline" onClick={() => handleSubmit('review')}>
                    <Eye className="h-4 w-4 mr-2" />
                    Submit for Review
                  </Button>
                  <Button onClick={() => handleSubmit('publish')}>
                    <Send className="h-4 w-4 mr-2" />
                    Publish Now
                  </Button>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-blue-500 mt-0.5" />
                    <div className="text-sm">
                      <p className="font-medium">Publishing will:</p>
                      <ul className="mt-1 space-y-1 text-muted-foreground">
                        <li>• Notify all project investors via email and push notification</li>
                        <li>• Add the update to the project timeline</li>
                        <li>• Create an audit log entry</li>
                        <li>• Allow investor comments and questions</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}