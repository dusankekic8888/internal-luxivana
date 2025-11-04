"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Progress } from "@/components/ui/progress"
import { Textarea } from "@/components/ui/textarea"
import { 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  XCircle, 
  Clock,
  Eye,
  FileText,
  CreditCard,
  Building,
  User,
  DollarSign,
  Flag
} from "lucide-react"
import { EnhancedKYC, KYCDocumentExtended, ScreeningResult } from "@/lib/admin-types"

interface KYCAMLComplianceProps {
  kycRecords: EnhancedKYC[]
  onApproveKYC: (kycId: string, notes?: string) => void
  onRejectKYC: (kycId: string, reason: string) => void
  onRequestAdditionalDocs: (kycId: string, requiredDocs: string[]) => void
  onFlagAML: (kycId: string, reason: string) => void
}

export function KYCAMLCompliance({ 
  kycRecords, 
  onApproveKYC, 
  onRejectKYC, 
  onRequestAdditionalDocs,
  onFlagAML 
}: KYCAMLComplianceProps) {
  const [selectedKYC, setSelectedKYC] = useState<EnhancedKYC | null>(null)
  const [reviewNotes, setReviewNotes] = useState("")
  const [flagReason, setFlagReason] = useState("")

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-green-100 text-green-800"
      case "failed": return "bg-red-100 text-red-800"
      case "in_progress": return "bg-blue-100 text-blue-800"
      case "expired": return "bg-orange-100 text-orange-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "low": return "text-green-600 bg-green-50"
      case "medium": return "text-yellow-600 bg-yellow-50"
      case "high": return "text-red-600 bg-red-50"
      default: return "text-gray-600 bg-gray-50"
    }
  }

  const getDocumentIcon = (type: string) => {
    switch (type) {
      case "identity": return <User className="h-4 w-4" />
      case "address": return <Building className="h-4 w-4" />
      case "financial": return <DollarSign className="h-4 w-4" />
      case "business": return <Building className="h-4 w-4" />
      case "source_of_funds": return <CreditCard className="h-4 w-4" />
      case "beneficial_ownership": return <Eye className="h-4 w-4" />
      default: return <FileText className="h-4 w-4" />
    }
  }

  const getScreeningIcon = (type: string) => {
    switch (type) {
      case "pep": return <Flag className="h-4 w-4" />
      case "sanctions": return <Shield className="h-4 w-4" />
      case "adverse_media": return <AlertTriangle className="h-4 w-4" />
      case "fraud": return <XCircle className="h-4 w-4" />
      case "credit": return <CreditCard className="h-4 w-4" />
      default: return <Eye className="h-4 w-4" />
    }
  }

  const pendingKYCs = kycRecords.filter(k => k.status === "in_progress" || k.status === "pending")
  const completedKYCs = kycRecords.filter(k => k.status === "completed")
  const flaggedKYCs = kycRecords.filter(k => k.riskRating === "high")

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">KYC & AML Compliance</h3>
          <p className="text-sm text-muted-foreground">
            Enhanced verification and anti-money laundering compliance
          </p>
        </div>
        <div className="flex gap-2">
          <Badge variant="secondary" className="bg-blue-100 text-blue-800">
            {pendingKYCs.length} Pending
          </Badge>
          {flaggedKYCs.length > 0 && (
            <Badge variant="destructive">
              {flaggedKYCs.length} High Risk
            </Badge>
          )}
        </div>
      </div>

      <Tabs defaultValue="pending" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="pending">Pending ({pendingKYCs.length})</TabsTrigger>
          <TabsTrigger value="completed">Completed ({completedKYCs.length})</TabsTrigger>
          <TabsTrigger value="high-risk">High Risk ({flaggedKYCs.length})</TabsTrigger>
          <TabsTrigger value="screening">AML Screening</TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="space-y-4">
          {pendingKYCs.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center text-muted-foreground">
                No pending KYC reviews
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {pendingKYCs.map((kyc) => (
                <Card key={kyc.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-lg">User ID: {kyc.userId}</CardTitle>
                        <CardDescription>
                          Type: {kyc.userType} • Level: {kyc.verificationLevel} • 
                          Last Review: {kyc.lastReviewDate.toLocaleDateString()}
                        </CardDescription>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={getStatusColor(kyc.status)}>
                          {kyc.status.replace("_", " ")}
                        </Badge>
                        <Badge className={getRiskColor(kyc.riskRating)}>
                          {kyc.riskRating.toUpperCase()} RISK
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center p-3 bg-muted/50 rounded">
                        <div className="text-2xl font-bold text-blue-600">
                          {kyc.documents.filter(d => d.status === "verified").length}
                        </div>
                        <div className="text-xs text-muted-foreground">Verified Docs</div>
                      </div>
                      <div className="text-center p-3 bg-muted/50 rounded">
                        <div className="text-2xl font-bold text-orange-600">
                          {kyc.documents.filter(d => d.status === "pending").length}
                        </div>
                        <div className="text-xs text-muted-foreground">Pending Docs</div>
                      </div>
                      <div className="text-center p-3 bg-muted/50 rounded">
                        <div className="text-2xl font-bold text-green-600">
                          {kyc.screeningResults.filter(s => s.result === "clear").length}
                        </div>
                        <div className="text-xs text-muted-foreground">Clear Screens</div>
                      </div>
                      <div className="text-center p-3 bg-muted/50 rounded">
                        <div className="text-2xl font-bold text-red-600">
                          {kyc.screeningResults.filter(s => s.result === "match").length}
                        </div>
                        <div className="text-xs text-muted-foreground">Flags</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                      {kyc.documents.map((doc) => (
                        <div key={doc.id} className="flex items-center gap-2 p-2 bg-muted/30 rounded text-xs">
                          {getDocumentIcon(doc.type)}
                          <div className="flex-1 min-w-0">
                            <div className="font-medium truncate">{doc.type.replace("_", " ")}</div>
                            <div className="flex items-center gap-1">
                              {doc.status === "verified" && <CheckCircle className="h-3 w-3 text-green-600" />}
                              {doc.status === "rejected" && <XCircle className="h-3 w-3 text-red-600" />}
                              {doc.status === "pending" && <Clock className="h-3 w-3 text-yellow-600" />}
                              {doc.status === "expired" && <AlertTriangle className="h-3 w-3 text-orange-600" />}
                              <span className="capitalize">{doc.status}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm" onClick={() => setSelectedKYC(kyc)}>
                            <Eye className="h-4 w-4 mr-1" />
                            Review Details
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle>KYC Review - User {kyc.userId}</DialogTitle>
                            <DialogDescription>
                              Complete verification and compliance review
                            </DialogDescription>
                          </DialogHeader>
                          
                          <Tabs defaultValue="documents" className="w-full">
                            <TabsList className="grid w-full grid-cols-3">
                              <TabsTrigger value="documents">Documents</TabsTrigger>
                              <TabsTrigger value="screening">AML Screening</TabsTrigger>
                              <TabsTrigger value="notes">Review Notes</TabsTrigger>
                            </TabsList>
                            
                            <TabsContent value="documents" className="space-y-4">
                              <div className="grid gap-4">
                                {kyc.documents.map((doc) => (
                                  <Card key={doc.id}>
                                    <CardHeader>
                                      <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                          {getDocumentIcon(doc.type)}
                                          <div>
                                            <CardTitle className="text-base">
                                              {doc.type.replace("_", " ").toUpperCase()}
                                            </CardTitle>
                                            <CardDescription>{doc.fileName}</CardDescription>
                                          </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                          <Badge variant={doc.status === "verified" ? "default" : 
                                                        doc.status === "rejected" ? "destructive" : "secondary"}>
                                            {doc.status}
                                          </Badge>
                                          {doc.expiryDate && (
                                            <Badge variant="outline">
                                              Expires: {doc.expiryDate.toLocaleDateString()}
                                            </Badge>
                                          )}
                                        </div>
                                      </div>
                                    </CardHeader>
                                    <CardContent>
                                      <div className="flex items-center gap-2 mb-2">
                                        <span className="text-sm">Verification: {doc.verificationMethod}</span>
                                        {doc.verifiedBy && (
                                          <span className="text-sm text-muted-foreground">
                                            by {doc.verifiedBy} on {doc.verifiedAt?.toLocaleDateString()}
                                          </span>
                                        )}
                                      </div>
                                      {doc.rejectionReason && (
                                        <div className="bg-red-50 border border-red-200 rounded p-2 text-sm text-red-800">
                                          <strong>Rejection Reason:</strong> {doc.rejectionReason}
                                        </div>
                                      )}
                                      <div className="flex gap-2 mt-2">
                                        <Button size="sm" variant="outline">View Document</Button>
                                        <Button size="sm" variant="default">Verify</Button>
                                        <Button size="sm" variant="destructive">Reject</Button>
                                      </div>
                                    </CardContent>
                                  </Card>
                                ))}
                              </div>
                            </TabsContent>
                            
                            <TabsContent value="screening" className="space-y-4">
                              <div className="grid gap-4">
                                {kyc.screeningResults.map((screening) => (
                                  <Card key={screening.id}>
                                    <CardHeader>
                                      <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                          {getScreeningIcon(screening.type)}
                                          <div>
                                            <CardTitle className="text-base">
                                              {screening.type.toUpperCase()} Check
                                            </CardTitle>
                                            <CardDescription>Provider: {screening.provider}</CardDescription>
                                          </div>
                                        </div>
                                        <Badge variant={screening.result === "clear" ? "default" : 
                                                      screening.result === "match" ? "destructive" : "secondary"}>
                                          {screening.result}
                                        </Badge>
                                      </div>
                                    </CardHeader>
                                    <CardContent>
                                      <div className="text-sm mb-2">
                                        Screened: {screening.screenedAt.toLocaleDateString()}
                                      </div>
                                      {screening.result === "match" && (
                                        <div className="bg-red-50 border border-red-200 rounded p-3">
                                          <div className="font-semibold text-red-800 mb-1">Match Details:</div>
                                          <pre className="text-xs text-red-700 whitespace-pre-wrap">
                                            {JSON.stringify(screening.details, null, 2)}
                                          </pre>
                                        </div>
                                      )}
                                    </CardContent>
                                  </Card>
                                ))}
                              </div>
                            </TabsContent>
                            
                            <TabsContent value="notes" className="space-y-4">
                              <div className="space-y-4">
                                <div>
                                  <h4 className="font-semibold mb-2">Previous Notes</h4>
                                  {kyc.notes.length === 0 ? (
                                    <p className="text-muted-foreground text-sm">No notes available</p>
                                  ) : (
                                    <div className="space-y-2">
                                      {kyc.notes.map((note, index) => (
                                        <div key={index} className="bg-muted/50 rounded p-3 text-sm">
                                          {note}
                                        </div>
                                      ))}
                                    </div>
                                  )}
                                </div>
                                
                                <div>
                                  <h4 className="font-semibold mb-2">Add Review Notes</h4>
                                  <Textarea
                                    placeholder="Enter your review notes..."
                                    value={reviewNotes}
                                    onChange={(e) => setReviewNotes(e.target.value)}
                                    className="min-h-[100px]"
                                  />
                                </div>
                              </div>
                            </TabsContent>
                          </Tabs>
                          
                          <DialogFooter className="gap-2">
                            <Button variant="outline" onClick={() => setSelectedKYC(null)}>
                              Close
                            </Button>
                            <Button variant="destructive" onClick={() => onFlagAML(kyc.id, flagReason)}>
                              Flag for AML Review
                            </Button>
                            <Button variant="secondary">
                              Request Additional Documents
                            </Button>
                            <Button onClick={() => onApproveKYC(kyc.id, reviewNotes)}>
                              Approve KYC
                            </Button>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>

                      <Button 
                        variant="default" 
                        size="sm"
                        onClick={() => onApproveKYC(kyc.id)}
                        disabled={kyc.documents.some(d => d.status === "pending")}
                      >
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Approve
                      </Button>
                      
                      <Button variant="outline" size="sm">
                        <FileText className="h-4 w-4 mr-1" />
                        Request Docs
                      </Button>
                      
                      <Button variant="destructive" size="sm">
                        <Flag className="h-4 w-4 mr-1" />
                        Flag AML
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="completed" className="space-y-4">
          <div className="text-center py-8 text-muted-foreground">
            Completed KYC records view
          </div>
        </TabsContent>

        <TabsContent value="high-risk" className="space-y-4">
          <div className="text-center py-8 text-muted-foreground">
            High risk users requiring attention
          </div>
        </TabsContent>

        <TabsContent value="screening" className="space-y-4">
          <div className="text-center py-8 text-muted-foreground">
            AML screening results and management
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}