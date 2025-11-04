"use client"

import React, { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { UserPlus, Mail, Settings, BarChart3, Shield, Users } from 'lucide-react'

// Import Phase 1 components
import Phase1OnboardingDashboard from '@/components/admin/phase1-onboarding-dashboard'
import KYCVerificationComponent from '@/components/kyc/kyc-verification'

// Import type definitions
import { UserRole, KYCStatus } from '@/lib/admin-types'

export default function AdminPhase1Page() {
  const [isInviteDialogOpen, setIsInviteDialogOpen] = useState(false)
  const [inviteForm, setInviteForm] = useState({
    email: '',
    role: '' as UserRole,
    message: ''
  })

  const handleSendInvitation = (email: string, role: UserRole, invitedBy: string) => {
    console.log('Sending invitation:', { email, role, invitedBy })
    // In a real implementation, this would call your invitation API
    setIsInviteDialogOpen(false)
    setInviteForm({ email: '', role: '' as UserRole, message: '' })
  }

  const handleApproveKYC = (userId: string) => {
    console.log('Approving KYC for user:', userId)
    // In a real implementation, this would call your KYC approval API
  }

  const handleRejectKYC = (userId: string, reason: string) => {
    console.log('Rejecting KYC for user:', userId, 'Reason:', reason)
    // In a real implementation, this would call your KYC rejection API
  }

  const handleManualReview = (userId: string, notes: string) => {
    console.log('Manual review for user:', userId, 'Notes:', notes)
    // In a real implementation, this would call your manual review API
  }

  const handleResendVerification = (userId: string) => {
    console.log('Resending verification for user:', userId)
    // In a real implementation, this would call your email resend API
  }

  const handleSendInvite = () => {
    if (inviteForm.email && inviteForm.role) {
      handleSendInvitation(inviteForm.email, inviteForm.role, 'admin_001')
    }
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Phase 1: Onboarding & KYC Administration</h1>
          <p className="text-muted-foreground">
            Manage user onboarding, Stripe Identity verification, and role assignments
          </p>
        </div>
        
        <Dialog open={isInviteDialogOpen} onOpenChange={setIsInviteDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <UserPlus className="mr-2 h-4 w-4" />
              Invite User
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Invite New User</DialogTitle>
              <DialogDescription>
                Send an invitation to join the Luxivana platform
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={inviteForm.email}
                  onChange={(e) => setInviteForm({ ...inviteForm, email: e.target.value })}
                  placeholder="user@example.com"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="role">User Role</Label>
                <Select
                  value={inviteForm.role}
                  onValueChange={(value: UserRole) => setInviteForm({ ...inviteForm, role: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="developer">
                      <div className="flex items-center space-x-2">
                        <Settings className="h-4 w-4" />
                        <span>Developer</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="investor">
                      <div className="flex items-center space-x-2">
                        <BarChart3 className="h-4 w-4" />
                        <span>Investor</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="property_manager">
                      <div className="flex items-center space-x-2">
                        <Users className="h-4 w-4" />
                        <span>Property Manager</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="admin">
                      <div className="flex items-center space-x-2">
                        <Shield className="h-4 w-4" />
                        <span>Admin</span>
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="message">Welcome Message (Optional)</Label>
                <Input
                  id="message"
                  value={inviteForm.message}
                  onChange={(e) => setInviteForm({ ...inviteForm, message: e.target.value })}
                  placeholder="Welcome to Luxivana!"
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsInviteDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleSendInvite} disabled={!inviteForm.email || !inviteForm.role}>
                <Mail className="mr-2 h-4 w-4" />
                Send Invitation
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="dashboard" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="dashboard">User Dashboard</TabsTrigger>
          <TabsTrigger value="kyc">KYC Management</TabsTrigger>
          <TabsTrigger value="onboarding">Onboarding Flows</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard" className="space-y-6">
          <Phase1OnboardingDashboard
            onApproveKYC={handleApproveKYC}
            onRejectKYC={handleRejectKYC}
            onSendInvitation={handleSendInvitation}
            onManualReview={handleManualReview}
            onResendVerification={handleResendVerification}
          />
        </TabsContent>

        <TabsContent value="kyc" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>KYC Verification Management</CardTitle>
              <CardDescription>
                Manage Stripe Identity verification sessions and user KYC status
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6">
                <div className="grid grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Individual Verification</CardTitle>
                      <CardDescription>Sample individual KYC verification</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <KYCVerificationComponent
                        userId="inv_002"
                        userRole="investor"
                        currentKYCStatus="stripe_verification_submitted"
                        onStartVerification={async (userId, type) => {
                          console.log('Starting verification:', { userId, type })
                          return 'https://verify.stripe.com/start/test_session'
                        }}
                        onCompleteVerification={(sessionId) => {
                          console.log('Verification completed:', sessionId)
                        }}
                        onManualReview={handleManualReview}
                        stripePublishableKey="pk_test_example"
                      />
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Business Verification</CardTitle>
                      <CardDescription>Sample business KYC verification</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <KYCVerificationComponent
                        userId="dev_001"
                        userRole="developer"
                        currentKYCStatus="verified"
                        onStartVerification={async (userId, type) => {
                          console.log('Starting verification:', { userId, type })
                          return 'https://verify.stripe.com/start/test_business_session'
                        }}
                        onCompleteVerification={(sessionId) => {
                          console.log('Verification completed:', sessionId)
                        }}
                        onManualReview={handleManualReview}
                        stripePublishableKey="pk_test_example"
                      />
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>KYC Status Overview</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label>Email Verification Required</Label>
                        <div className="p-4 bg-red-50 rounded border border-red-200">
                          <div className="flex items-center justify-between">
                            <Badge variant="destructive">email_verification_required</Badge>
                            <span className="text-sm font-medium">1 user</span>
                          </div>
                          <p className="text-sm text-muted-foreground mt-2">
                            Users who need to verify their email before KYC
                          </p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label>Pending Verification</Label>
                        <div className="p-4 bg-blue-50 rounded border border-blue-200">
                          <div className="flex items-center justify-between">
                            <Badge variant="secondary">stripe_verification_submitted</Badge>
                            <span className="text-sm font-medium">1 user</span>
                          </div>
                          <p className="text-sm text-muted-foreground mt-2">
                            Stripe verification sessions in progress
                          </p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label>Verified Users</Label>
                        <div className="p-4 bg-green-50 rounded border border-green-200">
                          <div className="flex items-center justify-between">
                            <Badge variant="default">verified</Badge>
                            <span className="text-sm font-medium">2 users</span>
                          </div>
                          <p className="text-sm text-muted-foreground mt-2">
                            Successfully completed KYC verification
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="onboarding" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Onboarding Flow Management</CardTitle>
              <CardDescription>
                Monitor and manage user onboarding progress across all roles
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Flow Templates</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="p-3 border rounded">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium">Developer Onboarding</h4>
                            <Badge variant="outline">4 steps</Badge>
                          </div>
                          <div className="text-sm text-muted-foreground mt-1">
                            Email → Info → Business KYC → Company Setup
                          </div>
                        </div>

                        <div className="p-3 border rounded">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium">Investor Onboarding</h4>
                            <Badge variant="outline">4 steps</Badge>
                          </div>
                          <div className="text-sm text-muted-foreground mt-1">
                            Email → Info → Individual KYC → Investment Prefs
                          </div>
                        </div>

                        <div className="p-3 border rounded">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium">Property Manager Onboarding</h4>
                            <Badge variant="outline">4 steps</Badge>
                          </div>
                          <div className="text-sm text-muted-foreground mt-1">
                            Email → Info → Individual KYC → License Verification
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Active Onboarding Sessions</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="p-3 border rounded">
                          <div className="flex items-center justify-between">
                            <div>
                              <h4 className="font-medium">james.chen@investment.com</h4>
                              <Badge variant="outline" className="mt-1">Investor</Badge>
                            </div>
                            <div className="text-right">
                              <div className="text-sm font-medium">Step 3 of 4</div>
                              <div className="text-xs text-muted-foreground">KYC Verification</div>
                            </div>
                          </div>
                        </div>

                        <div className="p-3 border rounded">
                          <div className="flex items-center justify-between">
                            <div>
                              <h4 className="font-medium">david.martinez@construction.com</h4>
                              <Badge variant="outline" className="mt-1">Developer</Badge>
                            </div>
                            <div className="text-right">
                              <div className="text-sm font-medium">Step 1 of 4</div>
                              <div className="text-xs text-muted-foreground">Email Verification</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Onboarding Analytics</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-4 gap-4">
                      <div className="p-4 bg-blue-50 rounded border border-blue-200">
                        <div className="text-2xl font-bold">12</div>
                        <div className="text-sm text-muted-foreground">Total Started</div>
                      </div>
                      <div className="p-4 bg-green-50 rounded border border-green-200">
                        <div className="text-2xl font-bold">8</div>
                        <div className="text-sm text-muted-foreground">Completed</div>
                      </div>
                      <div className="p-4 bg-yellow-50 rounded border border-yellow-200">
                        <div className="text-2xl font-bold">3</div>
                        <div className="text-sm text-muted-foreground">In Progress</div>
                      </div>
                      <div className="p-4 bg-red-50 rounded border border-red-200">
                        <div className="text-2xl font-bold">1</div>
                        <div className="text-sm text-muted-foreground">Abandoned</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Phase 1 Configuration</CardTitle>
              <CardDescription>
                Configure onboarding and KYC verification settings
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="font-medium">Email Verification</h3>
                  <div className="space-y-2">
                    <Label>Verification Code Expiry (minutes)</Label>
                    <Input type="number" defaultValue="30" />
                  </div>
                  <div className="space-y-2">
                    <Label>Max Resend Attempts</Label>
                    <Input type="number" defaultValue="3" />
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-medium">KYC Verification</h3>
                  <div className="space-y-2">
                    <Label>Auto-approve threshold (%)</Label>
                    <Input type="number" defaultValue="95" />
                  </div>
                  <div className="space-y-2">
                    <Label>Manual review threshold (%)</Label>
                    <Input type="number" defaultValue="70" />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-medium">Role-specific Settings</h3>
                <div className="grid grid-cols-3 gap-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Developer</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" defaultChecked />
                        <span className="text-sm">Require business verification</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" defaultChecked />
                        <span className="text-sm">UBO verification required</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" />
                        <span className="text-sm">Auto-approve individual developers</span>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Investor</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" defaultChecked />
                        <span className="text-sm">Require accreditation proof</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" defaultChecked />
                        <span className="text-sm">Risk assessment mandatory</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" />
                        <span className="text-sm">Allow institutional bypass</span>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Property Manager</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" defaultChecked />
                        <span className="text-sm">Verify license number</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" defaultChecked />
                        <span className="text-sm">Developer invitation required</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" />
                        <span className="text-sm">Allow self-registration</span>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <div className="flex justify-end space-x-2">
                <Button variant="outline">Reset to Defaults</Button>
                <Button>Save Configuration</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}