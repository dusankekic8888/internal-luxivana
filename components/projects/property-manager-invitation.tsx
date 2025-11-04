"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardAction } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { 
  Users, 
  Mail, 
  Plus, 
  UserCheck, 
  Star, 
  MapPin, 
  Building2, 
  Clock,
  Trash2,
  Send,
  Eye
} from "lucide-react"

interface PropertyManager {
  id: string
  name: string
  email: string
  rating: number
  experience: string
  specialties: string[]
  location: string
  projectsCompleted: number
  status: 'available' | 'invited' | 'assigned'
  image?: string
}

interface PropertyManagerInvitation {
  id: string
  propertyManagerId?: string
  email: string
  name: string
  role: string
  permissions: string[]
  status: 'pending' | 'accepted' | 'declined' | 'expired'
  invitedAt: Date
  expiresAt: Date
  customMessage?: string
}

interface PropertyManagerInvitationProps {
  projectId?: string
  onManagerAssigned?: (manager: PropertyManager) => void
  onInvitationSent?: (invitation: PropertyManagerInvitation) => void
}

const samplePropertyManagers: PropertyManager[] = [
  {
    id: 'PM001',
    name: 'Sarah Mitchell',
    email: 'sarah.mitchell@propertyexperts.com',
    rating: 4.8,
    experience: '8 years',
    specialties: ['Residential', 'Mixed-Use', 'Luxury Properties'],
    location: 'Melbourne, VIC',
    projectsCompleted: 24,
    status: 'available',
    image: '/avatars/sarah-mitchell.jpg'
  },
  {
    id: 'PM002',
    name: 'James Chen',
    email: 'james.chen@urbanmanagement.com',
    rating: 4.9,
    experience: '12 years',
    specialties: ['Commercial', 'High-Rise', 'Construction Management'],
    location: 'Sydney, NSW',
    projectsCompleted: 31,
    status: 'available',
    image: '/avatars/james-chen.jpg'
  },
  {
    id: 'PM003',
    name: 'Emily Rodriguez',
    email: 'emily.rodriguez@premiumproperties.com.au',
    rating: 4.7,
    experience: '6 years',
    specialties: ['Residential', 'Project Coordination', 'Quality Control'],
    location: 'Brisbane, QLD',
    projectsCompleted: 18,
    status: 'available',
    image: '/avatars/emily-rodriguez.jpg'
  },
  {
    id: 'PM004',
    name: 'Michael Thompson',
    email: 'michael.thompson@buildsmart.com.au',
    rating: 4.6,
    experience: '10 years',
    specialties: ['Industrial', 'Commercial', 'Safety Management'],
    location: 'Perth, WA',
    projectsCompleted: 27,
    status: 'available',
    image: '/avatars/michael-thompson.jpg'
  }
]

