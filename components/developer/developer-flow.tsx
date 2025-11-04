'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { 
  Building2, 
  Users, 
  FileText, 
  DollarSign, 
  Calendar, 
  MapPin, 
  CheckCircle, 
  ArrowRight, 
  Upload, 
  Mail, 
  Phone, 
  Building, 
  CreditCard, 
  Target, 
  TrendingUp, 
  AlertCircle, 
  Clock, 
  Star,
  Eye,
  Settings,
  Send,
  Download
} from 'lucide-react';

// Developer Flow Steps
const DEVELOPER_STEPS = [
  { id: 'signup', title: 'Account Creation', description: 'Register as developer', progress: 0 },
  { id: 'verification', title: 'Identity Verification', description: 'Complete KYC process', progress: 15 },
  { id: 'company', title: 'Company Setup', description: 'Register company details', progress: 25 },
  { id: 'project-create', title: 'Project Creation', description: 'Create new development project', progress: 40 },
  { id: 'project-config', title: 'Project Configuration', description: 'Set milestones and funding', progress: 55 },
  { id: 'compliance', title: 'Compliance Review', description: 'Regulatory approval process', progress: 70 },
  { id: 'launch', title: 'Project Launch', description: 'Go live for investors', progress: 85 },
  { id: 'manage', title: 'Project Management', description: 'Ongoing project oversight', progress: 100 }
];

// Sample form data
const sampleData = {
  developer: {
    firstName: 'Sarah',
    lastName: 'Chen',
    email: 'sarah.chen@melbourneprop.com.au',
    phone: '+61 3 9876 5432',
    company: 'Melbourne Property Development Ltd',
    abn: '12 345 678 901',
    license: 'VIC-DEV-2024-001'
  },
  project: {
    name: 'Melbourne CBD Development',
    type: 'Mixed-use Commercial',
    location: 'Collins Street, Melbourne VIC 3000',
    description: 'Premium mixed-use development featuring office spaces, retail, and hospitality components in the heart of Melbourne CBD.',
    targetCapital: 50000000,
    duration: 24,
    expectedReturn: 18.5,
    units: 50000,
    unitPrice: 1000
  }
};

