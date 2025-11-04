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
import { Progress } from "@/components/ui/progress"
import { Checkbox } from "@/components/ui/checkbox"
import { phase5SampleData } from "@/lib/phase5-sample-data"
import { 
  Upload, 
  FileText, 
  Image, 
  Camera,
  MapPin,
  Calendar,
  DollarSign,
  Percent,
  Save,
  Send,
  Eye,
  CheckCircle,
  AlertTriangle,
  Clock,
  Target,
  Building,
  X
} from "lucide-react"

export function MilestoneRequestCreation() {
  const [selectedMilestone, setSelectedMilestone] = useState<string>("")
  const [requestForm, setRequestForm] = useState({
    completion_percentage: 100,
    notes: "",
    contractor_confirmation: false,
    quality_assurance: false
  })
  const [evidence, setEvidence] = useState<File[]>([])
  const [geoVerification, setGeoVerification] = useState({
    enabled: true,
    latitude: -37.8136,
    longitude: 144.9631,
    verified: false
  })

  const { milestones } = phase5SampleData
  const availableMilestones = milestones.filter(m => 
    ['draft', 'requested'].includes(m.status) ||
    (m.status === 'under_review' && m.id === 'milestone-melb-2')
  )

  const selectedMilestoneData = milestones.find(m => m.id === selectedMilestone)

  const evidenceTypes = [
    { 
      type: "photo", 
      label: "Progress Photos", 
      icon: Camera, 
      required: true,
      description: "Recent photos showing construction progress with GPS metadata"
    },
    { 
      type: "certificate", 
      label: "Engineer Certificate", 
      icon: FileText, 
      required: true,
      description: "Professional engineer certification of completed work"
    },
    { 
      type: "invoice", 
      label: "Contractor Invoices", 
      icon: FileText, 
      required: true,
      description: "Invoices and payment records for completed work"
    },
    { 
      type: "document", 
      label: "Permits & Approvals", 
      icon: FileText, 
      required: false,
      description: "Building permits and regulatory approvals"
    }
  ]

  const calculateEligibleAmount = () => {
    if (!selectedMilestoneData) return 0
    const projectFunding = selectedMilestoneData.projectId === 'melbourne-cbd-dev' ? 15750000 : 25000000
    const milestoneAmount = (projectFunding * selectedMilestoneData.weight_percent) / 100
    const retainageDeduction = (milestoneAmount * selectedMilestoneData.retainage_percent) / 100
    const completionAdjustment = (milestoneAmount * requestForm.completion_percentage) / 100
    return completionAdjustment - retainageDeduction
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      setEvidence(prev => [...prev, ...Array.from(event.target.files!)])
    }
  }

  const removeEvidence = (index: number) => {
    setEvidence(prev => prev.filter((_, i) => i !== index))
  }

  const verifyLocation = () => {
    // Simulate GPS verification
    setTimeout(() => {
      setGeoVerification(prev => ({ ...prev, verified: true }))
    }, 1000)
  }

  const handleSubmit = (action: 'draft' | 'submit') => {
    console.log("Submitting milestone request:", { 
      selectedMilestone, 
      requestForm, 
      evidence, 
      geoVerification,
      action 
    })
    // API call would go here
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "paid": return "bg-green-100 text-green-800"
      case "approved": return "bg-blue-100 text-blue-800"
      case "requested": return "bg-yellow-100 text-yellow-800"
      case "under_review": return "bg-orange-100 text-orange-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Submit Milestone Request</h1>
          <p className="text-muted-foreground">
            Request funding release for completed milestones
          </p>
        </div>
      </div>

      <Tabs defaultValue="milestone" className="space-y-6">
        <TabsList>
          <TabsTrigger value="milestone">Select Milestone</TabsTrigger>
          <TabsTrigger value="evidence">Upload Evidence</TabsTrigger>
          <TabsTrigger value="verification">Verification</TabsTrigger>
          <TabsTrigger value="review">Review & Submit</TabsTrigger>
        </TabsList>

        {/* Milestone Selection */}
        <TabsContent value="milestone">
          <Card>
            <CardHeader>
              <CardTitle>Select Milestone</CardTitle>
              <CardDescription>
                Choose the milestone you want to request completion for
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4">
                {availableMilestones.map((milestone) => {
                  const projectFunding = milestone.projectId === 'melbourne-cbd-dev' ? 15750000 : 25000000
                  const milestoneValue = (projectFunding * milestone.weight_percent) / 100
                  
                  return (
                    <div
                      key={milestone.id}
                      className={`p-4 border rounded-lg cursor-pointer transition-all ${
                        selectedMilestone === milestone.id 
                          ? 'border-blue-500 bg-blue-50' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => setSelectedMilestone(milestone.id)}
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex-1">
                          <h3 className="font-semibold">{milestone.title}</h3>
                          <p className="text-sm text-muted-foreground mt-1">
                            {milestone.description}
                          </p>
                        </div>
                        <Badge className={getStatusColor(milestone.status)}>
                          {milestone.status.replace('_', ' ').toUpperCase()}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <div className="font-medium">{formatCurrency(milestoneValue)}</div>
                          <div className="text-muted-foreground">Milestone Value</div>
                        </div>
                        <div>
                          <div className="font-medium">{milestone.weight_percent}%</div>
                          <div className="text-muted-foreground">Project Weight</div>
                        </div>
                        <div>
                          <div className="font-medium">{milestone.retainage_percent}%</div>
                          <div className="text-muted-foreground">Retainage</div>
                        </div>
                        <div>
                          <div className="font-medium">
                            {new Date(milestone.scheduled_date).toLocaleDateString()}
                          </div>
                          <div className="text-muted-foreground">Due Date</div>
                        </div>
                      </div>

                      {milestone.dependencies.length > 0 && (
                        <div className="mt-3 pt-3 border-t">
                          <div className="text-sm text-muted-foreground">
                            Dependencies: {milestone.dependencies.length} completed milestones
                          </div>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>

              {selectedMilestoneData && (
                <Card className="bg-blue-50 border-blue-200">
                  <CardHeader>
                    <CardTitle className="text-lg">Selected Milestone Details</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="completion">Completion Percentage</Label>
                        <div className="flex items-center gap-4">
                          <Input
                            id="completion"
                            type="number"
                            min="0"
                            max="100"
                            value={requestForm.completion_percentage}
                            onChange={(e) => setRequestForm(prev => ({ 
                              ...prev, 
                              completion_percentage: parseInt(e.target.value) || 0 
                            }))}
                            className="w-24"
                          />
                          <span className="text-sm text-muted-foreground">%</span>
                          <Progress 
                            value={requestForm.completion_percentage} 
                            className="flex-1" 
                          />
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <Label>Eligible Amount</Label>
                        <div className="text-2xl font-bold text-green-600">
                          {formatCurrency(calculateEligibleAmount())}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          After {selectedMilestoneData.retainage_percent}% retainage
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Evidence Upload */}
        <TabsContent value="evidence">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Required Evidence</CardTitle>
                <CardDescription>
                  Upload all required documentation for milestone completion
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {evidenceTypes.map((type) => (
                  <div key={type.type} className="space-y-3">
                    <div className="flex items-center gap-3">
                      <type.icon className="h-5 w-5 text-blue-500" />
                      <div className="flex-1">
                        <div className="font-medium">{type.label}</div>
                        <div className="text-sm text-muted-foreground">{type.description}</div>
                      </div>
                      {type.required && (
                        <Badge variant="destructive">Required</Badge>
                      )}
                    </div>
                    
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                      <input
                        type="file"
                        multiple
                        accept={type.type === 'photo' ? 'image/*' : type.type === 'certificate' || type.type === 'document' ? '.pdf,.doc,.docx' : '*'}
                        onChange={handleFileUpload}
                        className="hidden"
                        id={`upload-${type.type}`}
                      />
                      <label
                        htmlFor={`upload-${type.type}`}
                        className="cursor-pointer flex flex-col items-center gap-2"
                      >
                        <Upload className="h-8 w-8 text-gray-400" />
                        <p className="text-sm">Drop files here or click to browse</p>
                        <p className="text-xs text-muted-foreground">
                          {type.type === 'photo' ? 'JPEG, PNG with GPS metadata' : 'PDF, DOC, DOCX files'}
                        </p>
                      </label>
                    </div>
                  </div>
                ))}

                {evidence.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="font-medium">Uploaded Evidence</h4>
                    <div className="space-y-2">
                      {evidence.map((file, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                          <div className="flex items-center gap-3">
                            {file.type.startsWith('image/') && <Image className="h-5 w-5 text-blue-500" />}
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
                            onClick={() => removeEvidence(index)}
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

            <Card>
              <CardHeader>
                <CardTitle>Progress Notes</CardTitle>
                <CardDescription>
                  Provide additional context about the milestone completion
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Textarea
                  placeholder="Describe the work completed, any challenges encountered, and progress highlights..."
                  className="min-h-[120px]"
                  value={requestForm.notes}
                  onChange={(e) => setRequestForm(prev => ({ ...prev, notes: e.target.value }))}
                />
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Verification */}
        <TabsContent value="verification">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Location Verification</CardTitle>
                <CardDescription>
                  Verify that evidence was captured at the project location
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="geo-verification" 
                    checked={geoVerification.enabled}
                    onCheckedChange={(checked) => setGeoVerification(prev => ({ ...prev, enabled: checked as boolean }))}
                  />
                  <Label htmlFor="geo-verification">
                    Enable GPS verification for uploaded photos
                  </Label>
                </div>

                {geoVerification.enabled && (
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="flex items-center gap-3 mb-3">
                      <MapPin className="h-5 w-5 text-blue-500" />
                      <div>
                        <div className="font-medium">Project Location</div>
                        <div className="text-sm text-muted-foreground">
                          {geoVerification.latitude}, {geoVerification.longitude}
                        </div>
                      </div>
                      {geoVerification.verified ? (
                        <CheckCircle className="h-5 w-5 text-green-500" />
                      ) : (
                        <Button onClick={verifyLocation} size="sm">
                          Verify Location
                        </Button>
                      )}
                    </div>
                    
                    {geoVerification.verified && (
                      <div className="text-sm text-green-600">
                        ✓ GPS coordinates verified within project boundary
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Compliance Checklist</CardTitle>
                <CardDescription>
                  Confirm compliance with milestone requirements
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="contractor-confirm" 
                      checked={requestForm.contractor_confirmation}
                      onCheckedChange={(checked) => setRequestForm(prev => ({ 
                        ...prev, 
                        contractor_confirmation: checked as boolean 
                      }))}
                    />
                    <Label htmlFor="contractor-confirm">
                      Work completed meets contract specifications and quality standards
                    </Label>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="quality-assurance" 
                      checked={requestForm.quality_assurance}
                      onCheckedChange={(checked) => setRequestForm(prev => ({ 
                        ...prev, 
                        quality_assurance: checked as boolean 
                      }))}
                    />
                    <Label htmlFor="quality-assurance">
                      Quality assurance inspections completed and documented
                    </Label>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Validation Results</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 bg-green-50 rounded">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span className="text-sm">All required evidence uploaded</span>
                  </div>
                  
                  <div className="flex items-center gap-3 p-3 bg-green-50 rounded">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span className="text-sm">Photo EXIF data verified</span>
                  </div>
                  
                  <div className="flex items-center gap-3 p-3 bg-green-50 rounded">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span className="text-sm">GPS coordinates within project boundary</span>
                  </div>
                  
                  <div className="flex items-center gap-3 p-3 bg-amber-50 rounded">
                    <Clock className="h-5 w-5 text-amber-500" />
                    <span className="text-sm">Contractor certification pending verification</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Review & Submit */}
        <TabsContent value="review">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Request Summary</CardTitle>
                <CardDescription>
                  Review your milestone completion request before submission
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {selectedMilestoneData && (
                  <>
                    <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
                      <div>
                        <div className="text-sm text-muted-foreground">Milestone</div>
                        <div className="font-medium">{selectedMilestoneData.title}</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Project</div>
                        <div className="font-medium">
                          {selectedMilestoneData.projectId === 'melbourne-cbd-dev' ? 'Melbourne CBD Development' : 'Sydney Debt Fund'}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Completion</div>
                        <div className="font-medium">{requestForm.completion_percentage}%</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Requested Amount</div>
                        <div className="font-medium text-green-600">{formatCurrency(calculateEligibleAmount())}</div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h4 className="font-medium">Evidence Submitted</h4>
                      <div className="flex gap-2 flex-wrap">
                        {evidence.map((file, index) => (
                          <Badge key={index} variant="secondary">
                            {file.type.startsWith('image/') && '📷'}
                            {file.type.includes('pdf') && '📄'}
                            {file.name}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {requestForm.notes && (
                      <div className="space-y-2">
                        <h4 className="font-medium">Progress Notes</h4>
                        <p className="text-sm text-muted-foreground bg-gray-50 p-3 rounded">
                          {requestForm.notes}
                        </p>
                      </div>
                    )}
                  </>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Submission Checklist</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span className="text-sm">Milestone selected and completion percentage set</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span className="text-sm">All required evidence uploaded and verified</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span className="text-sm">GPS verification completed</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span className="text-sm">Compliance checklist completed</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Next Steps</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-blue-500 mt-0.5" />
                    <div className="text-sm">
                      <p className="font-medium">After submission:</p>
                      <ul className="mt-1 space-y-1 text-muted-foreground">
                        <li>• Request will be reviewed within 48 hours</li>
                        <li>• Admin will verify evidence and compliance</li>
                        <li>• Approval notification will be sent via email</li>
                        <li>• Funds will be disbursed within 24 hours of approval</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <Button variant="outline" onClick={() => handleSubmit('draft')}>
                    <Save className="h-4 w-4 mr-2" />
                    Save Draft
                  </Button>
                  <Button onClick={() => handleSubmit('submit')}>
                    <Send className="h-4 w-4 mr-2" />
                    Submit Request
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}