"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardAction } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  CheckCircle, 
  XCircle, 
  Building2, 
  MapPin, 
  DollarSign, 
  Calendar,
  Users,
  FileText,
  Mail,
  AlertCircle
} from "lucide-react"

interface InvitationResponseProps {
  invitation: {
    id: string
    projectName: string
    projectDescription: string
    projectLocation: string
    projectValue: number
    projectDuration: string
    developerName: string
    developerEmail: string
    role: string
    permissions: string[]
    customMessage?: string
    invitedAt: Date
    expiresAt: Date
    [key: string]: any // Allow additional properties
  }
}

export function PropertyManagerInvitationResponse({ 
  invitation
}: InvitationResponseProps) {
  const router = useRouter()
  const [isProcessing, setIsProcessing] = useState(false)
  const [hasResponded, setHasResponded] = useState(false)
  const [response, setResponse] = useState<'accepted' | 'declined' | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [countdown, setCountdown] = useState(5)

  const handleAccept = async () => {
    setIsProcessing(true)
    setError(null)
    try {
      // API call to accept invitation
      const response = await fetch(`/api/invitations/${invitation.id}/accept`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        }
      })
      
      const data = await response.json()
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to accept invitation')
      }
      
      setResponse('accepted')
      setHasResponded(true)
      console.log('Invitation accepted successfully:', data)
      
      // Start countdown and redirect
      let count = 5
      const timer = setInterval(() => {
        count--
        setCountdown(count)
        if (count <= 0) {
          clearInterval(timer)
          router.push('/property-manager-flow')
        }
      }, 1000)
      
    } catch (error) {
      console.error('Error accepting invitation:', error)
      setError(error instanceof Error ? error.message : 'Failed to accept invitation')
    } finally {
      setIsProcessing(false)
    }
  }

  const handleDecline = async () => {
    setIsProcessing(true)
    setError(null)
    try {
      // API call to decline invitation
      const response = await fetch(`/api/invitations/${invitation.id}/decline`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        }
      })
      
      const data = await response.json()
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to decline invitation')
      }
      
      setResponse('declined')
      setHasResponded(true)
      console.log('Invitation declined successfully:', data)
    } catch (error) {
      console.error('Error declining invitation:', error)
      setError(error instanceof Error ? error.message : 'Failed to decline invitation')
    } finally {
      setIsProcessing(false)
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0
    }).format(amount)
  }

  const isExpired = new Date() > invitation.expiresAt
  const daysUntilExpiry = Math.ceil((invitation.expiresAt.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))

  if (hasResponded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
        <Card className="max-w-md w-full">
          <CardHeader className="text-center">
            <div className={`w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center ${
              response === 'accepted' ? 'bg-green-100' : 'bg-red-100'
            }`}>
              {response === 'accepted' ? (
                <CheckCircle className="w-8 h-8 text-green-600" />
              ) : (
                <XCircle className="w-8 h-8 text-red-600" />
              )}
            </div>
            <CardTitle className={response === 'accepted' ? 'text-green-700' : 'text-red-700'}>
              Invitation {response === 'accepted' ? 'Accepted' : 'Declined'}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-muted-foreground mb-4">
              {response === 'accepted' 
                ? 'You have successfully accepted the invitation to join this project. The developer will be notified and you will receive further instructions soon.'
                : 'You have declined the invitation. Thank you for your response.'
              }
            </p>
            
            {response === 'accepted' && (
              <div className="bg-blue-50 p-4 rounded-lg mb-4">
                <p className="text-sm font-medium text-blue-800 mb-2">
                  Redirecting to Property Manager Dashboard...
                </p>
                <div className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                  <span className="text-sm text-blue-600">{countdown} seconds</span>
                </div>
                <Button 
                  size="sm" 
                  className="mt-3"
                  onClick={() => router.push('/property-manager-flow')}
                >
                  Go Now
                </Button>
              </div>
            )}
            
            <div className="bg-gray-50 p-3 rounded-lg">
              <p className="text-sm font-medium">{invitation.projectName}</p>
              <p className="text-xs text-muted-foreground">{invitation.developerName}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (isExpired) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
        <Card className="max-w-md w-full">
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <XCircle className="w-8 h-8 text-gray-600" />
            </div>
            <CardTitle className="text-gray-700">Invitation Expired</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-muted-foreground mb-4">
              This invitation has expired. Please contact the developer if you are still interested in joining the project.
            </p>
            <div className="bg-gray-50 p-3 rounded-lg">
              <p className="text-sm font-medium">{invitation.projectName}</p>
              <p className="text-xs text-muted-foreground">
                <Mail className="w-3 h-3 inline mr-1" />
                {invitation.developerEmail}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Project Team Invitation</h1>
          <p className="text-muted-foreground">
            You've been invited to join a real estate development project
          </p>
        </div>

        {/* Invitation Details */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Project Overview */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="w-5 h-5" />
                {invitation.projectName}
              </CardTitle>
              <CardAction>
                <Badge variant="outline" className={daysUntilExpiry <= 2 ? 'border-red-500 text-red-600' : ''}>
                  {daysUntilExpiry > 0 ? `${daysUntilExpiry} days left` : 'Expires today'}
                </Badge>
              </CardAction>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">{invitation.projectDescription}</p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  <span>{invitation.projectLocation}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <DollarSign className="w-4 h-4 text-muted-foreground" />
                  <span>{formatCurrency(invitation.projectValue)}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span>{invitation.projectDuration}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Users className="w-4 h-4 text-muted-foreground" />
                  <span>{invitation.developerName}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Role & Permissions */}
          <Card>
            <CardHeader>
              <CardTitle>Your Role</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-sm mb-2">Position</h4>
                  <Badge className="bg-blue-100 text-blue-800">{invitation.role}</Badge>
                </div>
                
                <div>
                  <h4 className="font-medium text-sm mb-2">Responsibilities</h4>
                  <div className="space-y-1">
                    {invitation.permissions.map((permission) => (
                      <div key={permission} className="text-xs text-muted-foreground flex items-center gap-1">
                        <CheckCircle className="w-3 h-3 text-green-500" />
                        {permission.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Personal Message */}
        {invitation.customMessage && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Message from Developer
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
                <p className="text-sm italic">"{invitation.customMessage}"</p>
                <p className="text-xs text-muted-foreground mt-2">
                  - {invitation.developerName}
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Invitation Details */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Invitation Details</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
              <div>
                <span className="font-medium text-muted-foreground">Invited:</span>
                <p>{invitation.invitedAt.toLocaleDateString()}</p>
              </div>
              <div>
                <span className="font-medium text-muted-foreground">Expires:</span>
                <p>{invitation.expiresAt.toLocaleDateString()}</p>
              </div>
              <div>
                <span className="font-medium text-muted-foreground">Contact:</span>
                <p className="flex items-center gap-1">
                  <Mail className="w-3 h-3" />
                  {invitation.developerEmail}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <Card>
          <CardContent className="pt-6">
            {/* Error Display */}
            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-red-600" />
                  <p className="text-sm text-red-700">{error}</p>
                </div>
              </div>
            )}
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={handleDecline}
                disabled={isProcessing}
              >
                <XCircle className="w-4 h-4 mr-2" />
                {isProcessing && response !== 'accepted' ? 'Processing...' : 'Decline Invitation'}
              </Button>
              <Button 
                className="flex-1 bg-blue-600 hover:bg-blue-700"
                onClick={handleAccept}
                disabled={isProcessing}
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                {isProcessing && response !== 'declined' ? 'Processing...' : 'Accept Invitation'}
              </Button>
            </div>
            
            <div className="mt-4 p-3 bg-gray-50 rounded-lg">
              <p className="text-xs text-muted-foreground text-center">
                By accepting this invitation, you agree to join the project team and fulfill the responsibilities outlined above. 
                You will receive access to the project management dashboard and be able to collaborate with the development team.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

// Example usage page component
export default function InvitationPage() {
  // This would typically come from URL params or API
  const sampleInvitation = {
    id: 'inv-sample-123',
    projectName: '25 Hardy St Duplex Development',
    projectDescription: 'Premium duplex development in prime Melbourne location with dual income potential and modern design featuring sustainable building practices and high-end finishes.',
    projectLocation: '25 Hardy Street, South Yarra VIC 3141',
    projectValue: 2850000,
    projectDuration: '18 months',
    developerName: 'Premier Development Group',
    developerEmail: 'contact@premierdevelopment.com.au',
    role: 'Property Manager',
    permissions: ['milestone_reporting', 'contractor_management', 'progress_updates', 'quality_control'],
    customMessage: 'Hi there! We were impressed by your track record in residential property management and would love to have you join our team for this exciting duplex development project in South Yarra.',
    invitedAt: new Date('2025-10-08'),
    expiresAt: new Date('2025-10-30')
  }

  return (
    <PropertyManagerInvitationResponse 
      invitation={sampleInvitation}
    />
  )
}