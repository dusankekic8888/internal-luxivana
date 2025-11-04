"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Mail, 
  TrendingUp, 
  Users, 
  DollarSign, 
  CheckCircle, 
  XCircle, 
  Clock,
  Send,
  Eye,
  Download
} from "lucide-react"
import { 
  sampleInvestments,
  sampleCommitments, 
  sampleInvestmentInvitations,
  sampleLedgerEntries
} from "@/lib/phase3-sample-data"
import type { 
  Investment,
  InvestorCommitment, 
  InvestmentInvitation,
  LedgerEntry
} from "@/lib/investment-types"

export function Phase3DeveloperDashboard() {
  const [investments] = useState<Investment[]>(sampleInvestments)
  const [commitments] = useState<InvestorCommitment[]>(sampleCommitments)
  const [invitations] = useState<InvestmentInvitation[]>(sampleInvestmentInvitations)
  const [ledgerEntries] = useState<LedgerEntry[]>(sampleLedgerEntries)
  
  const [newInvitationEmail, setNewInvitationEmail] = useState("")
  const [newInvitationMessage, setNewInvitationMessage] = useState("")
  const [newInvitationLimit, setNewInvitationLimit] = useState("")
  const [selectedInvestment, setSelectedInvestment] = useState(investments[0]?.id || "")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-AU", {
      style: "currency",
      currency: "AUD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-AU", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved": return "bg-green-100 text-green-800"
      case "rejected": return "bg-red-100 text-red-800"
      case "under_review": return "bg-yellow-100 text-yellow-800"
      case "pending": return "bg-blue-100 text-blue-800"
      case "funded": return "bg-purple-100 text-purple-800"
      case "committed": return "bg-green-100 text-green-800"
      case "opened": return "bg-blue-100 text-blue-800"
      case "sent": return "bg-gray-100 text-gray-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const handleSendInvitation = async () => {
    if (!newInvitationEmail || !selectedInvestment) return
    
    setIsSubmitting(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsSubmitting(false)
    
    // Reset form
    setNewInvitationEmail("")
    setNewInvitationMessage("")
    setNewInvitationLimit("")
    
    alert("Investment invitation sent successfully!")
  }

  const handleApproveCommitment = async (commitmentId: string) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    alert(`Commitment ${commitmentId} approved`)
  }

  const handleRejectCommitment = async (commitmentId: string) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    alert(`Commitment ${commitmentId} rejected`)
  }

  // Filter data for current developer
  const myInvestments = investments
  const myCommitments = commitments.filter(c => 
    myInvestments.some(inv => inv.id === c.investmentId)
  )
  const myInvitations = invitations.filter(inv => 
    myInvestments.some(investment => investment.id === inv.investmentId)
  )

  const pendingCommitments = myCommitments.filter(c => c.status === "under_review" || c.status === "pending")
  const totalCommitmentValue = myCommitments.reduce((sum, c) => sum + c.amount, 0)
  const totalInvestors = myCommitments.filter(c => c.status === "approved").length

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold">Phase 3 Developer Dashboard</h1>
        <p className="text-muted-foreground">
          Manage your investment offerings, invite investors, and track commitments
        </p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-4 w-4 text-blue-500" />
              <div>
                <p className="text-2xl font-bold">{myInvestments.length}</p>
                <p className="text-sm text-muted-foreground">Active Investments</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <Users className="h-4 w-4 text-green-500" />
              <div>
                <p className="text-2xl font-bold">{totalInvestors}</p>
                <p className="text-sm text-muted-foreground">Approved Investors</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <DollarSign className="h-4 w-4 text-purple-500" />
              <div>
                <p className="text-2xl font-bold">{formatCurrency(totalCommitmentValue)}</p>
                <p className="text-sm text-muted-foreground">Total Committed</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4 text-yellow-500" />
              <div>
                <p className="text-2xl font-bold">{pendingCommitments.length}</p>
                <p className="text-sm text-muted-foreground">Pending Review</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="investments" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="investments">My Investments</TabsTrigger>
          <TabsTrigger value="invitations">Invite Investors</TabsTrigger>
          <TabsTrigger value="commitments">Review Commitments</TabsTrigger>
          <TabsTrigger value="ledger">Ledger View</TabsTrigger>
        </TabsList>

        <TabsContent value="investments" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {myInvestments.map((investment) => (
              <Card key={investment.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <CardTitle className="text-lg">{investment.title}</CardTitle>
                      <Badge className={getStatusColor(investment.status)}>
                        {investment.status.charAt(0).toUpperCase() + investment.status.slice(1)}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Target:</span>
                      <span className="ml-2 font-medium">{formatCurrency(investment.totalTargetAmount)}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Raised:</span>
                      <span className="ml-2 font-medium">{formatCurrency(investment.currentlyRaised)}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Investors:</span>
                      <span className="ml-2 font-medium">{investment.currentInvestorCount}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Progress:</span>
                      <span className="ml-2 font-medium">
                        {Math.round((investment.currentlyRaised / investment.totalTargetAmount) * 100)}%
                      </span>
                    </div>
                  </div>
                  
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full" 
                      style={{
                        width: `${Math.min((investment.currentlyRaised / investment.totalTargetAmount) * 100, 100)}%`
                      }}
                    />
                  </div>
                  
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">
                      <Eye className="h-4 w-4 mr-1" />
                      View Details
                    </Button>
                    <Button size="sm" variant="outline">
                      <Mail className="h-4 w-4 mr-1" />
                      Invite More
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="invitations" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Send Investment Invitations</CardTitle>
              <CardDescription>
                Invite specific investors to participate in your projects
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Investment Project</Label>
                  <select 
                    className="w-full border border-gray-300 rounded-md px-3 py-2"
                    value={selectedInvestment}
                    onChange={(e) => setSelectedInvestment(e.target.value)}
                  >
                    {myInvestments.map((investment) => (
                      <option key={investment.id} value={investment.id}>
                        {investment.title}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div className="space-y-2">
                  <Label>Investor Email</Label>
                  <Input
                    type="email"
                    placeholder="investor@example.com"
                    value={newInvitationEmail}
                    onChange={(e) => setNewInvitationEmail(e.target.value)}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label>Maximum Allocation (Optional)</Label>
                  <Input
                    type="number"
                    placeholder="500000"
                    value={newInvitationLimit}
                    onChange={(e) => setNewInvitationLimit(e.target.value)}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label>Personalized Message</Label>
                <Textarea
                  placeholder="Add a personal message for this investor..."
                  value={newInvitationMessage}
                  onChange={(e) => setNewInvitationMessage(e.target.value)}
                  rows={4}
                />
              </div>
              
              <Button 
                onClick={handleSendInvitation}
                disabled={!newInvitationEmail || !selectedInvestment || isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Clock className="h-4 w-4 mr-2 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 mr-2" />
                    Send Invitation
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Sent Invitations */}
          <Card>
            <CardHeader>
              <CardTitle>Sent Invitations</CardTitle>
              <CardDescription>Track the status of your investor invitations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {myInvitations.map((invitation) => (
                  <div key={invitation.id} className="flex justify-between items-center p-3 border rounded">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{invitation.email}</span>
                        <Badge className={getStatusColor(invitation.status)}>
                          {invitation.status}
                        </Badge>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Sent: {formatDate(invitation.sentAt)} • 
                        Expires: {formatDate(invitation.expiresAt)}
                      </div>
                      {invitation.maxAllocation && (
                        <div className="text-sm text-muted-foreground">
                          Max allocation: {formatCurrency(invitation.maxAllocation)}
                        </div>
                      )}
                    </div>
                    
                    <div className="flex gap-2">
                      {invitation.status === "sent" && (
                        <Button size="sm" variant="outline">
                          Resend
                        </Button>
                      )}
                      <Button size="sm" variant="ghost">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="commitments" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Investment Commitments Review</CardTitle>
              <CardDescription>
                Review and approve investment commitments from investors
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pendingCommitments.map((commitment) => (
                  <div key={commitment.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">Commitment {commitment.id}</h3>
                          <Badge className={getStatusColor(commitment.status)}>
                            {commitment.status.replace('_', ' ')}
                          </Badge>
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">Investment:</span>
                            <span className="ml-2 font-medium">
                              {myInvestments.find(inv => inv.id === commitment.investmentId)?.title}
                            </span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Investor:</span>
                            <span className="ml-2 font-medium">{commitment.investorId}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Amount:</span>
                            <span className="ml-2 font-medium">{formatCurrency(commitment.amount)}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Type:</span>
                            <span className="ml-2 font-medium capitalize">{commitment.type}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Date:</span>
                            <span className="ml-2 font-medium">{formatDate(commitment.commitmentDate)}</span>
                          </div>
                          {commitment.units && (
                            <div>
                              <span className="text-muted-foreground">Units:</span>
                              <span className="ml-2 font-medium">{commitment.units}</span>
                            </div>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          onClick={() => handleApproveCommitment(commitment.id)}
                          className="bg-green-600 hover:bg-green-700"
                        >
                          <CheckCircle className="h-4 w-4 mr-1" />
                          Approve
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => handleRejectCommitment(commitment.id)}
                        >
                          <XCircle className="h-4 w-4 mr-1" />
                          Reject
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
                
                {pendingCommitments.length === 0 && (
                  <div className="text-center py-8">
                    <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">All up to date!</h3>
                    <p className="text-muted-foreground">No pending commitments to review</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Approved Commitments */}
          <Card>
            <CardHeader>
              <CardTitle>Approved Commitments</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {myCommitments
                  .filter(c => c.status === "approved")
                  .map((commitment) => (
                    <div key={commitment.id} className="flex justify-between items-center p-3 border rounded">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{commitment.investorId}</span>
                          <Badge className="bg-green-100 text-green-800">Approved</Badge>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {formatCurrency(commitment.amount)} • {formatDate(commitment.commitmentDate)}
                        </div>
                      </div>
                      <Button size="sm" variant="ghost">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </div>
                  ))
                }
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ledger" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Ledger & Compliance View</CardTitle>
              <CardDescription>
                View transaction history and compliance activities for your investments
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {ledgerEntries.map((entry) => (
                  <div key={entry.id} className="flex justify-between items-center p-3 border rounded">
                    <div className="flex items-center space-x-4">
                      <Badge variant="outline" className="min-w-0">
                        {entry.type.toUpperCase()}
                      </Badge>
                      <div>
                        <p className="font-medium">{entry.description}</p>
                        <p className="text-sm text-muted-foreground">
                          {formatDate(entry.timestamp)} • {entry.userId}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">{formatCurrency(entry.amount)}</p>
                      <p className="text-sm text-muted-foreground">{entry.currency}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="flex gap-2 mt-4">
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Export CSV
                </Button>
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Compliance Report
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}