export default function DeveloperFlowDemo() {
  const [currentStep, setCurrentStep] = useState('signup');
  const [formData, setFormData] = useState<any>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const currentStepIndex = DEVELOPER_STEPS.findIndex(step => step.id === currentStep);
  const currentStepData = DEVELOPER_STEPS[currentStepIndex];

  const handleNext = () => {
    if (currentStepIndex < DEVELOPER_STEPS.length - 1) {
      setCurrentStep(DEVELOPER_STEPS[currentStepIndex + 1].id);
    }
  };

  const handlePrevious = () => {
    if (currentStepIndex > 0) {
      setCurrentStep(DEVELOPER_STEPS[currentStepIndex - 1].id);
    }
  };

  const simulateSubmit = async () => {
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    handleNext();
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Developer Journey: End-to-End Flow
        </h1>
        <p className="text-xl text-gray-600">
          Complete developer experience from account creation to project management
        </p>
      </div>

      {/* Progress Bar */}
      <Card>
        <CardContent className="p-6">
          <div className="space-y-4">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Step {currentStepIndex + 1} of {DEVELOPER_STEPS.length}</span>
              <span>{currentStepData.progress}% Complete</span>
            </div>
            <Progress value={currentStepData.progress} className="h-3" />
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-semibold text-lg">{currentStepData.title}</h3>
                <p className="text-gray-600">{currentStepData.description}</p>
              </div>
              <Badge variant={currentStepData.progress === 100 ? "default" : "secondary"}>
                {currentStepData.progress === 100 ? 'Complete' : 'In Progress'}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Step Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {currentStep === 'signup' && <Building2 className="h-5 w-5" />}
                {currentStep === 'verification' && <FileText className="h-5 w-5" />}
                {currentStep === 'company' && <Building className="h-5 w-5" />}
                {currentStep === 'project-create' && <Target className="h-5 w-5" />}
                {currentStep === 'project-config' && <Settings className="h-5 w-5" />}
                {currentStep === 'compliance' && <CheckCircle className="h-5 w-5" />}
                {currentStep === 'launch' && <Send className="h-5 w-5" />}
                {currentStep === 'manage' && <TrendingUp className="h-5 w-5" />}
                {currentStepData.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              
              {/* Step 1: Signup */}
              {currentStep === 'signup' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">First Name</Label>
                      <Input 
                        id="firstName" 
                        defaultValue={sampleData.developer.firstName}
                        placeholder="Enter first name" 
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input 
                        id="lastName" 
                        defaultValue={sampleData.developer.lastName}
                        placeholder="Enter last name" 
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <Input 
                      id="email" 
                      type="email" 
                      defaultValue={sampleData.developer.email}
                      placeholder="Enter email address" 
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input 
                      id="phone" 
                      defaultValue={sampleData.developer.phone}
                      placeholder="Enter phone number" 
                    />
                  </div>
                  <div>
                    <Label htmlFor="password">Password</Label>
                    <Input id="password" type="password" placeholder="Create secure password" />
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" id="terms" className="rounded" />
                    <Label htmlFor="terms" className="text-sm">
                      I agree to the Terms of Service and Privacy Policy
                    </Label>
                  </div>
                </div>
              )}

              {/* Step 2: Verification */}
              {currentStep === 'verification' && (
                <div className="space-y-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-blue-900 mb-2">Identity Verification Required</h4>
                    <p className="text-blue-700 text-sm">
                      Upload the following documents to verify your identity and comply with KYC requirements.
                    </p>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                      <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                      <div className="text-sm">
                        <span className="font-semibold">Driver's License or Passport</span>
                        <p className="text-gray-500">PNG, JPG up to 10MB</p>
                      </div>
                      <Button variant="outline" size="sm" className="mt-2">
                        Upload Document
                      </Button>
                    </div>
                    
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                      <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                      <div className="text-sm">
                        <span className="font-semibold">Proof of Address</span>
                        <p className="text-gray-500">Utility bill or bank statement (last 3 months)</p>
                      </div>
                      <Button variant="outline" size="sm" className="mt-2">
                        Upload Document
                      </Button>
                    </div>
                  </div>

                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <span className="font-semibold text-green-900">Documents Verified</span>
                    </div>
                    <p className="text-green-700 text-sm mt-1">
                      Your identity has been successfully verified. You can proceed to the next step.
                    </p>
                  </div>
                </div>
              )}

              {/* Step 3: Company Setup */}
              {currentStep === 'company' && (
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="companyName">Company Name</Label>
                    <Input 
                      id="companyName" 
                      defaultValue={sampleData.developer.company}
                      placeholder="Enter company name" 
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="abn">ABN</Label>
                      <Input 
                        id="abn" 
                        defaultValue={sampleData.developer.abn}
                        placeholder="Australian Business Number" 
                      />
                    </div>
                    <div>
                      <Label htmlFor="license">Developer License</Label>
                      <Input 
                        id="license" 
                        defaultValue={sampleData.developer.license}
                        placeholder="Development license number" 
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="companyType">Company Type</Label>
                    <Select defaultValue="pty-ltd">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pty-ltd">Proprietary Limited Company</SelectItem>
                        <SelectItem value="public">Public Company</SelectItem>
                        <SelectItem value="trust">Trust</SelectItem>
                        <SelectItem value="partnership">Partnership</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="address">Company Address</Label>
                    <Textarea 
                      id="address" 
                      placeholder="Enter complete company address"
                      defaultValue="Level 15, 123 Collins Street, Melbourne VIC 3000"
                    />
                  </div>
                  
                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <div className="flex items-center gap-2">
                      <AlertCircle className="h-5 w-5 text-yellow-600" />
                      <span className="font-semibold text-yellow-900">ASIC Verification</span>
                    </div>
                    <p className="text-yellow-700 text-sm mt-1">
                      We'll verify your company details with ASIC. This process typically takes 1-2 business days.
                    </p>
                  </div>
                </div>
              )}

              {/* Step 4: Project Creation */}
              {currentStep === 'project-create' && (
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="projectName">Project Name</Label>
                    <Input 
                      id="projectName" 
                      defaultValue={sampleData.project.name}
                      placeholder="Enter project name" 
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="projectType">Project Type</Label>
                      <Select defaultValue="mixed-use">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="residential">Residential</SelectItem>
                          <SelectItem value="commercial">Commercial</SelectItem>
                          <SelectItem value="mixed-use">Mixed-use Commercial</SelectItem>
                          <SelectItem value="industrial">Industrial</SelectItem>
                          <SelectItem value="retail">Retail</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="location">Location</Label>
                      <Input 
                        id="location" 
                        defaultValue={sampleData.project.location}
                        placeholder="Project location" 
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="description">Project Description</Label>
                    <Textarea 
                      id="description" 
                      defaultValue={sampleData.project.description}
                      placeholder="Detailed project description"
                      rows={4}
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="targetCapital">Target Capital (AUD)</Label>
                      <Input 
                        id="targetCapital" 
                        type="number"
                        defaultValue={sampleData.project.targetCapital}
                        placeholder="Target funding amount" 
                      />
                    </div>
                    <div>
                      <Label htmlFor="duration">Duration (months)</Label>
                      <Input 
                        id="duration" 
                        type="number"
                        defaultValue={sampleData.project.duration}
                        placeholder="Project duration" 
                      />
                    </div>
                    <div>
                      <Label htmlFor="expectedReturn">Expected Return (%)</Label>
                      <Input 
                        id="expectedReturn" 
                        type="number"
                        step="0.1"
                        defaultValue={sampleData.project.expectedReturn}
                        placeholder="Expected IRR" 
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 5: Project Configuration */}
              {currentStep === 'project-config' && (
                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold mb-3">Investment Structure</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="totalUnits">Total Units</Label>
                        <Input 
                          id="totalUnits" 
                          type="number"
                          defaultValue={sampleData.project.units}
                          placeholder="Number of investment units" 
                        />
                      </div>
                      <div>
                        <Label htmlFor="unitPrice">Price per Unit (AUD)</Label>
                        <Input 
                          id="unitPrice" 
                          type="number"
                          defaultValue={sampleData.project.unitPrice}
                          placeholder="Unit price" 
                        />
                      </div>
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h4 className="font-semibold mb-3">Milestone Structure</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <span className="font-medium">M1: Foundation & Site Prep</span>
                          <p className="text-sm text-gray-600">Site preparation and foundation work</p>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold">{formatCurrency(12500000)}</div>
                          <div className="text-sm text-gray-600">25%</div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <span className="font-medium">M2: Structural Completion</span>
                          <p className="text-sm text-gray-600">Building structure and envelope</p>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold">{formatCurrency(15000000)}</div>
                          <div className="text-sm text-gray-600">30%</div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <span className="font-medium">M3: Fit-out & Services</span>
                          <p className="text-sm text-gray-600">Interior fit-out and building services</p>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold">{formatCurrency(12500000)}</div>
                          <div className="text-sm text-gray-600">25%</div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <span className="font-medium">M4: Completion & Handover</span>
                          <p className="text-sm text-gray-600">Final completion and occupancy</p>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold">{formatCurrency(7500000)}</div>
                          <div className="text-sm text-gray-600">15%</div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between p-3 border rounded-lg bg-gray-50">
                        <div>
                          <span className="font-medium">Reserve Fund</span>
                          <p className="text-sm text-gray-600">Contingency and working capital</p>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold">{formatCurrency(2500000)}</div>
                          <div className="text-sm text-gray-600">5%</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 6: Compliance Review */}
              {currentStep === 'compliance' && (
                <div className="space-y-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-blue-900 mb-2">Regulatory Compliance Review</h4>
                    <p className="text-blue-700 text-sm">
                      Your project is being reviewed for regulatory compliance. This includes ASIC registration, 
                      disclosure document review, and SMSF investment suitability assessment.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                        <div>
                          <span className="font-medium">ASIC Registration</span>
                          <p className="text-sm text-gray-600">Company and project registration verified</p>
                        </div>
                      </div>
                      <Badge variant="default">Complete</Badge>
                    </div>
                    
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                        <div>
                          <span className="font-medium">Disclosure Document</span>
                          <p className="text-sm text-gray-600">Information memorandum approved</p>
                        </div>
                      </div>
                      <Badge variant="default">Complete</Badge>
                    </div>
                    
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                        <div>
                          <span className="font-medium">SMSF Compliance</span>
                          <p className="text-sm text-gray-600">Investment structure meets SMSF requirements</p>
                        </div>
                      </div>
                      <Badge variant="default">Complete</Badge>
                    </div>
                    
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <Clock className="h-5 w-5 text-yellow-600" />
                        <div>
                          <span className="font-medium">Legal Review</span>
                          <p className="text-sm text-gray-600">Final legal documentation review</p>
                        </div>
                      </div>
                      <Badge variant="secondary">In Progress</Badge>
                    </div>
                  </div>

                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <span className="font-semibold text-green-900">Compliance Approved</span>
                    </div>
                    <p className="text-green-700 text-sm mt-1">
                      Your project has been approved for launch. You can now begin accepting investor commitments.
                    </p>
                  </div>
                </div>
              )}

              {/* Step 7: Project Launch */}
              {currentStep === 'launch' && (
                <div className="space-y-4">
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-green-900 mb-2">🎉 Project Ready for Launch!</h4>
                    <p className="text-green-700 text-sm">
                      Congratulations! Your project has passed all compliance checks and is ready to accept investor commitments.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="border rounded-lg p-4">
                      <h5 className="font-semibold mb-2">Project Summary</h5>
                      <div className="space-y-1 text-sm">
                        <div>Name: {sampleData.project.name}</div>
                        <div>Type: {sampleData.project.type}</div>
                        <div>Target: {formatCurrency(sampleData.project.targetCapital)}</div>
                        <div>Duration: {sampleData.project.duration} months</div>
                        <div>Expected Return: {sampleData.project.expectedReturn}%</div>
                      </div>
                    </div>
                    <div className="border rounded-lg p-4">
                      <h5 className="font-semibold mb-2">Launch Actions</h5>
                      <div className="space-y-2">
                        <Button size="sm" className="w-full">
                          <Send className="h-4 w-4 mr-2" />
                          Send to Investors
                        </Button>
                        <Button size="sm" variant="outline" className="w-full">
                          <Download className="h-4 w-4 mr-2" />
                          Download IM
                        </Button>
                        <Button size="sm" variant="outline" className="w-full">
                          <Eye className="h-4 w-4 mr-2" />
                          Preview Portal
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h5 className="font-semibold text-blue-900 mb-2">Next Steps</h5>
                    <ul className="text-blue-700 text-sm space-y-1">
                      <li>• Investor invitations will be sent automatically</li>
                      <li>• Due diligence materials are available in the investor portal</li>
                      <li>• You'll receive real-time updates on investor commitments</li>
                      <li>• Capital raising progress is tracked in your dashboard</li>
                    </ul>
                  </div>
                </div>
              )}

              {/* Step 8: Project Management */}
              {currentStep === 'manage' && (
                <div className="space-y-6">
                  <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-lg">
                    <h4 className="font-semibold text-green-900 mb-2">🚀 Project Successfully Launched!</h4>
                    <p className="text-green-700">
                      Your project is now live and accepting investor commitments. Use the dashboard below to monitor progress.
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">{formatCurrency(50000000)}</div>
                      <div className="text-sm text-gray-600">Capital Raised</div>
                      <div className="text-xs text-green-600">100% of target</div>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">12</div>
                      <div className="text-sm text-gray-600">Investors</div>
                      <div className="text-xs text-blue-600">All verified</div>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-bold text-purple-600">22 days</div>
                      <div className="text-sm text-gray-600">Time to Close</div>
                      <div className="text-xs text-green-600">8 days early</div>
                    </div>
                  </div>

                  <div>
                    <h5 className="font-semibold mb-3">Current Project Status</h5>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 border rounded-lg bg-green-50">
                        <div className="flex items-center gap-3">
                          <CheckCircle className="h-5 w-5 text-green-600" />
                          <div>
                            <span className="font-medium">Capital Raising Complete</span>
                            <p className="text-sm text-gray-600">All investor commitments received</p>
                          </div>
                        </div>
                        <Badge variant="default">Complete</Badge>
                      </div>
                      
                      <div className="flex items-center justify-between p-3 border rounded-lg bg-blue-50">
                        <div className="flex items-center gap-3">
                          <Clock className="h-5 w-5 text-blue-600" />
                          <div>
                            <span className="font-medium">Construction Phase</span>
                            <p className="text-sm text-gray-600">Milestone 2 in progress</p>
                          </div>
                        </div>
                        <Badge variant="secondary">Active</Badge>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button className="flex-1" onClick={() => window.open('/dashboard', '_blank')}>
                      <TrendingUp className="h-4 w-4 mr-2" />
                      Open Dashboard
                    </Button>
                    <Button variant="outline" className="flex-1" onClick={() => window.open('/projects', '_blank')}>
                      <Eye className="h-4 w-4 mr-2" />
                      View Project
                    </Button>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between pt-6">
                <Button 
                  variant="outline" 
                  onClick={handlePrevious}
                  disabled={currentStepIndex === 0}
                >
                  Previous
                </Button>
                
                <Button 
                  onClick={currentStepIndex === DEVELOPER_STEPS.length - 1 ? () => window.open('/dashboard', '_blank') : simulateSubmit}
                  disabled={isSubmitting}
                >
                  {isSubmitting && <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />}
                  {currentStepIndex === DEVELOPER_STEPS.length - 1 ? 'Open Dashboard' : 'Continue'}
                  {currentStepIndex < DEVELOPER_STEPS.length - 1 && <ArrowRight className="h-4 w-4 ml-2" />}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Step Navigation */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Process Steps</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {DEVELOPER_STEPS.map((step, index) => (
                <div 
                  key={step.id}
                  className={`flex items-center gap-3 p-2 rounded cursor-pointer transition-colors ${
                    currentStep === step.id 
                      ? 'bg-blue-50 text-blue-700' 
                      : index < currentStepIndex 
                        ? 'text-green-600 hover:bg-green-50' 
                        : 'text-gray-500 hover:bg-gray-50'
                  }`}
                  onClick={() => index <= currentStepIndex && setCurrentStep(step.id)}
                >
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold ${
                    currentStep === step.id 
                      ? 'bg-blue-600 text-white' 
                      : index < currentStepIndex 
                        ? 'bg-green-600 text-white' 
                        : 'bg-gray-300 text-gray-600'
                  }`}>
                    {index < currentStepIndex ? <CheckCircle className="h-4 w-4" /> : index + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-sm truncate">{step.title}</div>
                    <div className="text-xs opacity-75 truncate">{step.description}</div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Help & Support */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Need Help?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" size="sm" className="w-full justify-start">
                <FileText className="h-4 w-4 mr-2" />
                Documentation
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start">
                <Mail className="h-4 w-4 mr-2" />
                Contact Support
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start">
                <Phone className="h-4 w-4 mr-2" />
                Schedule Call
              </Button>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          {currentStepIndex >= 6 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Project Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Target Capital</span>
                  <span className="font-semibold">{formatCurrency(50000000)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Expected Return</span>
                  <span className="font-semibold">18.5%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Duration</span>
                  <span className="font-semibold">24 months</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Setup Time</span>
                  <span className="font-semibold text-green-600">28 days</span>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}