"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Checkbox } from "@/components/ui/checkbox"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { 
  Building2, 
  MapPin, 
  DollarSign, 
  Calendar, 
  FileText, 
  Users,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  Shield,
  Gavel,
  PenTool,
  Lock,
  Eye,
  Download
} from "lucide-react"
import type { Project, DeveloperProfile } from "@/lib/phase2-types"

interface ProjectCreateFormProps {
  onSubmit: (project: Partial<Project>) => void
  onCancel: () => void
  developer: DeveloperProfile
}

type FormStep = 'basics' | 'location' | 'funding' | 'financials' | 'terms' | 'review' | 'agreement'

export function ProjectCreateForm({ onSubmit, onCancel, developer }: ProjectCreateFormProps) {
  const [currentStep, setCurrentStep] = useState<FormStep>('basics')
  const [agreedToTerms, setAgreedToTerms] = useState(false)
  const [agreedToLegalCompliance, setAgreedToLegalCompliance] = useState(false)
  const [agreedToFeeStructure, setAgreedToFeeStructure] = useState(false)
  const [digitalSignature, setDigitalSignature] = useState('')
  const [signatureDate, setSignatureDate] = useState('')
  
  const [formData, setFormData] = useState<Partial<Project>>({
    developerId: developer?.id,
    developer: developer,
    status: 'draft',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    viewCount: 0,
    favoriteCount: 0,
    isReadyForInvestment: false
  })

  // Safety check for developer
  if (!developer) {
    return <div>Error: Developer information not found</div>
  }

  // Auto-populate signature date when reaching agreement step
  useEffect(() => {
    if (currentStep === 'agreement' && !signatureDate) {
      const now = new Date()
      const formattedDate = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 16)
      setSignatureDate(formattedDate)
    }
  }, [currentStep, signatureDate])

  const steps: { id: FormStep; title: string; icon: React.ReactNode }[] = [
    { id: 'basics', title: 'Project Basics', icon: <Building2 className="h-4 w-4" /> },
    { id: 'location', title: 'Location', icon: <MapPin className="h-4 w-4" /> },
    { id: 'funding', title: 'Funding Structure', icon: <DollarSign className="h-4 w-4" /> },
    { id: 'financials', title: 'Financial Projections', icon: <TrendingUp className="h-4 w-4" /> },
    { id: 'terms', title: 'Investment Terms', icon: <FileText className="h-4 w-4" /> },
    { id: 'review', title: 'Review & Submit', icon: <CheckCircle2 className="h-4 w-4" /> },
    { id: 'agreement', title: 'Terms & Agreement', icon: <Gavel className="h-4 w-4" /> }
  ]

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
      updatedAt: new Date().toISOString()
    }))
  }

  const updateNestedFormData = (parentField: string, field: string, value: any) => {
    setFormData(prev => {
      const existingParent = (prev as any)[parentField] || {}
      return {
        ...prev,
        [parentField]: {
          ...existingParent,
          [field]: value
        },
        updatedAt: new Date().toISOString()
      }
    })
  }

  const nextStep = () => {
    const currentIndex = steps.findIndex(step => step.id === currentStep)
    if (currentIndex < steps.length - 1) {
      setCurrentStep(steps[currentIndex + 1].id)
    }
  }

  const prevStep = () => {
    const currentIndex = steps.findIndex(step => step.id === currentStep)
    if (currentIndex > 0) {
      setCurrentStep(steps[currentIndex - 1].id)
    }
  }

  const handleSubmit = () => {
    // Generate a unique ID for the project
    const projectId = `proj_${Date.now().toString().slice(-6)}`
    
    const completeProject: Partial<Project> = {
      ...formData,
      id: projectId,
      status: 'pending_approval', // Changed from 'draft' to 'pending_approval'
      timeline: {
        phases: [],
        keyDates: []
      },
      // Add legal agreement data
      legalAgreement: {
        agreedToTerms: true,
        agreedToLegalCompliance: true,
        agreedToFeeStructure: true,
        digitalSignature: digitalSignature,
        signatureDate: signatureDate,
        agreementVersion: "1.0",
        submittedAt: new Date().toISOString(),
        ipAddress: "127.0.0.1" // In real app, get actual IP
      }
    }
    
    onSubmit(completeProject)
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 'basics':
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="title">Project Title *</Label>
              <Input
                id="title"
                value={formData.title || ''}
                onChange={(e) => updateFormData('title', e.target.value)}
                placeholder="Enter project title"
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="description">Project Description *</Label>
              <Textarea
                id="description"
                value={formData.description || ''}
                onChange={(e) => updateFormData('description', e.target.value)}
                placeholder="Provide a detailed description of your project"
                className="mt-1 min-h-[100px]"
              />
            </div>

            <div>
              <Label htmlFor="type">Project Type *</Label>
              <Select 
                value={formData.type || ''} 
                onValueChange={(value) => updateFormData('type', value)}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select project type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="residential">Residential</SelectItem>
                  <SelectItem value="commercial">Commercial</SelectItem>
                  <SelectItem value="mixed_use">Mixed Use</SelectItem>
                  <SelectItem value="hospitality">Hospitality</SelectItem>
                  <SelectItem value="industrial">Industrial</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="projectSize">Project Size</Label>
                <Input
                  id="projectSize"
                  value={formData.basics?.projectSize || ''}
                  onChange={(e) => updateNestedFormData('basics', 'projectSize', e.target.value)}
                  placeholder="e.g., 100,000 sq ft"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="estimatedUnits">Estimated Units</Label>
                <Input
                  id="estimatedUnits"
                  type="number"
                  value={formData.basics?.estimatedUnits || ''}
                  onChange={(e) => updateNestedFormData('basics', 'estimatedUnits', parseInt(e.target.value) || 0)}
                  placeholder="Number of units"
                  className="mt-1"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="expectedCompletion">Expected Completion Date</Label>
              <Input
                id="expectedCompletion"
                type="date"
                value={formData.basics?.expectedCompletion || ''}
                onChange={(e) => updateNestedFormData('basics', 'expectedCompletion', e.target.value)}
                className="mt-1"
              />
            </div>
          </div>
        )

      case 'location':
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="address">Street Address *</Label>
              <Input
                id="address"
                value={formData.location?.address || ''}
                onChange={(e) => updateNestedFormData('location', 'address', e.target.value)}
                placeholder="Enter street address"
                className="mt-1"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="city">City *</Label>
                <Input
                  id="city"
                  value={formData.location?.city || ''}
                  onChange={(e) => updateNestedFormData('location', 'city', e.target.value)}
                  placeholder="City"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="state">State *</Label>
                <Input
                  id="state"
                  value={formData.location?.state || ''}
                  onChange={(e) => updateNestedFormData('location', 'state', e.target.value)}
                  placeholder="State"
                  className="mt-1"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="zipCode">ZIP Code</Label>
                <Input
                  id="zipCode"
                  value={formData.location?.zipCode || ''}
                  onChange={(e) => updateNestedFormData('location', 'zipCode', e.target.value)}
                  placeholder="ZIP Code"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="country">Country *</Label>
                <Input
                  id="country"
                  value={formData.location?.country || 'United States'}
                  onChange={(e) => updateNestedFormData('location', 'country', e.target.value)}
                  placeholder="Country"
                  className="mt-1"
                />
              </div>
            </div>
          </div>
        )

      case 'funding':
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="totalProjectCost">Total Project Cost * ($)</Label>
              <Input
                id="totalProjectCost"
                type="number"
                value={formData.fundingStructure?.totalProjectCost || ''}
                onChange={(e) => updateNestedFormData('fundingStructure', 'totalProjectCost', parseInt(e.target.value) || 0)}
                placeholder="e.g., 50000000"
                className="mt-1"
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label htmlFor="developerEquityPct">Developer Equity (%)</Label>
                <Input
                  id="developerEquityPct"
                  type="number"
                  max="100"
                  value={formData.fundingStructure?.developerEquityPct || ''}
                  onChange={(e) => updateNestedFormData('fundingStructure', 'developerEquityPct', parseInt(e.target.value) || 0)}
                  placeholder="e.g., 25"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="bankFinancingPct">Bank Financing (%)</Label>
                <Input
                  id="bankFinancingPct"
                  type="number"
                  max="100"
                  value={formData.fundingStructure?.bankFinancingPct || ''}
                  onChange={(e) => updateNestedFormData('fundingStructure', 'bankFinancingPct', parseInt(e.target.value) || 0)}
                  placeholder="e.g., 60"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="externalCapitalPct">External Capital (%)</Label>
                <Input
                  id="externalCapitalPct"
                  type="number"
                  max="100"
                  value={formData.fundingStructure?.externalCapitalPct || ''}
                  onChange={(e) => updateNestedFormData('fundingStructure', 'externalCapitalPct', parseInt(e.target.value) || 0)}
                  placeholder="e.g., 15"
                  className="mt-1"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="totalRaiseTarget">Total Raise Target * ($)</Label>
                <Input
                  id="totalRaiseTarget"
                  type="number"
                  value={formData.fundingStructure?.totalRaiseTarget || ''}
                  onChange={(e) => updateNestedFormData('fundingStructure', 'totalRaiseTarget', parseInt(e.target.value) || 0)}
                  placeholder="e.g., 7500000"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="fundingDeadline">Funding Deadline</Label>
                <Input
                  id="fundingDeadline"
                  type="date"
                  value={formData.fundingStructure?.fundingDeadline || ''}
                  onChange={(e) => updateNestedFormData('fundingStructure', 'fundingDeadline', e.target.value)}
                  className="mt-1"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="minInvestment">Minimum Investment ($)</Label>
                <Input
                  id="minInvestment"
                  type="number"
                  value={formData.fundingStructure?.minInvestment || ''}
                  onChange={(e) => updateNestedFormData('fundingStructure', 'minInvestment', parseInt(e.target.value) || 0)}
                  placeholder="e.g., 100000"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="maxInvestment">Maximum Investment ($)</Label>
                <Input
                  id="maxInvestment"
                  type="number"
                  value={formData.fundingStructure?.maxInvestment || ''}
                  onChange={(e) => updateNestedFormData('fundingStructure', 'maxInvestment', parseInt(e.target.value) || 0)}
                  placeholder="e.g., 2000000"
                  className="mt-1"
                />
              </div>
            </div>
          </div>
        )

      case 'financials':
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-lg font-medium">Estimated Costs</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="landAcquisition">Land Acquisition ($)</Label>
                  <Input
                    id="landAcquisition"
                    type="number"
                    value={formData.financials?.estimatedCosts?.landAcquisition || ''}
                    onChange={(e) => updateNestedFormData('financials', 'estimatedCosts', {
                      ...formData.financials?.estimatedCosts,
                      landAcquisition: parseInt(e.target.value) || 0
                    })}
                    placeholder="e.g., 15000000"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="construction">Construction ($)</Label>
                  <Input
                    id="construction"
                    type="number"
                    value={formData.financials?.estimatedCosts?.construction || ''}
                    onChange={(e) => updateNestedFormData('financials', 'estimatedCosts', {
                      ...formData.financials?.estimatedCosts,
                      construction: parseInt(e.target.value) || 0
                    })}
                    placeholder="e.g., 30000000"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="softCosts">Soft Costs ($)</Label>
                  <Input
                    id="softCosts"
                    type="number"
                    value={formData.financials?.estimatedCosts?.softCosts || ''}
                    onChange={(e) => updateNestedFormData('financials', 'estimatedCosts', {
                      ...formData.financials?.estimatedCosts,
                      softCosts: parseInt(e.target.value) || 0
                    })}
                    placeholder="e.g., 4000000"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="contingency">Contingency ($)</Label>
                  <Input
                    id="contingency"
                    type="number"
                    value={formData.financials?.estimatedCosts?.contingency || ''}
                    onChange={(e) => updateNestedFormData('financials', 'estimatedCosts', {
                      ...formData.financials?.estimatedCosts,
                      contingency: parseInt(e.target.value) || 0
                    })}
                    placeholder="e.g., 1000000"
                    className="mt-1"
                  />
                </div>
              </div>
            </div>

            <Separator />

            <div className="space-y-4">
              <h3 className="text-lg font-medium">Projected Returns</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="grossRevenue">Gross Revenue ($)</Label>
                  <Input
                    id="grossRevenue"
                    type="number"
                    value={formData.financials?.projectedReturns?.grossRevenue || ''}
                    onChange={(e) => updateNestedFormData('financials', 'projectedReturns', {
                      ...formData.financials?.projectedReturns,
                      grossRevenue: parseInt(e.target.value) || 0
                    })}
                    placeholder="e.g., 65000000"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="netRevenue">Net Revenue ($)</Label>
                  <Input
                    id="netRevenue"
                    type="number"
                    value={formData.financials?.projectedReturns?.netRevenue || ''}
                    onChange={(e) => updateNestedFormData('financials', 'projectedReturns', {
                      ...formData.financials?.projectedReturns,
                      netRevenue: parseInt(e.target.value) || 0
                    })}
                    placeholder="e.g., 58000000"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="irr">IRR (%)</Label>
                  <Input
                    id="irr"
                    type="number"
                    step="0.1"
                    value={formData.financials?.projectedReturns?.irr || ''}
                    onChange={(e) => updateNestedFormData('financials', 'projectedReturns', {
                      ...formData.financials?.projectedReturns,
                      irr: parseFloat(e.target.value) || 0
                    })}
                    placeholder="e.g., 18.5"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="moic">MOIC (Multiple)</Label>
                  <Input
                    id="moic"
                    type="number"
                    step="0.1"
                    value={formData.financials?.projectedReturns?.moic || ''}
                    onChange={(e) => updateNestedFormData('financials', 'projectedReturns', {
                      ...formData.financials?.projectedReturns,
                      moic: parseFloat(e.target.value) || 0
                    })}
                    placeholder="e.g., 2.1"
                    className="mt-1"
                  />
                </div>
              </div>
            </div>
          </div>
        )

      case 'terms':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="investmentType">Investment Type</Label>
                <Select 
                  value={formData.terms?.investmentType || ''} 
                  onValueChange={(value) => updateNestedFormData('terms', 'investmentType', value)}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select investment type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="equity">Equity</SelectItem>
                    <SelectItem value="debt">Debt</SelectItem>
                    <SelectItem value="hybrid">Hybrid</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="lockInPeriod">Lock-in Period (months)</Label>
                <Input
                  id="lockInPeriod"
                  type="number"
                  value={formData.terms?.lockInPeriod || ''}
                  onChange={(e) => updateNestedFormData('terms', 'lockInPeriod', parseInt(e.target.value) || 0)}
                  placeholder="e.g., 60"
                  className="mt-1"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="projectedHoldPeriod">Projected Hold Period (months)</Label>
                <Input
                  id="projectedHoldPeriod"
                  type="number"
                  value={formData.terms?.projectedHoldPeriod || ''}
                  onChange={(e) => updateNestedFormData('terms', 'projectedHoldPeriod', parseInt(e.target.value) || 0)}
                  placeholder="e.g., 84"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="managementFee">Management Fee (%)</Label>
                <Input
                  id="managementFee"
                  type="number"
                  step="0.1"
                  value={formData.terms?.managementFee || ''}
                  onChange={(e) => updateNestedFormData('terms', 'managementFee', parseFloat(e.target.value) || 0)}
                  placeholder="e.g., 2.0"
                  className="mt-1"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="exitStrategy">Exit Strategy</Label>
              <Textarea
                id="exitStrategy"
                value={formData.terms?.exitStrategy || ''}
                onChange={(e) => updateNestedFormData('terms', 'exitStrategy', e.target.value)}
                placeholder="Describe the planned exit strategy"
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="distributionSchedule">Distribution Schedule</Label>
              <Input
                id="distributionSchedule"
                value={formData.terms?.distributionSchedule || ''}
                onChange={(e) => updateNestedFormData('terms', 'distributionSchedule', e.target.value)}
                placeholder="e.g., Quarterly distributions"
                className="mt-1"
              />
            </div>
          </div>
        )

      case 'review':
        return (
          <div className="space-y-6">
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <div className="flex items-start">
                <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5 mr-2" />
                <div>
                  <h3 className="text-sm font-medium text-yellow-800">Review Your Project</h3>
                  <p className="text-sm text-yellow-700 mt-1">
                    Please review all information before proceeding to the legal agreement step.
                  </p>
                </div>
              </div>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="h-5 w-5" />
                  {formData.title || 'Untitled Project'}
                </CardTitle>
                <CardDescription>{formData.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium">Project Type</Label>
                    <p className="capitalize">{formData.type}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium">Location</Label>
                    <p>{formData.location?.city}, {formData.location?.state}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium">Total Project Cost</Label>
                    <p>${formData.fundingStructure?.totalProjectCost?.toLocaleString()}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium">Raise Target</Label>
                    <p>${formData.fundingStructure?.totalRaiseTarget?.toLocaleString()}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )

      case 'agreement':
        return (
          <div className="space-y-6">
            {/* Legal Notice */}
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex items-start">
                <Shield className="h-5 w-5 text-red-600 mt-0.5 mr-2" />
                <div>
                  <h3 className="text-sm font-medium text-red-800">Legal Agreement Required</h3>
                  <p className="text-sm text-red-700 mt-1">
                    You must review and agree to all terms and conditions before your project can be submitted for admin approval.
                  </p>
                </div>
              </div>
            </div>

            {/* Terms and Conditions Document */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-blue-600" />
                  Luxivana Platform Terms & Conditions
                </CardTitle>
                <CardDescription>
                  Please review the complete terms and conditions for using the Luxivana platform
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="max-h-60 overflow-y-auto p-4 bg-gray-50 rounded-lg border text-sm">
                  <h4 className="font-semibold mb-2">1. PLATFORM TERMS</h4>
                  <p className="mb-3">By submitting your project to Luxivana, you agree to the following terms and conditions governing the use of our investment platform...</p>
                  
                  <h4 className="font-semibold mb-2">2. DEVELOPER OBLIGATIONS</h4>
                  <p className="mb-3">As a developer on the Luxivana platform, you commit to:</p>
                  <ul className="list-disc pl-5 mb-3 space-y-1">
                    <li>Providing accurate and complete project information</li>
                    <li>Maintaining transparency throughout the project lifecycle</li>
                    <li>Regular project updates and milestone reporting</li>
                    <li>Compliance with all applicable laws and regulations</li>
                    <li>Proper use of investor funds as outlined in the project proposal</li>
                  </ul>

                  <h4 className="font-semibold mb-2">3. FEE STRUCTURE</h4>
                  <p className="mb-3">Luxivana charges the following fees for platform services:</p>
                  <ul className="list-disc pl-5 mb-3 space-y-1">
                    <li>Platform fee: 2.5% of total funds raised</li>
                    <li>Administrative fee: 0.5% annual management fee</li>
                    <li>Transaction processing: Standard banking fees apply</li>
                    <li>Legal and compliance: Included in platform fee</li>
                  </ul>

                  <h4 className="font-semibold mb-2">4. LEGAL COMPLIANCE</h4>
                  <p className="mb-3">You acknowledge and agree that:</p>
                  <ul className="list-disc pl-5 mb-3 space-y-1">
                    <li>All project information provided is truthful and accurate</li>
                    <li>You have proper legal authority to submit this project</li>
                    <li>The project complies with local zoning and building regulations</li>
                    <li>You will maintain appropriate insurance throughout the project</li>
                    <li>All necessary permits and approvals will be obtained</li>
                  </ul>

                  <h4 className="font-semibold mb-2">5. INVESTOR PROTECTION</h4>
                  <p className="mb-3">Luxivana maintains strict investor protection policies including:</p>
                  <ul className="list-disc pl-5 mb-3 space-y-1">
                    <li>Escrow account management for all investor funds</li>
                    <li>Third-party verification of project milestones</li>
                    <li>Regular financial auditing and reporting</li>
                    <li>Legal title protections during project completion</li>
                  </ul>

                  <h4 className="font-semibold mb-2">6. DEFAULT AND REMEDIES</h4>
                  <p className="mb-3">In case of project default or non-compliance, Luxivana reserves the right to:</p>
                  <ul className="list-disc pl-5 mb-3 space-y-1">
                    <li>Freeze project funding until issues are resolved</li>
                    <li>Engage third-party project management services</li>
                    <li>Pursue legal remedies to protect investor interests</li>
                    <li>Terminate developer access to the platform</li>
                  </ul>
                </div>
                
                <div className="flex gap-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" className="flex items-center gap-2">
                        <Eye className="w-4 h-4" />
                        View Full Document
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle>Complete Terms & Conditions</DialogTitle>
                        <DialogDescription>
                          Full legal document for Luxivana platform usage
                        </DialogDescription>
                      </DialogHeader>
                      <div className="text-sm space-y-4 py-4">
                        <p><strong>This would contain the complete legal document with all terms, conditions, liability clauses, dispute resolution procedures, etc.</strong></p>
                        <p>In a real implementation, this would be the full legal document that developers must review and sign.</p>
                      </div>
                      <DialogFooter>
                        <Button variant="outline">
                          <Download className="w-4 h-4 mr-2" />
                          Download PDF
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardContent>
            </Card>

            {/* Agreement Checkboxes */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lock className="w-5 h-5 text-orange-600" />
                  Required Agreements
                </CardTitle>
                <CardDescription>
                  You must agree to all terms before submitting your project
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  <div className="flex items-start space-x-3 p-4 border rounded-lg">
                    <Checkbox 
                      id="terms"
                      checked={agreedToTerms}
                      onCheckedChange={(checked) => setAgreedToTerms(checked as boolean)}
                    />
                    <div className="space-y-1">
                      <Label 
                        htmlFor="terms" 
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                      >
                        I agree to the Luxivana Platform Terms & Conditions
                      </Label>
                      <p className="text-xs text-muted-foreground">
                        I have read, understood, and agree to be bound by all platform terms and conditions
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3 p-4 border rounded-lg">
                    <Checkbox 
                      id="legal"
                      checked={agreedToLegalCompliance}
                      onCheckedChange={(checked) => setAgreedToLegalCompliance(checked as boolean)}
                    />
                    <div className="space-y-1">
                      <Label 
                        htmlFor="legal" 
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                      >
                        I confirm legal compliance and accuracy of all information
                      </Label>
                      <p className="text-xs text-muted-foreground">
                        I certify that all project information is accurate and that I have legal authority to submit this project
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3 p-4 border rounded-lg">
                    <Checkbox 
                      id="fees"
                      checked={agreedToFeeStructure}
                      onCheckedChange={(checked) => setAgreedToFeeStructure(checked as boolean)}
                    />
                    <div className="space-y-1">
                      <Label 
                        htmlFor="fees" 
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                      >
                        I acknowledge and accept the fee structure
                      </Label>
                      <p className="text-xs text-muted-foreground">
                        I understand and agree to pay all platform fees as outlined in the terms (2.5% platform fee + 0.5% annual management)
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Digital Signature */}
            {agreedToTerms && agreedToLegalCompliance && agreedToFeeStructure && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <PenTool className="w-5 h-5 text-green-600" />
                    Digital Signature
                  </CardTitle>
                  <CardDescription>
                    Complete your legal agreement with a digital signature
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="signature">Digital Signature *</Label>
                    <Input
                      id="signature"
                      value={digitalSignature}
                      onChange={(e) => setDigitalSignature(e.target.value)}
                      placeholder="Type your full legal name as your digital signature"
                      className="mt-1"
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      By typing your name, you are providing a legally binding digital signature
                    </p>
                  </div>

                  <div>
                    <Label htmlFor="signatureDate">Signature Date</Label>
                    <Input
                      id="signatureDate"
                      type="datetime-local"
                      value={signatureDate}
                      onChange={(e) => setSignatureDate(e.target.value)}
                      className="mt-1"
                    />
                  </div>

                  {digitalSignature && signatureDate && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-green-600" />
                        <p className="font-medium text-green-800">Agreement Completed</p>
                      </div>
                      <p className="text-sm text-green-700 mt-1">
                        Signed by: <strong>{digitalSignature}</strong> on {new Date(signatureDate).toLocaleString()}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </div>
        )

      default:
        return null
    }
  }

  const isStepValid = () => {
    switch (currentStep) {
      case 'basics':
        return formData.title && formData.description && formData.type
      case 'location':
        return formData.location?.address && formData.location?.city && formData.location?.state && formData.location?.country
      case 'funding':
        return formData.fundingStructure?.totalProjectCost && formData.fundingStructure?.totalRaiseTarget
      case 'financials':
        return true // Optional step
      case 'terms':
        return true // Optional step
      case 'review':
        return true
      case 'agreement':
        return agreedToTerms && agreedToLegalCompliance && agreedToFeeStructure && digitalSignature && signatureDate
      default:
        return false
    }
  }

  const currentStepIndex = steps.findIndex(step => step.id === currentStep)

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Create New Project</h1>
        <p className="text-gray-600">Fill out the form below to submit your project for admin review</p>
      </div>

      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div className={`flex items-center justify-center w-8 h-8 rounded-full border-2 ${
                index <= currentStepIndex 
                  ? 'bg-blue-600 border-blue-600 text-white' 
                  : 'border-gray-300 text-gray-400'
              }`}>
                {index < currentStepIndex ? (
                  <CheckCircle2 className="h-4 w-4" />
                ) : (
                  step.icon
                )}
              </div>
              <span className={`ml-2 text-sm font-medium ${
                index <= currentStepIndex ? 'text-blue-600' : 'text-gray-400'
              }`}>
                {step.title}
              </span>
              {index < steps.length - 1 && (
                <div className={`w-12 h-0.5 mx-4 ${
                  index < currentStepIndex ? 'bg-blue-600' : 'bg-gray-300'
                }`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Form Content */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {steps.find(s => s.id === currentStep)?.icon}
            {steps.find(s => s.id === currentStep)?.title}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {renderStepContent()}
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex justify-between mt-6">
        <Button 
          variant="outline" 
          onClick={currentStepIndex === 0 ? onCancel : prevStep}
          className="flex items-center gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          {currentStepIndex === 0 ? 'Cancel' : 'Previous'}
        </Button>
        
        {currentStep === 'agreement' ? (
          <Button 
            onClick={handleSubmit}
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700"
            disabled={!isStepValid()}
          >
            <CheckCircle2 className="h-4 w-4" />
            Submit for Admin Review
          </Button>
        ) : (
          <Button 
            onClick={nextStep}
            className="flex items-center gap-2"
            disabled={!isStepValid()}
          >
            Next
            <ArrowRight className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  )
}