export function PropertyManagerInvitation({ 
  projectId, 
  onManagerAssigned, 
  onInvitationSent 
}: PropertyManagerInvitationProps) {
  const [selectedManagers, setSelectedManagers] = useState<PropertyManager[]>([])
  const [invitations, setInvitations] = useState<PropertyManagerInvitation[]>([])
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [inviteForm, setInviteForm] = useState({
    email: '',
    name: '',
    message: '',
    role: 'Property Manager',
    permissions: ['milestone_reporting', 'contractor_management', 'progress_updates']
  })

  const filteredManagers = samplePropertyManagers.filter(manager =>
    manager.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    manager.specialties.some(specialty => 
      specialty.toLowerCase().includes(searchTerm.toLowerCase())
    ) ||
    manager.location.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleInviteExisting = (manager: PropertyManager) => {
    const invitation: PropertyManagerInvitation = {
      id: `inv-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      propertyManagerId: manager.id,
      email: manager.email,
      name: manager.name,
      role: 'Property Manager',
      permissions: ['milestone_reporting', 'contractor_management', 'progress_updates'],
      status: 'pending',
      invitedAt: new Date(),
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
      customMessage: `Hi ${manager.name}, you've been invited to join our project team as Property Manager.`
    }

    setInvitations([...invitations, invitation])
    onInvitationSent?.(invitation)
    
    // Simulate sending email
    console.log(`Invitation sent to ${manager.email}`)
    alert(`Invitation sent to ${manager.name} at ${manager.email}`)
  }

  const handleInviteNew = () => {
    if (!inviteForm.email || !inviteForm.name) {
      alert('Please fill in email and name fields')
      return
    }

    const invitation: PropertyManagerInvitation = {
      id: `inv-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      email: inviteForm.email,
      name: inviteForm.name,
      role: inviteForm.role,
      permissions: inviteForm.permissions,
      status: 'pending',
      invitedAt: new Date(),
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
      customMessage: inviteForm.message
    }

    setInvitations([...invitations, invitation])
    onInvitationSent?.(invitation)
    
    // Reset form
    setInviteForm({
      email: '',
      name: '',
      message: '',
      role: 'Property Manager',
      permissions: ['milestone_reporting', 'contractor_management', 'progress_updates']
    })
    
    setIsInviteModalOpen(false)
    console.log(`Invitation sent to new property manager: ${inviteForm.email}`)
    alert(`Invitation sent to ${inviteForm.name} at ${inviteForm.email}`)
  }

  const handleSelectManager = (manager: PropertyManager) => {
    if (!selectedManagers.find(m => m.id === manager.id)) {
      const updatedManagers = [...selectedManagers, { ...manager, status: 'assigned' as const }]
      setSelectedManagers(updatedManagers)
      onManagerAssigned?.(manager)
    }
  }

  const handleRemoveManager = (managerId: string) => {
    setSelectedManagers(selectedManagers.filter(m => m.id !== managerId))
  }

  const resendInvitation = (invitationId: string) => {
    const invitation = invitations.find(inv => inv.id === invitationId)
    if (invitation) {
      // Update expiry date
      const updatedInvitations = invitations.map(inv => 
        inv.id === invitationId 
          ? { ...inv, expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) }
          : inv
      )
      setInvitations(updatedInvitations)
      alert(`Invitation resent to ${invitation.name}`)
    }
  }

  const InvitationStatusBadge = ({ status }: { status: PropertyManagerInvitation['status'] }) => {
    const variants = {
      'pending': 'bg-yellow-100 text-yellow-800',
      'accepted': 'bg-green-100 text-green-800',
      'declined': 'bg-red-100 text-red-800',
      'expired': 'bg-gray-100 text-gray-800'
    }
    
    return (
      <Badge className={variants[status]}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Assign Property Manager
          </CardTitle>
          <CardAction>
            <div className="flex items-center gap-2">
              <Badge variant="secondary">
                {selectedManagers.length} Selected
              </Badge>
              <Badge variant="outline">
                {invitations.filter(inv => inv.status === 'pending').length} Pending
              </Badge>
            </div>
          </CardAction>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-4">
            Select experienced property managers to oversee your project execution, quality control, and stakeholder coordination.
          </p>
          
          {/* Search and Invite Actions */}
          <div className="flex gap-2 mb-6">
            <div className="flex-1">
              <Input 
                placeholder="Search property managers by name, specialty, or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full"
              />
            </div>
            <Dialog open={isInviteModalOpen} onOpenChange={setIsInviteModalOpen}>
              <DialogTrigger asChild>
                <Button variant="outline">
                  <Plus className="h-4 w-4 mr-2" />
                  Invite New
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Invite Property Manager</DialogTitle>
                  <DialogDescription>
                    Send an invitation to a new property manager to join your project
                  </DialogDescription>
                </DialogHeader>
                
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="invite-email">Email Address *</Label>
                    <Input 
                      id="invite-email"
                      type="email"
                      placeholder="manager@example.com"
                      value={inviteForm.email}
                      onChange={(e) => setInviteForm({...inviteForm, email: e.target.value})}
                    />
                  </div>

                  <div>
                    <Label htmlFor="invite-name">Full Name *</Label>
                    <Input 
                      id="invite-name"
                      placeholder="Property Manager Name"
                      value={inviteForm.name}
                      onChange={(e) => setInviteForm({...inviteForm, name: e.target.value})}
                    />
                  </div>

                  <div>
                    <Label htmlFor="invite-role">Role</Label>
                    <Input 
                      id="invite-role"
                      value={inviteForm.role}
                      onChange={(e) => setInviteForm({...inviteForm, role: e.target.value})}
                    />
                  </div>

                  <div>
                    <Label htmlFor="invite-message">Personal Message (Optional)</Label>
                    <Textarea 
                      id="invite-message"
                      rows={3}
                      placeholder="Add a personal message to your invitation..."
                      value={inviteForm.message}
                      onChange={(e) => setInviteForm({...inviteForm, message: e.target.value})}
                    />
                  </div>

                  <div>
                    <Label>Permissions</Label>
                    <div className="mt-2 space-y-2">
                      {[
                        { id: 'milestone_reporting', label: 'Milestone Reporting' },
                        { id: 'contractor_management', label: 'Contractor Management' },
                        { id: 'progress_updates', label: 'Progress Updates' },
                        { id: 'quality_control', label: 'Quality Control' },
                        { id: 'budget_monitoring', label: 'Budget Monitoring' }
                      ].map((permission) => (
                        <div key={permission.id} className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            id={permission.id}
                            checked={inviteForm.permissions.includes(permission.id)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setInviteForm({
                                  ...inviteForm, 
                                  permissions: [...inviteForm.permissions, permission.id]
                                })
                              } else {
                                setInviteForm({
                                  ...inviteForm,
                                  permissions: inviteForm.permissions.filter(p => p !== permission.id)
                                })
                              }
                            }}
                            className="rounded border-gray-300"
                          />
                          <label htmlFor={permission.id} className="text-sm">
                            {permission.label}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsInviteModalOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleInviteNew}>
                    <Send className="h-4 w-4 mr-2" />
                    Send Invitation
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </CardContent>
      </Card>

      {/* Available Property Managers */}
      <Card>
        <CardHeader>
          <CardTitle>Available Property Managers</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredManagers.map((manager) => (
              <Card key={manager.id} className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                        <Building2 className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <CardTitle className="text-base">{manager.name}</CardTitle>
                        <p className="text-sm text-muted-foreground flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {manager.location}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="text-sm font-medium">{manager.rating}</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="space-y-3">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {manager.experience}
                      </div>
                      <div>
                        {manager.projectsCompleted} projects
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-1">
                      {manager.specialties.map((specialty) => (
                        <Badge key={specialty} variant="outline" className="text-xs">
                          {specialty}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex gap-2 pt-2">
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleInviteExisting(manager)}
                        className="flex-1"
                      >
                        <Mail className="h-3 w-3 mr-1" />
                        Invite
                      </Button>
                      <Button 
                        size="sm"
                        onClick={() => handleSelectManager(manager)}
                        className="flex-1"
                        disabled={selectedManagers.some(m => m.id === manager.id)}
                      >
                        <UserCheck className="h-3 w-3 mr-1" />
                        {selectedManagers.some(m => m.id === manager.id) ? 'Selected' : 'Select'}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredManagers.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <Users className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>No property managers found matching your search criteria.</p>
              <p className="text-sm">Try adjusting your search or invite a new property manager.</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Selected Managers */}
      {selectedManagers.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Selected Team Members</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {selectedManagers.map((manager) => (
                <div key={manager.id} className="flex items-center justify-between p-3 border rounded-lg bg-green-50 border-green-200">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <UserCheck className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <div className="font-medium">{manager.name}</div>
                      <div className="text-sm text-muted-foreground">{manager.email}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className="bg-green-600 text-white">Assigned</Badge>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => handleRemoveManager(manager.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Invitation Status */}
      {invitations.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Invitation Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {invitations.map((invitation) => (
                <div key={invitation.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <Mail className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <div className="font-medium">{invitation.name}</div>
                      <div className="text-sm text-muted-foreground">{invitation.email}</div>
                      <div className="text-xs text-muted-foreground">
                        Invited: {invitation.invitedAt.toLocaleDateString()} • 
                        Expires: {invitation.expiresAt.toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <InvitationStatusBadge status={invitation.status} />
                    {invitation.status === 'pending' && (
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => resendInvitation(invitation.id)}
                      >
                        Resend
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Summary */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="pt-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h4 className="font-medium">Team Summary</h4>
              <p className="text-sm text-muted-foreground">
                {selectedManagers.length} property manager(s) selected, {invitations.filter(inv => inv.status === 'pending').length} invitation(s) pending
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}