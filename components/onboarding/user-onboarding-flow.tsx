"use client"

import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Textarea } from "@/components/ui/textarea"
import { 
  CheckCircle, 
  Circle, 
  Mail, 
  Shield, 
  User, 
  Building, 
  FileText, 
  ArrowRight, 
  ArrowLeft,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react'
import { UserRole, OnboardingFlow } from '@/lib/admin-types'

interface UserOnboardingFlowProps {
  userRole: UserRole
  userId: string
  currentStep?: number
  onComplete: (stepData: any) => void
  onStepChange: (step: number, data: any) => void
}

// Mock onboarding flow data
const mockOnboardingFlow: OnboardingFlow = {
  id: "flow_001",
  userId: "user_001",
  role: "investor",
  currentStep: 1,
  totalSteps: 4,
  steps: [
    { stepNumber: 1, stepName: "Email Verification", stepType: "email_verification", status: "pending" },
    { stepNumber: 2, stepName: "Basic Information", stepType: "basic_info", status: "pending" },
    { stepNumber: 3, stepName: "KYC Verification", stepType: "kyc_verification", status: "pending" },
    { stepNumber: 4, stepName: "Role Setup", stepType: "role_setup", status: "pending" }
  ],
  status: "in_progress",
  startedAt: new Date()
}

export default function UserOnboardingFlow({
  userRole,
  userId,
  currentStep = 1,
  onComplete,
  onStepChange
}: UserOnboardingFlowProps) {
  const [step, setStep] = useState(currentStep)
  const [isLoading, setIsLoading] = useState(false)
  const [stepData, setStepData] = useState<any>({})
  const [errors, setErrors] = useState<Record<string, string>>({})

  // Step 1: Email Verification
  const [emailVerificationCode, setEmailVerificationCode] = useState('')

  // Step 2: Basic Information
  const [basicInfo, setBasicInfo] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    address: {
      line1: '',
      line2: '',
      city: '',
      state: '',
      postalCode: '',
      country: 'AU'
    }
  })

  // Step 3: KYC Verification (handled by KYCVerificationComponent)
  const [kycCompleted, setKycCompleted] = useState(false)

  // Step 4: Role-specific setup
  const [roleSetup, setRoleSetup] = useState<any>({})

  const totalSteps = 4
  const progressPercentage = (step / totalSteps) * 100

  const validateStep = (stepNumber: number): boolean => {
    const newErrors: Record<string, string> = {}

    switch (stepNumber) {
      case 1:
        if (!emailVerificationCode || emailVerificationCode.length !== 6) {
          newErrors.emailVerificationCode = 'Please enter a valid 6-digit verification code'
        }
        break
      case 2:
        if (!basicInfo.firstName.trim()) newErrors.firstName = 'First name is required'
        if (!basicInfo.lastName.trim()) newErrors.lastName = 'Last name is required'
        if (!basicInfo.phone.trim()) newErrors.phone = 'Phone number is required'
        if (!basicInfo.address.line1.trim()) newErrors.line1 = 'Address is required'
        if (!basicInfo.address.city.trim()) newErrors.city = 'City is required'
        if (!basicInfo.address.state.trim()) newErrors.state = 'State is required'
        if (!basicInfo.address.postalCode.trim()) newErrors.postalCode = 'Postal code is required'
        break
      case 3:
        if (!kycCompleted) {
          newErrors.kyc = 'KYC verification must be completed'
        }
        break
      case 4:
        // Role-specific validation
        if (userRole === 'developer') {
          if (!roleSetup.companyName?.trim()) newErrors.companyName = 'Company name is required'
          if (!roleSetup.businessRegistrationNumber?.trim()) newErrors.businessRegistrationNumber = 'Business registration number is required'
        }
        if (userRole === 'investor') {
          if (!roleSetup.investorType) newErrors.investorType = 'Investor type is required'
          if (!roleSetup.riskTolerance) newErrors.riskTolerance = 'Risk tolerance is required'
        }
        if (userRole === 'property_manager') {
          if (!roleSetup.managementLicense?.trim()) newErrors.managementLicense = 'Management license is required'
        }
        break
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = async () => {
    if (!validateStep(step)) return

    setIsLoading(true)
    try {
      const currentStepData = {
        step,
        data: step === 1 ? { emailVerificationCode } :
              step === 2 ? basicInfo :
              step === 3 ? { kycCompleted } :
              roleSetup
      }

      await onStepChange(step, currentStepData)
      
      if (step < totalSteps) {
        setStep(step + 1)
      } else {
        // Complete onboarding
        await onComplete({
          userId,
          role: userRole,
          emailVerificationCode,
          basicInfo,
          kycCompleted,
          roleSetup
        })
      }
    } catch (error) {
      console.error('Failed to proceed to next step:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handlePrevious = () => {
    if (step > 1) {
      setStep(step - 1)
    }
  }

  const getStepIcon = (stepNumber: number) => {
    if (stepNumber < step) return CheckCircle2
    if (stepNumber === step) return Circle
    return Circle
  }

  const getStepStatus = (stepNumber: number) => {
    if (stepNumber < step) return 'completed'
    if (stepNumber === step) return 'current'
    return 'upcoming'
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Welcome to Luxivana</h2>
        <p className="text-muted-foreground">
          Complete your {userRole.replace('_', ' ')} onboarding to get started
        </p>
      </div>

      {/* Progress Indicator */}
      <Card>
        <CardContent className="p-6">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Progress</span>
              <span className="text-sm text-muted-foreground">
                Step {step} of {totalSteps}
              </span>
            </div>
            <Progress value={progressPercentage} className="w-full" />
            
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((stepNumber) => {
                const StepIcon = getStepIcon(stepNumber)
                const status = getStepStatus(stepNumber)
                
                return (
                  <div
                    key={stepNumber}
                    className={`flex flex-col items-center space-y-2 ${
                      status === 'current' ? 'text-primary' : 
                      status === 'completed' ? 'text-green-600' : 'text-muted-foreground'
                    }`}
                  >
                    <StepIcon className="h-6 w-6" />
                    <div className="text-xs text-center">
                      {stepNumber === 1 && 'Email'}
                      {stepNumber === 2 && 'Info'}
                      {stepNumber === 3 && 'KYC'}
                      {stepNumber === 4 && 'Setup'}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Step Content */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            {step === 1 && <Mail className="h-5 w-5" />}
            {step === 2 && <User className="h-5 w-5" />}
            {step === 3 && <Shield className="h-5 w-5" />}
            {step === 4 && <Building className="h-5 w-5" />}
            <span>
              {step === 1 && 'Verify Your Email'}
              {step === 2 && 'Basic Information'}
              {step === 3 && 'Identity Verification'}
              {step === 4 && 'Role Setup'}
            </span>
          </CardTitle>
          <CardDescription>
            {step === 1 && 'Enter the verification code sent to your email address'}
            {step === 2 && 'Tell us about yourself and your contact information'}
            {step === 3 && 'Complete identity verification with Stripe Identity'}
            {step === 4 && `Set up your ${userRole.replace('_', ' ')} profile`}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Step 1: Email Verification */}
          {step === 1 && (
            <div className="space-y-4">
              <Alert>
                <Mail className="h-4 w-4" />
                <AlertDescription>
                  We've sent a 6-digit verification code to your email address. Please enter it below.
                </AlertDescription>
              </Alert>
              
              <div className="space-y-2">
                <Label htmlFor="verificationCode">Verification Code</Label>
                <Input
                  id="verificationCode"
                  type="text"
                  maxLength={6}
                  value={emailVerificationCode}
                  onChange={(e) => setEmailVerificationCode(e.target.value.replace(/\D/g, ''))}
                  placeholder="Enter 6-digit code"
                  className={errors.emailVerificationCode ? 'border-red-500' : ''}
                />
                {errors.emailVerificationCode && (
                  <p className="text-sm text-red-600">{errors.emailVerificationCode}</p>
                )}
              </div>

              <Button variant="outline" className="w-full">
                Resend Verification Code
              </Button>
            </div>
          )}

          {/* Step 2: Basic Information */}
          {step === 2 && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input
                    id="firstName"
                    value={basicInfo.firstName}
                    onChange={(e) => setBasicInfo({ ...basicInfo, firstName: e.target.value })}
                    className={errors.firstName ? 'border-red-500' : ''}
                  />
                  {errors.firstName && (
                    <p className="text-sm text-red-600">{errors.firstName}</p>
                  )}
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input
                    id="lastName"
                    value={basicInfo.lastName}
                    onChange={(e) => setBasicInfo({ ...basicInfo, lastName: e.target.value })}
                    className={errors.lastName ? 'border-red-500' : ''}
                  />
                  {errors.lastName && (
                    <p className="text-sm text-red-600">{errors.lastName}</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={basicInfo.phone}
                  onChange={(e) => setBasicInfo({ ...basicInfo, phone: e.target.value })}
                  placeholder="+61 4XX XXX XXX"
                  className={errors.phone ? 'border-red-500' : ''}
                />
                {errors.phone && (
                  <p className="text-sm text-red-600">{errors.phone}</p>
                )}
              </div>

              <div className="space-y-4">
                <Label>Address</Label>
                <div className="space-y-2">
                  <Input
                    placeholder="Street address"
                    value={basicInfo.address.line1}
                    onChange={(e) => setBasicInfo({ 
                      ...basicInfo, 
                      address: { ...basicInfo.address, line1: e.target.value }
                    })}
                    className={errors.line1 ? 'border-red-500' : ''}
                  />
                  {errors.line1 && (
                    <p className="text-sm text-red-600">{errors.line1}</p>
                  )}
                  
                  <Input
                    placeholder="Apartment, suite, etc. (optional)"
                    value={basicInfo.address.line2}
                    onChange={(e) => setBasicInfo({ 
                      ...basicInfo, 
                      address: { ...basicInfo.address, line2: e.target.value }
                    })}
                  />
                  
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <Input
                        placeholder="City"
                        value={basicInfo.address.city}
                        onChange={(e) => setBasicInfo({ 
                          ...basicInfo, 
                          address: { ...basicInfo.address, city: e.target.value }
                        })}
                        className={errors.city ? 'border-red-500' : ''}
                      />
                      {errors.city && (
                        <p className="text-xs text-red-600">{errors.city}</p>
                      )}
                    </div>
                    
                    <div>
                      <Select
                        value={basicInfo.address.state}
                        onValueChange={(value) => setBasicInfo({ 
                          ...basicInfo, 
                          address: { ...basicInfo.address, state: value }
                        })}
                      >
                        <SelectTrigger className={errors.state ? 'border-red-500' : ''}>
                          <SelectValue placeholder="State" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="NSW">NSW</SelectItem>
                          <SelectItem value="VIC">VIC</SelectItem>
                          <SelectItem value="QLD">QLD</SelectItem>
                          <SelectItem value="WA">WA</SelectItem>
                          <SelectItem value="SA">SA</SelectItem>
                          <SelectItem value="TAS">TAS</SelectItem>
                          <SelectItem value="ACT">ACT</SelectItem>
                          <SelectItem value="NT">NT</SelectItem>
                        </SelectContent>
                      </Select>
                      {errors.state && (
                        <p className="text-xs text-red-600">{errors.state}</p>
                      )}
                    </div>
                    
                    <div>
                      <Input
                        placeholder="Postcode"
                        value={basicInfo.address.postalCode}
                        onChange={(e) => setBasicInfo({ 
                          ...basicInfo, 
                          address: { ...basicInfo.address, postalCode: e.target.value }
                        })}
                        className={errors.postalCode ? 'border-red-500' : ''}
                      />
                      {errors.postalCode && (
                        <p className="text-xs text-red-600">{errors.postalCode}</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: KYC Verification */}
          {step === 3 && (
            <div className="space-y-4">
              <Alert>
                <Shield className="h-4 w-4" />
                <AlertDescription>
                  Identity verification is required to comply with financial regulations and ensure platform security.
                </AlertDescription>
              </Alert>

              <div className="border rounded-lg p-4 space-y-4">
                <div className="flex items-center space-x-2">
                  <Shield className="h-5 w-5 text-blue-600" />
                  <h3 className="font-medium">Stripe Identity Verification</h3>
                </div>
                
                <p className="text-sm text-muted-foreground">
                  {userRole === 'developer' 
                    ? 'As a developer, you\'ll need to complete business verification including company documents and director identification.'
                    : 'Complete identity verification with government-issued ID and selfie verification.'
                  }
                </p>

                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm">Government-issued ID</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm">Selfie verification</span>
                  </div>
                  {userRole === 'developer' && (
                    <>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span className="text-sm">Business registration documents</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span className="text-sm">Director identification</span>
                      </div>
                    </>
                  )}
                </div>

                <Button 
                  className="w-full" 
                  onClick={() => setKycCompleted(true)}
                  disabled={kycCompleted}
                >
                  {kycCompleted ? (
                    <>
                      <CheckCircle className="mr-2 h-4 w-4" />
                      Verification Completed
                    </>
                  ) : (
                    <>
                      <Shield className="mr-2 h-4 w-4" />
                      Start Identity Verification
                    </>
                  )}
                </Button>
              </div>

              {errors.kyc && (
                <p className="text-sm text-red-600">{errors.kyc}</p>
              )}
            </div>
          )}

          {/* Step 4: Role Setup */}
          {step === 4 && (
            <div className="space-y-4">
              {userRole === 'developer' && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="companyName">Company Name</Label>
                    <Input
                      id="companyName"
                      value={roleSetup.companyName || ''}
                      onChange={(e) => setRoleSetup({ ...roleSetup, companyName: e.target.value })}
                      className={errors.companyName ? 'border-red-500' : ''}
                    />
                    {errors.companyName && (
                      <p className="text-sm text-red-600">{errors.companyName}</p>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="businessRegistrationNumber">Business Registration Number</Label>
                    <Input
                      id="businessRegistrationNumber"
                      value={roleSetup.businessRegistrationNumber || ''}
                      onChange={(e) => setRoleSetup({ ...roleSetup, businessRegistrationNumber: e.target.value })}
                      placeholder="ACN, ABN, etc."
                      className={errors.businessRegistrationNumber ? 'border-red-500' : ''}
                    />
                    {errors.businessRegistrationNumber && (
                      <p className="text-sm text-red-600">{errors.businessRegistrationNumber}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="industry">Industry</Label>
                    <Select
                      value={roleSetup.industry || ''}
                      onValueChange={(value) => setRoleSetup({ ...roleSetup, industry: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select industry" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="residential_development">Residential Development</SelectItem>
                        <SelectItem value="commercial_development">Commercial Development</SelectItem>
                        <SelectItem value="mixed_use_development">Mixed-Use Development</SelectItem>
                        <SelectItem value="construction">Construction</SelectItem>
                        <SelectItem value="property_investment">Property Investment</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}

              {userRole === 'investor' && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Investor Type</Label>
                    <Select
                      value={roleSetup.investorType || ''}
                      onValueChange={(value) => setRoleSetup({ ...roleSetup, investorType: value })}
                    >
                      <SelectTrigger className={errors.investorType ? 'border-red-500' : ''}>
                        <SelectValue placeholder="Select investor type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="individual">Individual Investor</SelectItem>
                        <SelectItem value="accredited">Accredited Investor</SelectItem>
                        <SelectItem value="institutional">Institutional Investor</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.investorType && (
                      <p className="text-sm text-red-600">{errors.investorType}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label>Risk Tolerance</Label>
                    <Select
                      value={roleSetup.riskTolerance || ''}
                      onValueChange={(value) => setRoleSetup({ ...roleSetup, riskTolerance: value })}
                    >
                      <SelectTrigger className={errors.riskTolerance ? 'border-red-500' : ''}>
                        <SelectValue placeholder="Select risk tolerance" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="conservative">Conservative</SelectItem>
                        <SelectItem value="moderate">Moderate</SelectItem>
                        <SelectItem value="aggressive">Aggressive</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.riskTolerance && (
                      <p className="text-sm text-red-600">{errors.riskTolerance}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="investmentCapacity">Investment Capacity (AUD)</Label>
                    <Input
                      id="investmentCapacity"
                      type="number"
                      value={roleSetup.investmentCapacity || ''}
                      onChange={(e) => setRoleSetup({ ...roleSetup, investmentCapacity: e.target.value })}
                      placeholder="50000"
                    />
                  </div>

                  {/* Fee Education Section */}
                  <Card className="bg-blue-50 border-blue-200">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Shield className="h-5 w-5 text-blue-600" />
                        Understanding Investment Fees
                      </CardTitle>
                      <CardDescription className="text-blue-700">
                        Learn about our transparent fee structure before you invest
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="grid grid-cols-2 gap-3">
                        <div className="p-2 bg-white rounded text-sm">
                          <div className="font-medium text-blue-800">Platform Fee</div>
                          <div className="text-blue-600">1.5% one-time</div>
                        </div>
                        <div className="p-2 bg-white rounded text-sm">
                          <div className="font-medium text-blue-800">Management Fee</div>
                          <div className="text-blue-600">1.0% annually</div>
                        </div>
                        <div className="p-2 bg-white rounded text-sm">
                          <div className="font-medium text-blue-800">Performance Fee</div>
                          <div className="text-blue-600">15% of profits above 8%</div>
                        </div>
                        <div className="p-2 bg-white rounded text-sm">
                          <div className="font-medium text-blue-800">Processing Fee</div>
                          <div className="text-blue-600">2.9% of payment</div>
                        </div>
                      </div>
                      <Alert className="bg-green-50 border-green-200">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <AlertDescription className="text-green-800 text-sm">
                          <strong>No hidden fees guaranteed.</strong> All costs are disclosed upfront with no surprise charges.
                        </AlertDescription>
                      </Alert>
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="fee-understanding" 
                          checked={roleSetup.feeUnderstanding || false}
                          onCheckedChange={(checked) => setRoleSetup({ ...roleSetup, feeUnderstanding: checked as boolean })}
                        />
                        <label htmlFor="fee-understanding" className="text-sm text-blue-800">
                          I understand the fee structure and want to learn more about investment opportunities
                        </label>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}

              {userRole === 'property_manager' && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="managementLicense">Management License</Label>
                    <Input
                      id="managementLicense"
                      value={roleSetup.managementLicense || ''}
                      onChange={(e) => setRoleSetup({ ...roleSetup, managementLicense: e.target.value })}
                      placeholder="License number"
                      className={errors.managementLicense ? 'border-red-500' : ''}
                    />
                    {errors.managementLicense && (
                      <p className="text-sm text-red-600">{errors.managementLicense}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="experience">Years of Experience</Label>
                    <Input
                      id="experience"
                      type="number"
                      value={roleSetup.experience || ''}
                      onChange={(e) => setRoleSetup({ ...roleSetup, experience: e.target.value })}
                      placeholder="5"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="specializations">Specializations</Label>
                    <Textarea
                      id="specializations"
                      value={roleSetup.specializations || ''}
                      onChange={(e) => setRoleSetup({ ...roleSetup, specializations: e.target.value })}
                      placeholder="Residential property management, commercial leasing, etc."
                      rows={3}
                    />
                  </div>
                </div>
              )}

              {userRole === 'admin' && (
                <div className="space-y-4">
                  <Alert>
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription>
                      Admin accounts require additional approval and verification. Your account will be reviewed by our team.
                    </AlertDescription>
                  </Alert>
                  
                  <div className="space-y-2">
                    <Label htmlFor="adminReason">Reason for Admin Access</Label>
                    <Textarea
                      id="adminReason"
                      value={roleSetup.adminReason || ''}
                      onChange={(e) => setRoleSetup({ ...roleSetup, adminReason: e.target.value })}
                      placeholder="Explain why you need admin access..."
                      rows={3}
                    />
                  </div>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex justify-between">
        <Button
          variant="outline"
          onClick={handlePrevious}
          disabled={step === 1 || isLoading}
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Previous
        </Button>

        <Button
          onClick={handleNext}
          disabled={isLoading}
        >
          {isLoading ? (
            'Processing...'
          ) : step === totalSteps ? (
            'Complete Onboarding'
          ) : (
            <>
              Next
              <ArrowRight className="ml-2 h-4 w-4" />
            </>
          )}
        </Button>
      </div>
    </div>
  )
}