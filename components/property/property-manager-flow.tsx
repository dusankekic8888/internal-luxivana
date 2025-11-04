"use client"

import React, { useState } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Building2, 
  Users, 
  FileCheck, 
  MapPin, 
  Calendar,
  DollarSign,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  Star,
  Shield,
  Camera,
  Wrench,
  Phone,
  Mail,
  Award,
  BarChart3,
  Home,
  Settings,
  Bell,
  Search,
  Filter,
  Download,
  Upload,
  Edit,
  Eye,
  MessageSquare,
  Calculator,
  Target,
  Zap,
  Globe
} from 'lucide-react'

interface PropertyManagerFlowProps {}

const PropertyManagerFlow: React.FC<PropertyManagerFlowProps> = () => {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    personalInfo: {
      firstName: 'Sarah',
      lastName: 'Mitchell',
      email: 'sarah.mitchell@premierdevelopment.com.au',
      phone: '+61 3 9876 5432',
      dateOfBirth: '1985-03-15',
      address: '123 Collins Street',
      city: 'Melbourne',
      state: 'Victoria',
      postcode: '3000',
      abn: '12 345 678 901',
      businessName: 'Premier Development Group - Property Management'
    },
    credentials: {
      realEstateLicense: 'REL-2023-4567',
      licenseNumber: 'REL-2023-4567',
      issueDate: '2020-01-15',
      expiryDate: '2025-01-15',
      propertyManagementCertification: true,
      bondLodgmentAuthorization: true,
      insurancePolicy: 'PI-2024-789',
      professionalIndemnity: '$2,000,000'
    },
    experience: {
      yearsExperience: '12',
      propertiesManaged: '85',
      portfolioValue: '$42.5M',
      specializations: ['Luxury Developments', 'Investment Properties', 'Commercial Projects'],
      previousRoles: 'Senior Property Manager at Elite Property Services, Project Manager at Melbourne Development Corp',
      references: [
        { name: 'James Chen', company: 'Premier Development Group', phone: '+61 3 9876 5433' },
        { name: 'David Rodriguez', company: 'Melbourne Property Investment', phone: '+61 3 9876 5434' }
      ]
    },
    services: {
      serviceTypes: ['Development Project Management', 'Investment Property Management', 'Luxury Rental Management'],
      feeStructure: 'Performance-based with base management fee',
      managementFee: '8.5%',
      leasingFee: '1 week rent',
      additionalServices: ['Investor Relations', 'Project Milestone Reporting', 'Financial Performance Analytics'],
      serviceAreas: ['Melbourne CBD', 'South Yarra', 'Toorak', 'St Kilda']
    },
    portfolio: {
      currentProperties: ['25 Hardy St Duplex (In Development)', '456 Chapel Street Townhouse', '789 Toorak Road Penthouse'],
      targetGrowth: '20 additional properties in next 12 months',
      preferredPropertyTypes: ['Luxury Developments', 'High-end Apartments', 'Investment Properties'],
      managementStyle: 'Hands-on with investor focus and milestone-driven reporting',
      tenantRetentionRate: '94%'
    }
  })

  const steps = [
    { id: 1, title: 'Account Setup', icon: Users, description: 'Personal and business information' },
    { id: 2, title: 'Credentials & Licensing', icon: Shield, description: 'Professional qualifications verification' },
    { id: 3, title: 'Experience Assessment', icon: Award, description: 'Portfolio history and expertise' },
    { id: 4, title: 'Service Configuration', icon: Settings, description: 'Fee structure and service offerings' },
    { id: 5, title: 'Portfolio Setup', icon: Building2, description: 'Current properties and targets' },
    { id: 6, title: 'Platform Integration', icon: Zap, description: 'System setup and tools access' },
    { id: 7, title: 'Client Onboarding', icon: Users, description: 'Property owner acquisition' },
    { id: 8, title: 'Operations Dashboard', icon: BarChart3, description: 'Daily management and reporting' }
  ]

  // Sample data for demonstration - 25 Hardy St Duplex Project
  const samplePropertyManager = {
    name: "Sarah Mitchell",
    role: "Senior Property Manager",
    company: "Premier Development Group",
    license: "REL-2023-4567",
    experience: "12 years",
    portfolio: "85 properties including 25 Hardy St Duplex",
    value: "$42.5M",
    rating: 4.8,
    retention: "94%",
    projects: [
      {
        id: "proj-004",
        name: "25 Hardy St Duplex",
        type: "Luxury Duplex Development",
        status: "In Progress",
        progress: 65,
        location: "Hardy St, Melbourne VIC 3000",
        totalInvestment: "$10,000,000",
        targetIRR: "30%",
        investors: 12,
        milestones: {
          completed: 4,
          total: 6,
          current: "Structural Framework"
        }
      }
    ]
  }

  const sampleProperties = [
    {
      id: 1,
      address: "25 Hardy St, Melbourne VIC 3000",
      type: "Luxury Duplex Development",
      status: "Development - 65% Complete",
      monthlyRent: "TBD - Est. $4,500/unit",
      tenancy: "Under Construction",
      investment: "$10,000,000",
      investors: 12,
      roi: "30% Target IRR",
      nextMilestone: "Interior & Utilities",
      managementFee: "$25,000/month",
      issues: 1,
      priority: "High"
    },
    {
      id: 2,
      address: "456 Chapel Street, South Yarra VIC 3141",
      type: "Townhouse",
      bedrooms: 3,
      bathrooms: 2,
      rent: "$3,500/month",
      tenant: "Active",
      leaseExpiry: "2025-06-30",
      status: "Occupied",
      condition: "Good",
      nextInspection: "2025-02-15"
    },
    {
      id: 3,
      address: "789 Toorak Road, Toorak VIC 3142",
      type: "Penthouse",
      bedrooms: 4,
      bathrooms: 3,
      rent: "$5,200/month",
      tenant: "Active",
      leaseExpiry: "2025-09-15",
      status: "Occupied",
      condition: "Excellent",
      nextInspection: "2025-03-20"
    }
  ]

  const sampleMaintenanceRequests = [
    {
      id: 1,
      property: "25 Hardy St Duplex",
      issue: "Structural framework inspection required",
      priority: "High",
      status: "Scheduled",
      requestDate: "2025-10-12",
      estimatedCost: "$2,500",
      contractor: "Melbourne Building Inspections",
      category: "Construction Milestone"
    },
    {
      id: 2,
      property: "25 Hardy St Duplex",
      issue: "Window delivery delay - alternative supplier needed",
      priority: "Medium",
      status: "In Progress",
      requestDate: "2025-10-08",
      estimatedCost: "$850",
      contractor: "Alternative Glass Solutions",
      category: "Supply Chain"
    },
    {
      id: 3,
      property: "456 Chapel Street", 
      issue: "Air conditioning service",
      priority: "Low",
      status: "Scheduled",
      requestDate: "2025-10-03",
      estimatedCost: "$280",
      contractor: "Cool Air Services",
      category: "Maintenance"
    },
    {
      id: 4,
      property: "789 Toorak Road",
      issue: "Carpet cleaning before new tenant",
      priority: "High",
      status: "Pending Quote",
      requestDate: "2025-10-06",
      estimatedCost: "$450",
      contractor: "Premium Carpet Care",
      category: "Tenant Preparation"
    }
  ]

  const sampleFinancials = {
    monthlyRentRoll: "$180,500",
    managementFees: "$15,850",
    maintenanceCosts: "$5,240",
    netIncome: "$159,410",
    occupancyRate: "94.2%",
    arrears: "$2,100",
    hardyStProjectFees: "$25,000",
    totalPortfolioValue: "$42.5M",
    developmentProjects: 1,
    activeInvestors: 12
  }

  const handleInputChange = (section: string, field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section as keyof typeof prev],
        [field]: value
      }
    }))
  }

  const handleNext = () => {
    if (currentStep < 8) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Personal Information
                </CardTitle>
                <CardDescription>
                  Enter your personal details for account creation
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">First Name</Label>
                    <Input
                      id="firstName"
                      placeholder="Sarah"
                      value={formData.personalInfo.firstName}
                      onChange={(e) => handleInputChange('personalInfo', 'firstName', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      placeholder="Mitchell"
                      value={formData.personalInfo.lastName}
                      onChange={(e) => handleInputChange('personalInfo', 'lastName', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="sarah@mitchellproperty.com.au"
                      value={formData.personalInfo.email}
                      onChange={(e) => handleInputChange('personalInfo', 'email', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      placeholder="+61 3 9xxx xxxx"
                      value={formData.personalInfo.phone}
                      onChange={(e) => handleInputChange('personalInfo', 'phone', e.target.value)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="h-5 w-5" />
                  Business Information
                </CardTitle>
                <CardDescription>
                  Property management business details
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="businessName">Business Name</Label>
                    <Input
                      id="businessName"
                      placeholder="Mitchell Property Services"
                      value={formData.personalInfo.businessName}
                      onChange={(e) => handleInputChange('personalInfo', 'businessName', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="abn">ABN</Label>
                    <Input
                      id="abn"
                      placeholder="12 345 678 901"
                      value={formData.personalInfo.abn}
                      onChange={(e) => handleInputChange('personalInfo', 'abn', e.target.value)}
                    />
                  </div>
                  <div className="md:col-span-2">
                    <Label htmlFor="address">Business Address</Label>
                    <Input
                      id="address"
                      placeholder="Suite 5, 123 Property Lane, Melbourne VIC 3000"
                      value={formData.personalInfo.address}
                      onChange={(e) => handleInputChange('personalInfo', 'address', e.target.value)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )

      case 2:
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Real Estate License
                </CardTitle>
                <CardDescription>
                  Verify your real estate license and qualifications
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="licenseNumber">License Number</Label>
                    <Input
                      id="licenseNumber"
                      placeholder="REL-2023-4567"
                      value={formData.credentials.licenseNumber}
                      onChange={(e) => handleInputChange('credentials', 'licenseNumber', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="licenseState">Issuing State</Label>
                    <Select onValueChange={(value) => handleInputChange('credentials', 'realEstateLicense', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select state" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="vic">Victoria</SelectItem>
                        <SelectItem value="nsw">New South Wales</SelectItem>
                        <SelectItem value="qld">Queensland</SelectItem>
                        <SelectItem value="wa">Western Australia</SelectItem>
                        <SelectItem value="sa">South Australia</SelectItem>
                        <SelectItem value="tas">Tasmania</SelectItem>
                        <SelectItem value="act">ACT</SelectItem>
                        <SelectItem value="nt">Northern Territory</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="issueDate">Issue Date</Label>
                    <Input
                      id="issueDate"
                      type="date"
                      value={formData.credentials.issueDate}
                      onChange={(e) => handleInputChange('credentials', 'issueDate', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="expiryDate">Expiry Date</Label>
                    <Input
                      id="expiryDate"
                      type="date"
                      value={formData.credentials.expiryDate}
                      onChange={(e) => handleInputChange('credentials', 'expiryDate', e.target.value)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileCheck className="h-5 w-5" />
                  Professional Certifications
                </CardTitle>
                <CardDescription>
                  Additional qualifications and insurance
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="pmCertification"
                      checked={formData.credentials.propertyManagementCertification}
                      onCheckedChange={(checked) => handleInputChange('credentials', 'propertyManagementCertification', checked)}
                    />
                    <Label htmlFor="pmCertification">Property Management Certification (CPP/CPM)</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="bondAuthorization"
                      checked={formData.credentials.bondLodgmentAuthorization}
                      onCheckedChange={(checked) => handleInputChange('credentials', 'bondLodgmentAuthorization', checked)}
                    />
                    <Label htmlFor="bondAuthorization">Bond Lodgment Authorization</Label>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="insurancePolicy">Professional Indemnity Insurance</Label>
                    <Input
                      id="insurancePolicy"
                      placeholder="Policy number"
                      value={formData.credentials.professionalIndemnity}
                      onChange={(e) => handleInputChange('credentials', 'professionalIndemnity', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="insuranceAmount">Coverage Amount</Label>
                    <Input
                      id="insuranceAmount"
                      placeholder="$2,000,000"
                      value={formData.credentials.insurancePolicy}
                      onChange={(e) => handleInputChange('credentials', 'insurancePolicy', e.target.value)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )

      case 3:
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5" />
                  Professional Experience
                </CardTitle>
                <CardDescription>
                  Tell us about your property management background
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="yearsExperience">Years of Experience</Label>
                    <Select onValueChange={(value) => handleInputChange('experience', 'yearsExperience', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select range" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0-1">0-1 years</SelectItem>
                        <SelectItem value="2-5">2-5 years</SelectItem>
                        <SelectItem value="6-10">6-10 years</SelectItem>
                        <SelectItem value="11-15">11-15 years</SelectItem>
                        <SelectItem value="15+">15+ years</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="propertiesManaged">Properties Currently Managed</Label>
                    <Select onValueChange={(value) => handleInputChange('experience', 'propertiesManaged', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select range" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1-10">1-10 properties</SelectItem>
                        <SelectItem value="11-25">11-25 properties</SelectItem>
                        <SelectItem value="26-50">26-50 properties</SelectItem>
                        <SelectItem value="51-100">51-100 properties</SelectItem>
                        <SelectItem value="100+">100+ properties</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="portfolioValue">Portfolio Value</Label>
                    <Select onValueChange={(value) => handleInputChange('experience', 'portfolioValue', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select range" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="under-5m">Under $5M</SelectItem>
                        <SelectItem value="5-15m">$5M - $15M</SelectItem>
                        <SelectItem value="15-50m">$15M - $50M</SelectItem>
                        <SelectItem value="50m+">$50M+</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Specializations
                </CardTitle>
                <CardDescription>
                  Select your areas of expertise
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {[
                    'Residential Properties',
                    'Commercial Properties', 
                    'Luxury Properties',
                    'Student Accommodation',
                    'Short-term Rentals',
                    'Body Corporate Management',
                    'Holiday Homes',
                    'Investment Properties',
                    'Social Housing'
                  ].map((specialization) => (
                    <div key={specialization} className="flex items-center space-x-2">
                      <Checkbox id={specialization} />
                      <Label htmlFor={specialization} className="text-sm">{specialization}</Label>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Sample Profile: Sarah Mitchell</CardTitle>
                <CardDescription>Senior Property Manager - Mitchell Property Services</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">{samplePropertyManager.experience}</div>
                    <div className="text-sm text-gray-600">Experience</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">{samplePropertyManager.portfolio}</div>
                    <div className="text-sm text-gray-600">Properties</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">{samplePropertyManager.value}</div>
                    <div className="text-sm text-gray-600">Portfolio Value</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600">{samplePropertyManager.retention}</div>
                    <div className="text-sm text-gray-600">Tenant Retention</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )

      case 4:
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5" />
                  Fee Structure
                </CardTitle>
                <CardDescription>
                  Configure your service fees and pricing model
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="managementFee">Management Fee (%)</Label>
                    <Input
                      id="managementFee"
                      placeholder="8.0"
                      value={formData.services.managementFee}
                      onChange={(e) => handleInputChange('services', 'managementFee', e.target.value)}
                    />
                    <p className="text-sm text-gray-600 mt-1">Percentage of weekly rent</p>
                  </div>
                  <div>
                    <Label htmlFor="leasingFee">Leasing Fee</Label>
                    <Select onValueChange={(value) => handleInputChange('services', 'leasingFee', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select fee structure" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1-week">1 week rent</SelectItem>
                        <SelectItem value="2-weeks">2 weeks rent</SelectItem>
                        <SelectItem value="fixed-500">Fixed $500</SelectItem>
                        <SelectItem value="fixed-750">Fixed $750</SelectItem>
                        <SelectItem value="fixed-1000">Fixed $1,000</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Service Offerings
                </CardTitle>
                <CardDescription>
                  Select the services you provide to property owners
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-base font-medium">Core Services</Label>
                    <div className="space-y-2 mt-2">
                      {[
                        'Tenant Screening & Selection',
                        'Lease Management',
                        'Rent Collection',
                        'Property Inspections',
                        'Maintenance Coordination',
                        'Financial Reporting'
                      ].map((service) => (
                        <div key={service} className="flex items-center space-x-2">
                          <Checkbox id={service} defaultChecked />
                          <Label htmlFor={service} className="text-sm">{service}</Label>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <Label className="text-base font-medium">Additional Services</Label>
                    <div className="space-y-2 mt-2">
                      {[
                        'Property Marketing',
                        'Photography Services',
                        'Bond Management',
                        'Insurance Claims',
                        'Tribunal Representation',
                        'Cleaning Coordination'
                      ].map((service) => (
                        <div key={service} className="flex items-center space-x-2">
                          <Checkbox id={service} />
                          <Label htmlFor={service} className="text-sm">{service}</Label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Service Areas
                </CardTitle>
                <CardDescription>
                  Define your geographic coverage areas
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {[
                    'Melbourne CBD',
                    'South Yarra',
                    'Toorak',
                    'Richmond',
                    'Prahran',
                    'St Kilda',
                    'Port Melbourne',
                    'Docklands',
                    'Southbank'
                  ].map((area) => (
                    <div key={area} className="flex items-center space-x-2">
                      <Checkbox id={area} />
                      <Label htmlFor={area} className="text-sm">{area}</Label>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )

      case 5:
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="h-5 w-5" />
                  Current Portfolio
                </CardTitle>
                <CardDescription>
                  Import or add your existing managed properties
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <Button variant="outline" className="flex items-center gap-2">
                      <Upload className="h-4 w-4" />
                      Import from CSV
                    </Button>
                    <Button variant="outline" className="flex items-center gap-2">
                      <Download className="h-4 w-4" />
                      Download Template
                    </Button>
                    <Button className="flex items-center gap-2">
                      <Building2 className="h-4 w-4" />
                      Add Property Manually
                    </Button>
                  </div>
                  
                  <div className="border rounded-lg overflow-hidden">
                    <div className="bg-gray-50 px-4 py-2 border-b">
                      <h4 className="font-medium">Sample Properties</h4>
                    </div>
                    <div className="divide-y">
                      {sampleProperties.map((property) => (
                        <div key={property.id} className="p-4 flex items-center justify-between">
                          <div className="flex-1">
                            <div className="font-medium">{property.address}</div>
                            <div className="text-sm text-gray-600">
                              {property.bedrooms}BR/{property.bathrooms}BA • {property.type} • {property.rent}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant={property.status === 'Occupied' ? 'default' : 'secondary'}>
                              {property.status}
                            </Badge>
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Growth Targets
                </CardTitle>
                <CardDescription>
                  Set your portfolio expansion goals
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="targetGrowth">Annual Growth Target</Label>
                    <Select onValueChange={(value) => handleInputChange('portfolio', 'targetGrowth', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select target" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="10-properties">10 new properties</SelectItem>
                        <SelectItem value="25-properties">25 new properties</SelectItem>
                        <SelectItem value="50-properties">50 new properties</SelectItem>
                        <SelectItem value="100-properties">100+ new properties</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="managementStyle">Management Style</Label>
                    <Select onValueChange={(value) => handleInputChange('portfolio', 'managementStyle', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select style" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="hands-on">Hands-on Management</SelectItem>
                        <SelectItem value="technology-focused">Technology-Focused</SelectItem>
                        <SelectItem value="premium-service">Premium Service</SelectItem>
                        <SelectItem value="volume-efficient">Volume Efficient</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )

      case 6:
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5" />
                  Platform Integration
                </CardTitle>
                <CardDescription>
                  Connect your existing tools and systems
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { name: 'PropertyMe', description: 'Property management software', connected: true },
                    { name: 'Palace', description: 'Property management platform', connected: false },
                    { name: 'PropertyTree', description: 'Cloud-based property management', connected: false },
                    { name: 'Console', description: 'Property management solution', connected: false },
                    { name: 'Xero', description: 'Accounting and bookkeeping', connected: true },
                    { name: 'MYOB', description: 'Business management platform', connected: false }
                  ].map((integration) => (
                    <div key={integration.name} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <div className="font-medium">{integration.name}</div>
                        <div className="text-sm text-gray-600">{integration.description}</div>
                      </div>
                      <Button 
                        variant={integration.connected ? "secondary" : "default"}
                        size="sm"
                      >
                        {integration.connected ? 'Connected' : 'Connect'}
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  System Configuration
                </CardTitle>
                <CardDescription>
                  Set up your platform preferences and workflows
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="inspectionFrequency">Inspection Frequency</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select frequency" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="quarterly">Quarterly</SelectItem>
                        <SelectItem value="bi-annual">Bi-annual</SelectItem>
                        <SelectItem value="annual">Annual</SelectItem>
                        <SelectItem value="custom">Custom Schedule</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="reportingSchedule">Reporting Schedule</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select schedule" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="monthly">Monthly</SelectItem>
                        <SelectItem value="quarterly">Quarterly</SelectItem>
                        <SelectItem value="bi-annual">Bi-annual</SelectItem>
                        <SelectItem value="on-demand">On-demand</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label className="text-base font-medium">Notification Preferences</Label>
                  <div className="space-y-2">
                    {[
                      'New maintenance requests',
                      'Lease expiry alerts',
                      'Rent arrears notifications',
                      'Inspection reminders',
                      'Property vacancy alerts'
                    ].map((notification) => (
                      <div key={notification} className="flex items-center space-x-2">
                        <Checkbox id={notification} defaultChecked />
                        <Label htmlFor={notification} className="text-sm">{notification}</Label>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )

      case 7:
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Client Acquisition
                </CardTitle>
                <CardDescription>
                  Tools and strategies for attracting property owners
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Tabs defaultValue="marketing" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="marketing">Marketing Tools</TabsTrigger>
                    <TabsTrigger value="proposals">Proposals</TabsTrigger>
                    <TabsTrigger value="onboarding">Onboarding</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="marketing" className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Card>
                        <CardHeader className="pb-3">
                          <CardTitle className="text-lg">Digital Marketing</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <Button variant="outline" className="w-full justify-start">
                            <Globe className="h-4 w-4 mr-2" />
                            Property Manager Profile
                          </Button>
                          <Button variant="outline" className="w-full justify-start">
                            <Camera className="h-4 w-4 mr-2" />
                            Marketing Materials
                          </Button>
                          <Button variant="outline" className="w-full justify-start">
                            <Mail className="h-4 w-4 mr-2" />
                            Email Campaigns
                          </Button>
                        </CardContent>
                      </Card>
                      
                      <Card>
                        <CardHeader className="pb-3">
                          <CardTitle className="text-lg">Lead Generation</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <Button variant="outline" className="w-full justify-start">
                            <Search className="h-4 w-4 mr-2" />
                            Property Owner Search
                          </Button>
                          <Button variant="outline" className="w-full justify-start">
                            <Target className="h-4 w-4 mr-2" />
                            Targeted Campaigns
                          </Button>
                          <Button variant="outline" className="w-full justify-start">
                            <Phone className="h-4 w-4 mr-2" />
                            Cold Calling Scripts
                          </Button>
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="proposals" className="space-y-4">
                    <div className="border rounded-lg p-4">
                      <h4 className="font-medium mb-3">Property Management Proposal Template</h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                          <span>Comprehensive Service Package</span>
                          <Button size="sm" variant="outline">Customize</Button>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                          <span>Fee Structure Comparison</span>
                          <Button size="sm" variant="outline">Edit</Button>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                          <span>Property Market Analysis</span>
                          <Button size="sm" variant="outline">Generate</Button>
                        </div>
                      </div>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="onboarding" className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-medium mb-3">Onboarding Checklist</h4>
                        <div className="space-y-2">
                          {[
                            'Property owner documentation',
                            'Property condition report',
                            'Lease agreement setup',
                            'Insurance verification',
                            'Key collection',
                            'Marketing preparation'
                          ].map((item, index) => (
                            <div key={item} className="flex items-center space-x-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              <span className="text-sm">{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-medium mb-3">Document Templates</h4>
                        <div className="space-y-2">
                          {[
                            'Management Agreement',
                            'Property Condition Report',
                            'Marketing Authorization',
                            'Insurance Requirements',
                            'Emergency Contact Form',
                            'Financial Setup Form'
                          ].map((template) => (
                            <div key={template} className="flex items-center justify-between">
                              <span className="text-sm">{template}</span>
                              <Button size="sm" variant="ghost">
                                <Download className="h-4 w-4" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        )

      case 8:
        return (
          <div className="space-y-6">
            {/* Project Activation & Control Panel */}
            <Card className="border-2 border-blue-500 bg-gradient-to-r from-blue-50 to-purple-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-6 w-6 text-blue-600" />
                  Project Activation & Management Center
                </CardTitle>
                <CardDescription>
                  Activate and manage your assigned development projects
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Active Projects */}
                  <div className="space-y-4">
                    <h4 className="font-semibold text-lg">Active Projects</h4>
                    <div className="space-y-3">
                      <div className="p-4 bg-white rounded-lg border-2 border-green-200">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <h5 className="font-medium">25 Hardy St Duplex</h5>
                            <p className="text-sm text-gray-600">Luxury Development Project</p>
                          </div>
                          <Badge className="bg-green-100 text-green-800">Active</Badge>
                        </div>
                        <div className="grid grid-cols-2 gap-4 mb-3">
                          <div className="text-center p-2 bg-blue-50 rounded">
                            <div className="text-lg font-bold text-blue-600">65%</div>
                            <div className="text-xs text-gray-600">Progress</div>
                          </div>
                          <div className="text-center p-2 bg-green-50 rounded">
                            <div className="text-lg font-bold text-green-600">$25K</div>
                            <div className="text-xs text-gray-600">Monthly Fee</div>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Link href="/projects/proj-004" className="flex-1">
                            <Button size="sm" className="w-full">
                              <Eye className="h-3 h-3 mr-1" />
                              View Project
                            </Button>
                          </Link>
                          <Button size="sm" variant="outline">
                            <Settings className="h-3 h-3 mr-1" />
                            Manage
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Project Invitations & Pending Activations */}
                  <div className="space-y-4">
                    <h4 className="font-semibold text-lg">Pending Invitations</h4>
                    <div className="space-y-3">
                      <div className="p-4 bg-white rounded-lg border-2 border-yellow-200">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <h5 className="font-medium">Chapel Street Apartments</h5>
                            <p className="text-sm text-gray-600">Mixed-Use Development</p>
                          </div>
                          <Badge className="bg-yellow-100 text-yellow-800">Invitation Pending</Badge>
                        </div>
                        <div className="grid grid-cols-2 gap-4 mb-3">
                          <div className="text-center p-2 bg-blue-50 rounded">
                            <div className="text-lg font-bold text-blue-600">$5.2M</div>
                            <div className="text-xs text-gray-600">Project Value</div>
                          </div>
                          <div className="text-center p-2 bg-green-50 rounded">
                            <div className="text-lg font-bold text-green-600">$30K</div>
                            <div className="text-xs text-gray-600">Monthly Fee</div>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Link href="/invitations/inv-chapel-st-002" className="flex-1">
                            <Button size="sm" variant="outline" className="w-full">
                              <Eye className="h-3 h-3 mr-1" />
                              Review Invitation
                            </Button>
                          </Link>
                          <Button size="sm" className="bg-green-600 hover:bg-green-700">
                            <CheckCircle className="h-3 h-3 mr-1" />
                            Accept
                          </Button>
                        </div>
                      </div>
                      
                      <div className="p-3 bg-gray-50 rounded-lg text-center">
                        <p className="text-sm text-gray-600 mb-2">No other pending invitations</p>
                        <Button size="sm" variant="outline">
                          <Search className="h-3 h-3 mr-1" />
                          Browse Available Projects
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Project Actions */}
                <div className="mt-6 p-4 bg-white rounded-lg">
                  <h4 className="font-medium mb-3">Quick Actions</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <Link href="/projects/proj-004">
                      <Button size="sm" variant="outline" className="w-full">
                        <Building2 className="h-4 w-4 mr-2" />
                        View All Projects
                      </Button>
                    </Link>
                    <Button size="sm" variant="outline" className="w-full">
                      <MessageSquare className="h-4 w-4 mr-2" />
                      Team Communication
                    </Button>
                    <Button size="sm" variant="outline" className="w-full">
                      <FileCheck className="h-4 w-4 mr-2" />
                      Generate Reports
                    </Button>
                    <Button size="sm" variant="outline" className="w-full">
                      <Calendar className="h-4 w-4 mr-2" />
                      Schedule Meetings
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <Building2 className="h-8 w-8 text-blue-500" />
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Total Properties</p>
                      <p className="text-2xl font-bold">85</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <DollarSign className="h-8 w-8 text-green-500" />
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Monthly Rent Roll</p>
                      <p className="text-2xl font-bold">{sampleFinancials.monthlyRentRoll}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <TrendingUp className="h-8 w-8 text-purple-500" />
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Occupancy Rate</p>
                      <p className="text-2xl font-bold">{sampleFinancials.occupancyRate}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <Wrench className="h-8 w-8 text-orange-500" />
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Open Maintenance</p>
                      <p className="text-2xl font-bold">7</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Wrench className="h-5 w-5" />
                    Recent Maintenance Requests
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {sampleMaintenanceRequests.map((request) => (
                      <div key={request.id} className="flex items-center justify-between p-3 border rounded">
                        <div className="flex-1">
                          <div className="font-medium text-sm">{request.issue}</div>
                          <div className="text-xs text-gray-600">{request.property}</div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant={
                            request.priority === 'High' ? 'destructive' :
                            request.priority === 'Medium' ? 'default' : 'secondary'
                          }>
                            {request.priority}
                          </Badge>
                          <span className="text-sm font-medium">{request.estimatedCost}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    Upcoming Inspections
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {sampleProperties.map((property) => (
                      <div key={property.id} className="flex items-center justify-between p-3 border rounded">
                        <div className="flex-1">
                          <div className="font-medium text-sm">{property.address.split(',')[0]}</div>
                          <div className="text-xs text-gray-600">{property.nextInspection}</div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline">{property.type}</Badge>
                          <Button size="sm" variant="ghost">
                            <Calendar className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Portfolio Performance
                </CardTitle>
                <CardDescription>
                  Financial overview and key metrics for October 2025
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="text-lg font-bold text-green-600">{sampleFinancials.netIncome}</div>
                    <div className="text-sm text-gray-600">Net Income</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-blue-600">{sampleFinancials.managementFees}</div>
                    <div className="text-sm text-gray-600">Management Fees</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-orange-600">{sampleFinancials.maintenanceCosts}</div>
                    <div className="text-sm text-gray-600">Maintenance</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-red-600">{sampleFinancials.arrears}</div>
                    <div className="text-sm text-gray-600">Arrears</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Hardy St Duplex Project Section */}
            <Card className="border-2 border-blue-200 bg-blue-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="h-5 w-5 text-blue-600" />
                  25 Hardy St Duplex - Development Project
                </CardTitle>
                <CardDescription>
                  Premium luxury duplex development - Current milestone tracking
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Project Status Overview */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="text-center p-3 bg-white rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">65%</div>
                      <div className="text-sm text-gray-600">Progress</div>
                    </div>
                    <div className="text-center p-3 bg-white rounded-lg">
                      <div className="text-2xl font-bold text-green-600">$25K</div>
                      <div className="text-sm text-gray-600">Monthly Fee</div>
                    </div>
                    <div className="text-center p-3 bg-white rounded-lg">
                      <div className="text-2xl font-bold text-purple-600">12</div>
                      <div className="text-sm text-gray-600">Investors</div>
                    </div>
                    <div className="text-center p-3 bg-white rounded-lg">
                      <div className="text-2xl font-bold text-orange-600">30%</div>
                      <div className="text-sm text-gray-600">Target IRR</div>
                    </div>
                  </div>

                  {/* Current Milestone */}
                  <div className="bg-white p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold">Current Milestone: Interior & Utilities</h4>
                      <Badge className="bg-blue-100 text-blue-800">In Progress</Badge>
                    </div>
                    <Progress value={75} className="w-full mb-2" />
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>Started: Oct 1, 2025</span>
                      <span>Due: Nov 15, 2025</span>
                    </div>
                  </div>

                  {/* Recent Project Updates */}
                  <div className="bg-white p-4 rounded-lg">
                    <h4 className="font-semibold mb-3">Recent Project Updates</h4>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-2 bg-green-50 rounded">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-green-600" />
                          <span className="text-sm">Structural framework completed ahead of schedule</span>
                        </div>
                        <span className="text-xs text-gray-500">2 days ago</span>
                      </div>
                      <div className="flex items-center justify-between p-2 bg-yellow-50 rounded">
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-yellow-600" />
                          <span className="text-sm">Window delivery delayed - alternative supplier sourced</span>
                        </div>
                        <span className="text-xs text-gray-500">5 days ago</span>
                      </div>
                      <div className="flex items-center justify-between p-2 bg-blue-50 rounded">
                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4 text-blue-600" />
                          <span className="text-sm">Investor Q&A session scheduled for Oct 20</span>
                        </div>
                        <span className="text-xs text-gray-500">1 week ago</span>
                      </div>
                    </div>
                  </div>

                  {/* Project Management & Activation */}
                  <div className="bg-white p-4 rounded-lg border-2 border-green-200">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-semibold text-green-700">Project Management Controls</h4>
                      <Badge className="bg-green-100 text-green-800">Property Manager Access</Badge>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <div className="p-3 bg-green-50 rounded-lg">
                          <div className="flex items-center gap-2 mb-2">
                            <Zap className="h-4 w-4 text-green-600" />
                            <span className="font-medium text-sm">Project Status</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Current Status:</span>
                            <Badge className="bg-blue-100 text-blue-800">Active & Running</Badge>
                          </div>
                        </div>
                        <div className="p-3 bg-yellow-50 rounded-lg">
                          <div className="flex items-center gap-2 mb-2">
                            <Shield className="h-4 w-4 text-yellow-600" />
                            <span className="font-medium text-sm">Your Authority Level</span>
                          </div>
                          <div className="text-sm text-gray-600">
                            • Milestone progression control<br/>
                            • Contractor coordination<br/>
                            • Quality assurance oversight<br/>
                            • Investor communication
                          </div>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <Button className="w-full bg-green-600 hover:bg-green-700">
                          <Eye className="h-4 w-4 mr-2" />
                          View Full Project Dashboard
                        </Button>
                        <Button className="w-full" variant="outline">
                          <Settings className="h-4 w-4 mr-2" />
                          Project Configuration
                        </Button>
                        <Button className="w-full" variant="outline">
                          <Users className="h-4 w-4 mr-2" />
                          Team Coordination Center
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="flex gap-3">
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                      <MessageSquare className="h-4 w-4 mr-2" />
                      Update Investors
                    </Button>
                    <Button size="sm" variant="outline">
                      <Calendar className="h-4 w-4 mr-2" />
                      Schedule Inspection
                    </Button>
                    <Button size="sm" variant="outline">
                      <FileCheck className="h-4 w-4 mr-2" />
                      Milestone Report
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex items-center justify-center p-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
              <div className="text-center">
                <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Property Manager Journey Complete!
                </h3>
                <p className="text-gray-600 mb-4">
                  Your property management platform is fully configured and ready for daily operations.
                </p>
                <div className="flex gap-2 justify-center">
                  <Button>
                    <Building2 className="h-4 w-4 mr-2" />
                    Manage Properties
                  </Button>
                  <Button variant="outline">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    View Reports
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Property Manager Journey: End-to-End Flow
          </h1>
          <p className="text-xl text-gray-600 mb-6">
            Complete property management experience from account creation to portfolio operations
          </p>
          <div className="flex justify-center">
            <Progress value={(currentStep / 8) * 100} className="w-96" />
          </div>
          <p className="text-sm text-gray-500 mt-2">
            Step {currentStep} of 8: {steps[currentStep - 1]?.title}
          </p>
        </div>

        {/* Steps Navigation */}
        <div className="mb-8">
          <div className="flex flex-wrap justify-center gap-2 md:gap-4">
            {steps.map((step) => (
              <div
                key={step.id}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all ${
                  currentStep === step.id
                    ? 'bg-blue-600 text-white shadow-lg'
                    : currentStep > step.id
                    ? 'bg-green-100 text-green-800'
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                <step.icon className="h-4 w-4" />
                <span className="text-sm font-medium hidden sm:inline">
                  {step.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="max-w-4xl mx-auto">
          {renderStepContent()}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between max-w-4xl mx-auto mt-8">
          <Button
            onClick={handlePrevious}
            disabled={currentStep === 1}
            variant="outline"
          >
            Previous
          </Button>
          <Button
            onClick={handleNext}
            disabled={currentStep === 8}
            className="bg-blue-600 hover:bg-blue-700"
          >
            {currentStep === 8 ? 'Complete' : 'Next'}
          </Button>
        </div>
      </div>
    </div>
  )
}

export default PropertyManagerFlow