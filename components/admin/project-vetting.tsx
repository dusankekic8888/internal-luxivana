"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Progress } from "@/components/ui/progress"
import { 
  CheckCircle, 
  XCircle, 
  Clock, 
  AlertTriangle, 
  FileText, 
  Building,
  Shield,
  Scale,
  CreditCard,
  FileCheck
} from "lucide-react"
import { ProjectVetting, ComplianceCheck, RiskAssessment } from "@/lib/admin-types"

interface ProjectVettingProps {
  vettings: ProjectVetting[]
  onApprove: (vettingId: string, notes?: string) => void
  onReject: (vettingId: string, reason: string, requiredChanges?: string[]) => void
  onRequestChanges: (vettingId: string, changes: string[]) => void
}

export function ProjectVettingComponent({ vettings, onApprove, onReject, onRequestChanges }: ProjectVettingProps) {
  const [selectedVetting, setSelectedVetting] = useState<ProjectVetting | null>(null)
  const [reviewNotes, setReviewNotes] = useState("")
  const [rejectionReason, setRejectionReason] = useState("")
  const [requiredChanges, setRequiredChanges] = useState<string[]>([])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved": return "bg-green-100 text-green-800"
      case "rejected": return "bg-red-100 text-red-800"
      case "under_review": return "bg-blue-100 text-blue-800"
      case "changes_requested": return "bg-orange-100 text-orange-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getComplianceIcon = (type: string) => {
    switch (type) {
      case "financial_regulation": return <Scale className="h-4 w-4" />
      case "kyc_aml": return <Shield className="h-4 w-4" />
      case "documentation": return <FileText className="h-4 w-4" />
      case "legal_structure": return <Building className="h-4 w-4" />
      case "insurance": return <CreditCard className="h-4 w-4" />
      case "permits": return <FileCheck className="h-4 w-4" />
      default: return <CheckCircle className="h-4 w-4" />
    }
  }

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "low": return "text-green-600"
      case "medium": return "text-yellow-600"
      case "high": return "text-orange-600"
      case "critical": return "text-red-600"
      default: return "text-gray-600"
    }
  }

  const pendingVettings = vettings.filter(v => v.status === "submitted" || v.status === "under_review")
  const completedVettings = vettings.filter(v => v.status === "approved" || v.status === "rejected")

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Project Vetting & Compliance</h3>
          <p className="text-sm text-muted-foreground">
            Review and approve project submissions for platform listing
          </p>
        </div>
        <div className="flex gap-2">
          <Badge variant="secondary" className="bg-blue-100 text-blue-800">
            {pendingVettings.length} Pending Reviews
          </Badge>
        </div>
      </div>

      <Tabs defaultValue="pending" className="space-y-4">
        <TabsList>
          <TabsTrigger value="pending">Pending ({pendingVettings.length})</TabsTrigger>
          <TabsTrigger value="completed">Completed ({completedVettings.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="space-y-4">
          {pendingVettings.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center text-muted-foreground">
                No projects pending vetting review
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {pendingVettings.map((vetting) => (
                <Card key={vetting.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-lg">{vetting.projectName}</CardTitle>
                        <CardDescription>
                          Developer: {vetting.developerName} • Submitted: {vetting.submittedAt.toLocaleDateString()}
                        </CardDescription>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={getStatusColor(vetting.status)}>
                          {vetting.status.replace("_", " ")}
                        </Badge>
                        <Badge variant="outline" className={getRiskColor(vetting.riskAssessment.overallRisk)}>
                          {vetting.riskAssessment.overallRisk.toUpperCase()} RISK
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">Vetting Score</span>
                        <span className="text-sm font-bold">{vetting.vettingScore}%</span>
                      </div>
                      <Progress value={vetting.vettingScore} className="w-full" />
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {vetting.complianceChecks.map((check) => (
                        <div key={check.id} className="flex items-center gap-2 p-2 bg-muted/50 rounded">
                          {getComplianceIcon(check.type)}
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-medium truncate">{check.name}</p>
                            <div className="flex items-center gap-1">
                              {check.status === "passed" && <CheckCircle className="h-3 w-3 text-green-600" />}
                              {check.status === "failed" && <XCircle className="h-3 w-3 text-red-600" />}
                              {check.status === "pending" && <Clock className="h-3 w-3 text-yellow-600" />}
                              <span className="text-xs capitalize">{check.status}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm" onClick={() => setSelectedVetting(vetting)}>
                            Review Details
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle>{vetting.projectName} - Detailed Review</DialogTitle>
                            <DialogDescription>
                              Complete compliance and risk assessment review
                            </DialogDescription>
                          </DialogHeader>
                          
                          <Tabs defaultValue="compliance" className="w-full">
                            <TabsList className="grid w-full grid-cols-3">
                              <TabsTrigger value="compliance">Compliance Checks</TabsTrigger>
                              <TabsTrigger value="risk">Risk Assessment</TabsTrigger>
                              <TabsTrigger value="documents">Documents</TabsTrigger>
                            </TabsList>
                            
                            <TabsContent value="compliance" className="space-y-4">
                              <div className="grid gap-4">
                                {vetting.complianceChecks.map((check) => (
                                  <Card key={check.id}>
                                    <CardHeader>
                                      <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                          {getComplianceIcon(check.type)}
                                          <CardTitle className="text-base">{check.name}</CardTitle>
                                        </div>
                                        <Badge variant={check.status === "passed" ? "default" : check.status === "failed" ? "destructive" : "secondary"}>
                                          {check.status}
                                        </Badge>
                                      </div>
                                    </CardHeader>
                                    <CardContent>
                                      <p className="text-sm text-muted-foreground mb-2">{check.details}</p>
                                      {check.notes && (
                                        <div className="bg-muted/50 p-2 rounded text-xs">
                                          <strong>Notes:</strong> {check.notes}
                                        </div>
                                      )}
                                    </CardContent>
                                  </Card>
                                ))}
                              </div>
                            </TabsContent>
                            
                            <TabsContent value="risk" className="space-y-4">
                              <Card>
                                <CardHeader>
                                  <CardTitle>Risk Assessment Summary</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                  <div className="grid grid-cols-2 gap-4">
                                    <div>
                                      <div className="text-sm font-medium">Financial Risk</div>
                                      <div className="flex items-center gap-2">
                                        <Progress value={vetting.riskAssessment.financialRisk * 10} className="flex-1" />
                                        <span className="text-sm">{vetting.riskAssessment.financialRisk}/10</span>
                                      </div>
                                    </div>
                                    <div>
                                      <div className="text-sm font-medium">Legal Risk</div>
                                      <div className="flex items-center gap-2">
                                        <Progress value={vetting.riskAssessment.legalRisk * 10} className="flex-1" />
                                        <span className="text-sm">{vetting.riskAssessment.legalRisk}/10</span>
                                      </div>
                                    </div>
                                    <div>
                                      <div className="text-sm font-medium">Operational Risk</div>
                                      <div className="flex items-center gap-2">
                                        <Progress value={vetting.riskAssessment.operationalRisk * 10} className="flex-1" />
                                        <span className="text-sm">{vetting.riskAssessment.operationalRisk}/10</span>
                                      </div>
                                    </div>
                                    <div>
                                      <div className="text-sm font-medium">Reputational Risk</div>
                                      <div className="flex items-center gap-2">
                                        <Progress value={vetting.riskAssessment.reputationalRisk * 10} className="flex-1" />
                                        <span className="text-sm">{vetting.riskAssessment.reputationalRisk}/10</span>
                                      </div>
                                    </div>
                                  </div>
                                  
                                  <div>
                                    <h4 className="text-sm font-medium mb-2">Risk Factors</h4>
                                    <div className="space-y-2">
                                      {vetting.riskAssessment.factors.map((factor, index) => (
                                        <div key={index} className="border rounded p-2">
                                          <div className="flex items-center justify-between mb-1">
                                            <span className="font-medium text-sm">{factor.category}</span>
                                            <Badge variant="outline" className={getRiskColor(factor.impact)}>
                                              {factor.impact} impact
                                            </Badge>
                                          </div>
                                          <p className="text-xs text-muted-foreground">{factor.description}</p>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                </CardContent>
                              </Card>
                            </TabsContent>
                            
                            <TabsContent value="documents">
                              <Card>
                                <CardContent className="py-4">
                                  <div className="text-center text-muted-foreground">
                                    Document review interface would be implemented here
                                  </div>
                                </CardContent>
                              </Card>
                            </TabsContent>
                          </Tabs>
                          
                          <DialogFooter className="gap-2">
                            <Button variant="outline" onClick={() => setSelectedVetting(null)}>
                              Close
                            </Button>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>

                      <Button 
                        variant="default" 
                        size="sm"
                        onClick={() => onApprove(vetting.id)}
                        disabled={vetting.vettingScore < 70}
                      >
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Approve
                      </Button>
                      
                      <Button variant="outline" size="sm">
                        <AlertTriangle className="h-4 w-4 mr-1" />
                        Request Changes
                      </Button>
                      
                      <Button variant="destructive" size="sm">
                        <XCircle className="h-4 w-4 mr-1" />
                        Reject
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="completed" className="space-y-4">
          {completedVettings.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center text-muted-foreground">
                No completed vetting reviews
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {completedVettings.map((vetting) => (
                <Card key={vetting.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-lg">{vetting.projectName}</CardTitle>
                        <CardDescription>
                          Developer: {vetting.developerName} • 
                          Reviewed: {vetting.reviewedAt?.toLocaleDateString()} by {vetting.reviewedBy}
                        </CardDescription>
                      </div>
                      <Badge className={getStatusColor(vetting.status)}>
                        {vetting.status.replace("_", " ")}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Vetting Score: {vetting.vettingScore}%</span>
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}