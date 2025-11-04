"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Upload, 
  FileText, 
  Download, 
  Eye, 
  Calendar,
  CheckCircle,
  AlertCircle,
  Clock,
  Send,
  Users,
  Building
} from "lucide-react"
import type { PropertyDocument, DocumentType } from "@/lib/property-types"

interface DocumentManagerProps {
  propertyId: string
  propertyName: string
}

export function DocumentManager({ propertyId, propertyName }: DocumentManagerProps) {
  const [activeTab, setActiveTab] = useState("upload")
  const [showUploadDialog, setShowUploadDialog] = useState(false)
  const [selectedDocumentType, setSelectedDocumentType] = useState<DocumentType>("financial_statement")

  // Mock data - replace with actual API calls
  const documents: PropertyDocument[] = [
    {
      id: "1",
      propertyId,
      documentType: "financial_statement",
      title: "January 2024 Financial Statement",
      description: "Monthly financial report including income, expenses, and cash flow analysis",
      fileUrl: "/documents/jan-2024-financial.pdf",
      fileName: "january-2024-financial-statement.pdf",
      fileSize: 2.4 * 1024 * 1024, // 2.4 MB in bytes
      uploadedBy: "property.manager@email.com",
      uploadedAt: new Date("2024-02-03"),
      reportPeriod: {
        startDate: new Date("2024-01-01"),
        endDate: new Date("2024-01-31")
      },
      isPublic: true,
      tags: ["monthly", "investors", "required"]
    },
    {
      id: "2",
      propertyId,
      documentType: "maintenance_report",
      title: "Q4 2023 Maintenance Summary",
      description: "Comprehensive maintenance activities and costs for Q4 2023",
      fileUrl: "/documents/q4-2023-maintenance.pdf",
      fileName: "q4-2023-maintenance-summary.pdf",
      fileSize: 1.8 * 1024 * 1024,
      uploadedBy: "property.manager@email.com", 
      uploadedAt: new Date("2024-01-15"),
      reportPeriod: {
        startDate: new Date("2023-10-01"),
        endDate: new Date("2023-12-31")
      },
      isPublic: false,
      tags: ["quarterly", "maintenance", "internal"]
    },
    {
      id: "3",
      propertyId,
      documentType: "compliance_report",
      title: "Fire Safety Inspection Certificate",
      description: "Annual fire safety inspection results and compliance certificate",
      fileUrl: "/documents/fire-safety-2024.pdf",
      fileName: "fire-safety-inspection-2024.pdf",
      fileSize: 856 * 1024, // 856 KB
      uploadedBy: "inspector@firesafety.com",
      uploadedAt: new Date("2024-01-20"),
      isPublic: true,
      tags: ["annual", "compliance", "required"]
    }
  ]

  const documentTypeOptions: { value: DocumentType; label: string; description: string }[] = [
    {
      value: "financial_statement",
      label: "Financial Statement", 
      description: "Monthly/quarterly financial reports"
    },
    {
      value: "rental_report",
      label: "Rental Report",
      description: "Rental income and occupancy reports"
    },
    {
      value: "expense_report", 
      label: "Expense Report",
      description: "Operating expenses and maintenance costs"
    },
    {
      value: "compliance_report",
      label: "Compliance Report", 
      description: "Safety inspections and regulatory compliance"
    },
    {
      value: "insurance_claim",
      label: "Insurance Claim",
      description: "Insurance claims and related documentation"
    },
    {
      value: "maintenance_report",
      label: "Maintenance Report",
      description: "Maintenance activities and repair records"
    }
  ]

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const getDocumentTypeColor = (type: DocumentType) => {
    switch (type) {
      case "financial_statement":
        return "bg-green-100 text-green-800"
      case "rental_report":
        return "bg-blue-100 text-blue-800"
      case "expense_report":
        return "bg-amber-100 text-amber-800"
      case "compliance_report":
        return "bg-purple-100 text-purple-800"
      case "insurance_claim":
        return "bg-red-100 text-red-800"
      case "maintenance_report":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const sendToInvestors = (documentId: string) => {
    // Implement sending document to investors
    console.log("Sending document to investors:", documentId)
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Document Management</h1>
          <p className="text-muted-foreground">{propertyName}</p>
        </div>
        <Dialog open={showUploadDialog} onOpenChange={setShowUploadDialog}>
          <DialogTrigger asChild>
            <Button>
              <Upload className="h-4 w-4 mr-2" />
              Upload Document
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Upload Property Document</DialogTitle>
              <DialogDescription>
                Upload financial statements, reports, and other property documents
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="doc-type">Document Type</Label>
                  <Select value={selectedDocumentType} onValueChange={(value) => setSelectedDocumentType(value as DocumentType)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select document type" />
                    </SelectTrigger>
                    <SelectContent>
                      {documentTypeOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          <div>
                            <div className="font-medium">{option.label}</div>
                            <div className="text-xs text-muted-foreground">{option.description}</div>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="doc-title">Document Title</Label>
                  <Input id="doc-title" placeholder="e.g., January 2024 Financial Statement" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="doc-description">Description</Label>
                <Textarea 
                  id="doc-description" 
                  placeholder="Brief description of the document contents..."
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="period-start">Report Period Start</Label>
                  <Input id="period-start" type="date" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="period-end">Report Period End</Label>
                  <Input id="period-end" type="date" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="file-upload">Upload File</Label>
                <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6">
                  <div className="text-center">
                    <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                    <div className="space-y-2">
                      <Button variant="outline" size="sm">
                        Choose File
                      </Button>
                      <p className="text-sm text-muted-foreground">
                        Upload PDF, Excel, Word, or image files (max 10MB)
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <input type="checkbox" id="visible-investors" className="rounded" />
                <Label htmlFor="visible-investors" className="text-sm">
                  Make this document visible to investors
                </Label>
              </div>

              <div className="space-y-2">
                <Label htmlFor="doc-tags">Tags (Optional)</Label>
                <Input id="doc-tags" placeholder="e.g., monthly, required, compliance" />
                <p className="text-xs text-muted-foreground">
                  Separate tags with commas to help organize documents
                </p>
              </div>

              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setShowUploadDialog(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setShowUploadDialog(false)}>
                  Upload Document
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="upload">Document Library</TabsTrigger>
          <TabsTrigger value="reports">Generate Reports</TabsTrigger>
          <TabsTrigger value="notifications">Investor Notifications</TabsTrigger>
        </TabsList>

        <TabsContent value="upload" className="space-y-4">
          {/* Document Stats */}
          <div className="grid gap-4 md:grid-cols-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Total Documents</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{documents.length}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Public Documents</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">
                  {documents.filter(doc => doc.isPublic).length}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">This Month</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">2</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Storage Used</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {formatFileSize(documents.reduce((total, doc) => total + doc.fileSize, 0))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Document List */}
          <Card>
            <CardHeader>
              <CardTitle>Property Documents</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {documents.map((document) => (
                  <div key={document.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <FileText className="h-6 w-6 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h5 className="font-medium">{document.title}</h5>
                        <p className="text-sm text-muted-foreground">{document.description}</p>
                        <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                          <span>Size: {formatFileSize(document.fileSize)}</span>
                          <span>Uploaded: {document.uploadedAt.toLocaleDateString()}</span>
                          {document.reportPeriod && (
                            <span>
                              Period: {document.reportPeriod.startDate.toLocaleDateString()} - {document.reportPeriod.endDate.toLocaleDateString()}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 mt-2">
                          <Badge className={getDocumentTypeColor(document.documentType)}>
                            {document.documentType.replace('_', ' ')}
                          </Badge>
                          {document.isPublic && (
                            <Badge variant="outline">
                              <Users className="h-3 w-3 mr-1" />
                              Visible to Investors
                            </Badge>
                          )}
                          {document.tags?.map((tag) => (
                            <Badge key={tag} variant="secondary" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button size="sm" variant="outline">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Download className="h-4 w-4" />
                      </Button>
                      {document.isPublic && (
                        <Button 
                          size="sm" 
                          onClick={() => sendToInvestors(document.id)}
                        >
                          <Send className="h-4 w-4 mr-2" />
                          Notify Investors
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Standard Reports</CardTitle>
                <CardTitle className="text-sm font-normal text-muted-foreground">
                  Generate commonly requested reports
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 border rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <h5 className="font-medium">Monthly Financial Statement</h5>
                      <p className="text-sm text-muted-foreground">Income, expenses, and cash flow analysis</p>
                    </div>
                    <Button size="sm">Generate</Button>
                  </div>
                </div>
                <div className="p-3 border rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <h5 className="font-medium">Quarterly Performance Report</h5>
                      <p className="text-sm text-muted-foreground">Property performance metrics and trends</p>
                    </div>
                    <Button size="sm">Generate</Button>
                  </div>
                </div>
                <div className="p-3 border rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <h5 className="font-medium">Annual Tax Summary</h5>
                      <p className="text-sm text-muted-foreground">Tax-deductible expenses and income summary</p>
                    </div>
                    <Button size="sm">Generate</Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Custom Reports</CardTitle>
                <CardTitle className="text-sm font-normal text-muted-foreground">
                  Create customized reports
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="report-period">Report Period</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select period" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="current-month">Current Month</SelectItem>
                      <SelectItem value="last-month">Last Month</SelectItem>
                      <SelectItem value="current-quarter">Current Quarter</SelectItem>
                      <SelectItem value="last-quarter">Last Quarter</SelectItem>
                      <SelectItem value="ytd">Year to Date</SelectItem>
                      <SelectItem value="custom">Custom Range</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Include Sections</Label>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <input type="checkbox" id="income" defaultChecked />
                      <Label htmlFor="income" className="text-sm">Rental Income</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input type="checkbox" id="expenses" defaultChecked />
                      <Label htmlFor="expenses" className="text-sm">Operating Expenses</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input type="checkbox" id="maintenance" defaultChecked />
                      <Label htmlFor="maintenance" className="text-sm">Maintenance Activities</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input type="checkbox" id="occupancy" />
                      <Label htmlFor="occupancy" className="text-sm">Occupancy Analysis</Label>
                    </div>
                  </div>
                </div>
                <Button className="w-full">
                  <FileText className="h-4 w-4 mr-2" />
                  Generate Custom Report
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Send to Investors</CardTitle>
                <CardTitle className="text-sm font-normal text-muted-foreground">
                  Notify investors about new documents
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="document-select">Select Document</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose document" />
                    </SelectTrigger>
                    <SelectContent>
                      {documents.filter(doc => doc.isPublic).map((doc) => (
                        <SelectItem key={doc.id} value={doc.id}>
                          {doc.title}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Custom Message (Optional)</Label>
                  <Textarea
                    id="message"
                    placeholder="Add a personal message for investors..."
                    rows={3}
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" id="email-notification" defaultChecked />
                  <Label htmlFor="email-notification" className="text-sm">
                    Send email notification
                  </Label>
                </div>
                <Button className="w-full">
                  <Send className="h-4 w-4 mr-2" />
                  Send to All Investors
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Notification History</CardTitle>
                <CardTitle className="text-sm font-normal text-muted-foreground">
                  Recent investor notifications
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 border rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <h5 className="font-medium">January Financial Statement</h5>
                        <p className="text-sm text-muted-foreground">Sent to 12 investors • 3 days ago</p>
                      </div>
                      <Badge className="bg-green-100 text-green-800">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Delivered
                      </Badge>
                    </div>
                  </div>
                  <div className="p-3 border rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <h5 className="font-medium">Fire Safety Certificate</h5>
                        <p className="text-sm text-muted-foreground">Sent to 12 investors • 1 week ago</p>
                      </div>
                      <Badge className="bg-green-100 text-green-800">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Delivered
                      </Badge>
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