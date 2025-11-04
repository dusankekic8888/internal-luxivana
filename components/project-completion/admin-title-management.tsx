"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { 
  Shield, 
  Lock, 
  Unlock, 
  FileText, 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  Gavel,
  Building2,
  Users,
  DollarSign,
  Calendar,
  Eye,
  Download,
  RefreshCw
} from "lucide-react"

interface AdminTitleManagementProps {
  data: any
}

export function AdminTitleManagement({ data }: AdminTitleManagementProps) {
  const [isPlacingHold, setIsPlacingHold] = useState(false)
  const [isReleasingHold, setIsReleasingHold] = useState(false)
  const [isProcessingDistributions, setIsProcessingDistributions] = useState(false)
  const [holdReason, setHoldReason] = useState("")
  const [releaseNotes, setReleaseNotes] = useState("")

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
    }).format(amount)
  }

  const handlePlaceHold = async () => {
    setIsPlacingHold(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    alert(`Title hold successfully placed for ${data.project.name}`)
    setIsPlacingHold(false)
  }

  const handleReleaseHold = async () => {
    setIsReleasingHold(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    alert(`Title hold successfully released for ${data.project.name}. Property ownership can now be transferred.`)
    setIsReleasingHold(false)
  }

  const handleProcessAllDistributions = async () => {
    setIsProcessingDistributions(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 3000))
      alert(`All ${data.investors.length} investor distributions have been processed successfully! Total distributed: ${formatCurrency(data.investors.reduce((sum: number, inv: any) => sum + inv.expectedReturn, 0))}`)
    } finally {
      setIsProcessingDistributions(false)
    }
  }

  const handleViewLegalDocs = () => {
    // In real app, this would open a document viewer or redirect to legal docs
    alert("Opening legal documentation for title hold and distribution requirements...")
    // Simulate opening a new tab with legal documents
    console.log("Viewing legal documentation for project:", data.project.name)
  }

  const handleDownloadTitleReport = async () => {
    // In real app, this would generate and download a PDF report
    alert("Generating title report... Download will begin shortly.")
    
    // Simulate file generation
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    // Create a mock download
    const reportData = {
      projectName: data.project.name,
      titleStatus: data.titleHold.status,
      holdDate: data.titleHold.placedDate,
      distributions: data.investors.length,
      totalValue: data.investors.reduce((sum: number, inv: any) => sum + inv.expectedReturn, 0)
    }
    
    console.log("Title report generated:", reportData)
    alert("Title report downloaded successfully!")
  }

  const canReleaseHold = data.distributionStatus.completedDistributions === data.distributionStatus.totalDistributions

  return (
    <div className="space-y-6">
      {/* Title Hold Status */}
      <Card className="border-2 border-orange-200 bg-orange-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-orange-600" />
            Property Title Hold Status
          </CardTitle>
          <CardDescription>
            Administrative control over property title for investor protection
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="flex items-center justify-center gap-2">
                {data.titleHold.status === "ACTIVE" ? (
                  <Lock className="w-6 h-6 text-orange-600" />
                ) : (
                  <Unlock className="w-6 h-6 text-green-600" />
                )}
                <p className="text-2xl font-bold">
                  {data.titleHold.status === "ACTIVE" ? "HELD" : "RELEASED"}
                </p>
              </div>
              <p className="text-sm text-muted-foreground">Current Status</p>
            </div>
            
            <div className="text-center">
              <p className="text-lg font-bold text-blue-600">
                {new Date(data.titleHold.placedDate).toLocaleDateString('en-AU')}
              </p>
              <p className="text-sm text-muted-foreground">Hold Placed Date</p>
            </div>
            
            <div className="text-center">
              <p className="text-lg font-bold text-purple-600">
                {data.distributionStatus.completedDistributions}/{data.distributionStatus.totalDistributions}
              </p>
              <p className="text-sm text-muted-foreground">Distributions Complete</p>
            </div>
          </div>

          <div className="mt-4 p-4 bg-white border border-orange-200 rounded-lg">
            <p className="font-medium">Hold Reason:</p>
            <p className="text-sm text-muted-foreground">{data.titleHold.reason}</p>
            <p className="font-medium mt-2">Release Conditions:</p>
            <p className="text-sm text-muted-foreground">{data.titleHold.releaseConditions}</p>
          </div>
        </CardContent>
      </Card>

      {/* Control Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Gavel className="w-5 h-5" />
              Title Hold Controls
            </CardTitle>
            <CardDescription>
              Administrative actions for property title management
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {data.titleHold.status === "ACTIVE" ? (
              <Dialog>
                <DialogTrigger asChild>
                  <Button 
                    variant="destructive" 
                    className="w-full"
                    disabled={!canReleaseHold}
                  >
                    <Unlock className="w-4 h-4 mr-2" />
                    Release Title Hold
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Release Property Title Hold</DialogTitle>
                    <DialogDescription>
                      This will remove the administrative hold on the property title, allowing ownership transfer.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="release-notes">Release Notes</Label>
                      <Textarea
                        id="release-notes"
                        placeholder="Document the reason for releasing the title hold..."
                        value={releaseNotes}
                        onChange={(e) => setReleaseNotes(e.target.value)}
                      />
                    </div>
                    
                    {!canReleaseHold && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                        <div className="flex items-center gap-2">
                          <AlertTriangle className="w-5 h-5 text-red-600" />
                          <p className="font-medium text-red-800">Cannot Release Yet</p>
                        </div>
                        <p className="text-sm text-red-700">
                          All investor distributions must be completed before title hold can be released.
                        </p>
                      </div>
                    )}
                  </div>
                  <DialogFooter>
                    <Button 
                      onClick={handleReleaseHold}
                      disabled={!canReleaseHold || isReleasingHold}
                      variant="destructive"
                    >
                      {isReleasingHold ? "Releasing..." : "Confirm Release"}
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            ) : (
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="w-full">
                    <Lock className="w-4 h-4 mr-2" />
                    Place Title Hold
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Place Property Title Hold</DialogTitle>
                    <DialogDescription>
                      This will place an administrative hold on the property title for investor protection.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="hold-reason">Reason for Hold</Label>
                      <Input
                        id="hold-reason"
                        placeholder="e.g., Project completion distribution"
                        value={holdReason}
                        onChange={(e) => setHoldReason(e.target.value)}
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button 
                      onClick={handlePlaceHold}
                      disabled={!holdReason || isPlacingHold}
                    >
                      {isPlacingHold ? "Placing Hold..." : "Confirm Hold"}
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            )}

            <Button 
              variant="outline" 
              className="w-full"
              onClick={handleViewLegalDocs}
            >
              <FileText className="w-4 h-4 mr-2" />
              View Legal Documentation
            </Button>

            <Button 
              variant="outline" 
              className="w-full"
              onClick={handleDownloadTitleReport}
            >
              <Download className="w-4 h-4 mr-2" />
              Download Title Report
            </Button>
          </CardContent>
        </Card>

        {/* Distribution Control */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              Distribution Control
            </CardTitle>
            <CardDescription>
              Monitor and control investor fund distributions
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              {data.investors.map((investor: any, index: number) => (
                <div key={investor.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">{investor.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {formatCurrency(investor.expectedReturn)} ({investor.shareholding}%)
                    </p>
                  </div>
                  <Badge className={
                    investor.status === "COMPLETED" ? "bg-green-100 text-green-800" :
                    investor.status === "PROCESSING" ? "bg-blue-100 text-blue-800" :
                    "bg-yellow-100 text-yellow-800"
                  }>
                    {investor.status.replace('_', ' ')}
                  </Badge>
                </div>
              ))}
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <span className="font-medium">Total Distribution Value</span>
              <span className="font-bold text-green-600">
                {formatCurrency(data.investors.reduce((sum: number, inv: any) => sum + inv.expectedReturn, 0))}
              </span>
            </div>

            <Button 
              className="w-full" 
              disabled={data.developerDeposit.status !== "COMPLETED"}
              onClick={handleProcessAllDistributions}
            >
              {isProcessingDistributions ? (
                <>
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  Processing Distributions...
                </>
              ) : (
                <>
                  <DollarSign className="w-4 h-4 mr-2" />
                  Process All Distributions
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Audit Trail */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5" />
            Title Hold Audit Trail
          </CardTitle>
          <CardDescription>
            Complete history of title hold actions and decisions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-start gap-3 p-3 border rounded-lg">
              <Lock className="w-5 h-5 text-orange-600 mt-1" />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <p className="font-medium">Title Hold Placed</p>
                  <span className="text-sm text-muted-foreground">
                    {new Date(data.titleHold.placedDate).toLocaleDateString('en-AU')} at 2:30 PM
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Administrative hold placed for project completion distribution
                </p>
                <p className="text-xs text-muted-foreground">Action by: Sarah Admin (admin@luxivana.com)</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 border border-dashed rounded-lg opacity-60">
              <Unlock className="w-5 h-5 text-green-600 mt-1" />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <p className="font-medium">Title Hold Release</p>
                  <span className="text-sm text-muted-foreground">Pending</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Awaiting completion of all investor distributions
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-center gap-2">
              <Eye className="w-5 h-5 text-blue-600" />
              <p className="font-medium text-blue-800">Legal Protection Active</p>
            </div>
            <p className="text-sm text-blue-700 mt-1">
              This title hold provides legal protection for investors and ensures compliance with distribution requirements.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}