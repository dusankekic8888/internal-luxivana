"use client"

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle, 
  Upload, 
  User, 
  Building, 
  CreditCard, 
  Shield,
  FileText,
  Clock, 
  Star,
  Eye,
  Settings,
  Send,
  Download,
  TrendingUp,
  DollarSign,
  Target,
  PieChart,
  BarChart3,
  MapPin,
  Calendar,
  Users,
  AlertTriangle,
  Bell,
  Info
} from 'lucide-react';

// Investor Flow Steps
const INVESTOR_STEPS = [
  { id: 'signup', title: 'Account Creation', description: 'Register as investor', progress: 0 },
  { id: 'verification', title: 'Identity Verification', description: 'Complete KYC process', progress: 12 },
  { id: 'profile', title: 'Investor Profile', description: 'Set investment preferences', progress: 25 },
  { id: 'suitability', title: 'Suitability Assessment', description: 'Risk tolerance and experience', progress: 37 },
  { id: 'discovery', title: 'Opportunity Discovery', description: 'Browse available projects', progress: 50 },
  { id: 'investment', title: 'Investment Selection', description: 'Choose and commit to projects', progress: 62 },
  { id: 'portfolio', title: 'Portfolio Management', description: 'Monitor active investments', progress: 75 },
  { id: 'ongoing', title: 'Ongoing Management', description: 'Track performance and returns', progress: 100 }
];

// Sample form data
const sampleData = {
  investor: {
    firstName: 'Michael',
    lastName: 'Johnson',
    email: 'michael.johnson@retirement.com.au',
    phone: '+61 2 9876 5432',
    dateOfBirth: '1975-03-15',
    address: '123 Collins Street, Melbourne VIC 3000',
    occupation: 'Financial Advisor',
    employer: 'Johnson Financial Services'
  },
  entity: {
    type: 'smsf',
    name: 'Johnson Family Super Fund',
    abn: '98 765 432 109',
    trustees: 'Michael Johnson, Sarah Johnson',
    fundSize: 2500000,
    cashAvailable: 500000
  },
  preferences: {
    investmentTypes: ['real_estate', 'commercial'],
    riskTolerance: 'moderate',
    minInvestment: 100000,
    maxInvestment: 500000,
    preferredTerms: '2-5 years',
    sectors: ['residential', 'commercial', 'mixed_use']
  },
  experience: {
    investmentExperience: 'experienced',
    realEstateExperience: 'moderate',
    previousInvestments: 15,
    totalInvested: 3500000,
    sophisticatedInvestor: true
  }
};

// Sample investment opportunities
const sampleOpportunities = [
  {
    id: 'proj-001',
    name: 'Melbourne CBD Development',
    developer: 'Premium Developments Ltd',
    type: 'Mixed-Use Commercial',
    location: 'Collins Street, Melbourne VIC',
    targetReturn: 18.5,
    minInvestment: 100000,
    totalRequired: 50000000,
    raised: 35000000,
    duration: '24 months',
    riskLevel: 'Medium',
    suitability: 95,
    highlights: ['Prime CBD location', 'Experienced developer', 'Pre-sales secured']
  },
  {
    id: 'proj-002',
    name: 'Sydney Harbour Apartments',
    developer: 'Harbour View Properties',
    type: 'Residential',
    location: 'North Sydney, NSW',
    targetReturn: 22.3,
    minInvestment: 150000,
    totalRequired: 85000000,
    raised: 42000000,
    duration: '30 months',
    riskLevel: 'Medium-High',
    suitability: 88,
    highlights: ['Harbour views', 'Strong rental demand', 'Infrastructure upgrades']
  },
  {
    id: 'proj-003',
    name: 'Brisbane Commercial Plaza',
    developer: 'Queensland Developments',
    type: 'Commercial',
    location: 'Brisbane CBD, QLD',
    targetReturn: 16.8,
    minInvestment: 75000,
    totalRequired: 38000000,
    raised: 28000000,
    duration: '18 months',
    riskLevel: 'Low-Medium',
    suitability: 92,
    highlights: ['Stable tenant base', 'Government precinct', 'Conservative projections']
  }
];

export default function InvestorFlowDemo() {
  const [currentStep, setCurrentStep] = useState('signup');
  const [formData, setFormData] = useState<any>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedOpportunity, setSelectedOpportunity] = useState<string>('');
  const [investmentAmount, setInvestmentAmount] = useState<number>(250000);

  const currentStepIndex = INVESTOR_STEPS.findIndex(step => step.id === currentStep);
  const currentStepData = INVESTOR_STEPS[currentStepIndex];

  const handleNext = () => {
    if (currentStepIndex < INVESTOR_STEPS.length - 1) {
      setCurrentStep(INVESTOR_STEPS[currentStepIndex + 1].id);
    }
  };

  const handlePrevious = () => {
    if (currentStepIndex > 0) {
      setCurrentStep(INVESTOR_STEPS[currentStepIndex - 1].id);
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

  const formatPercentage = (value: number) => {
    return `${value}%`;
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
          Investor Journey: End-to-End Flow
        </h1>
        <p className="text-xl text-gray-600">
          Complete investor experience from account creation to portfolio management
        </p>
      </div>

      {/* Progress Bar */}
      <Card>
        <CardContent className="p-6">
          <div className="space-y-4">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Step {currentStepIndex + 1} of {INVESTOR_STEPS.length}</span>
              <span>{currentStepData?.progress}% Complete</span>
            </div>
            <Progress value={currentStepData?.progress} className="h-3" />
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-semibold text-lg">{currentStepData?.title}</h3>
                <p className="text-gray-600">{currentStepData?.description}</p>
              </div>
              <Badge variant="outline" className="text-emerald-600 border-emerald-600">
                {currentStepData?.id}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">
                  <span className="text-emerald-600 font-semibold">{currentStepIndex + 1}</span>
                </div>
                {currentStepData?.title}
              </CardTitle>
              <CardDescription>{currentStepData?.description}</CardDescription>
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
                        defaultValue={sampleData.investor.firstName}
                        placeholder="Enter first name" 
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input 
                        id="lastName" 
                        defaultValue={sampleData.investor.lastName}
                        placeholder="Enter last name" 
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <Input 
                      id="email" 
                      type="email" 
                      defaultValue={sampleData.investor.email}
                      placeholder="Enter email address" 
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input 
                      id="phone" 
                      type="tel" 
                      defaultValue={sampleData.investor.phone}
                      placeholder="Enter phone number" 
                    />
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Info className="h-5 w-5 text-blue-600" />
                      <span className="font-semibold text-blue-900">Welcome to Luxivana</span>
                    </div>
                    <p className="text-blue-700 text-sm mt-1">
                      Create your account to access premium real estate investment opportunities.
                    </p>
                  </div>
                </div>
              )}

              {/* Step 2: Identity Verification */}
              {currentStep === 'verification' && (
                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold mb-3">Personal Information</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="dateOfBirth">Date of Birth</Label>
                        <Input 
                          id="dateOfBirth" 
                          type="date"
                          defaultValue={sampleData.investor.dateOfBirth}
                        />
                      </div>
                      <div>
                        <Label htmlFor="occupation">Occupation</Label>
                        <Input 
                          id="occupation" 
                          defaultValue={sampleData.investor.occupation}
                          placeholder="Your profession" 
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="address">Residential Address</Label>
                      <Input 
                        id="address" 
                        defaultValue={sampleData.investor.address}
                        placeholder="Full residential address" 
                      />
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div className="space-y-4">
                    <h4 className="font-semibold">Identity Documents</h4>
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

              {/* Step 3: Investor Profile */}
              {currentStep === 'profile' && (
                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold mb-3">Investment Entity</h4>
                    <div>
                      <Label htmlFor="entityType">Entity Type</Label>
                      <Select defaultValue={sampleData.entity.type}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="individual">Individual</SelectItem>
                          <SelectItem value="smsf">Self-Managed Super Fund (SMSF)</SelectItem>
                          <SelectItem value="company">Company</SelectItem>
                          <SelectItem value="trust">Trust</SelectItem>
                          <SelectItem value="joint">Joint Account</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    {sampleData.entity.type === 'smsf' && (
                      <div className="grid grid-cols-2 gap-4 mt-4">
                        <div>
                          <Label htmlFor="entityName">Fund Name</Label>
                          <Input 
                            id="entityName" 
                            defaultValue={sampleData.entity.name}
                            placeholder="SMSF name" 
                          />
                        </div>
                        <div>
                          <Label htmlFor="abn">ABN</Label>
                          <Input 
                            id="abn" 
                            defaultValue={sampleData.entity.abn}
                            placeholder="Australian Business Number" 
                          />
                        </div>
                        <div>
                          <Label htmlFor="trustees">Trustees</Label>
                          <Input 
                            id="trustees" 
                            defaultValue={sampleData.entity.trustees}
                            placeholder="List all trustees" 
                          />
                        </div>
                        <div>
                          <Label htmlFor="fundSize">Fund Size</Label>
                          <Input 
                            id="fundSize" 
                            type="number"
                            defaultValue={sampleData.entity.fundSize}
                            placeholder="Total fund value (AUD)" 
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  <Separator />

                  <div>
                    <h4 className="font-semibold mb-3">Investment Capacity</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="cashAvailable">Cash Available for Investment</Label>
                        <Input 
                          id="cashAvailable" 
                          type="number"
                          defaultValue={sampleData.entity.cashAvailable}
                          placeholder="Available cash (AUD)" 
                        />
                      </div>
                      <div>
                        <Label htmlFor="riskTolerance">Risk Tolerance</Label>
                        <Select defaultValue={sampleData.preferences.riskTolerance}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="conservative">Conservative</SelectItem>
                            <SelectItem value="moderate">Moderate</SelectItem>
                            <SelectItem value="aggressive">Aggressive</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Suitability Assessment */}
              {currentStep === 'suitability' && (
                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold mb-3">Investment Experience</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="investmentExperience">General Investment Experience</Label>
                        <Select defaultValue={sampleData.experience.investmentExperience}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="beginner">Beginner (0-2 years)</SelectItem>
                            <SelectItem value="intermediate">Intermediate (3-7 years)</SelectItem>
                            <SelectItem value="experienced">Experienced (8+ years)</SelectItem>
                            <SelectItem value="professional">Professional</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="realEstateExperience">Real Estate Investment Experience</Label>
                        <Select defaultValue={sampleData.experience.realEstateExperience}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="none">No Experience</SelectItem>
                            <SelectItem value="limited">Limited (1-3 investments)</SelectItem>
                            <SelectItem value="moderate">Moderate (4-10 investments)</SelectItem>
                            <SelectItem value="extensive">Extensive (10+ investments)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="previousInvestments">Number of Previous Investments</Label>
                        <Input 
                          id="previousInvestments" 
                          type="number"
                          defaultValue={sampleData.experience.previousInvestments}
                          placeholder="Total investments made" 
                        />
                      </div>
                      <div>
                        <Label htmlFor="totalInvested">Total Amount Previously Invested</Label>
                        <Input 
                          id="totalInvested" 
                          type="number"
                          defaultValue={sampleData.experience.totalInvested}
                          placeholder="Total invested (AUD)" 
                        />
                      </div>
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h4 className="font-semibold mb-3">Investment Preferences</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="minInvestment">Minimum Investment Amount</Label>
                        <Input 
                          id="minInvestment" 
                          type="number"
                          defaultValue={sampleData.preferences.minInvestment}
                          placeholder="Minimum per project (AUD)" 
                        />
                      </div>
                      <div>
                        <Label htmlFor="maxInvestment">Maximum Investment Amount</Label>
                        <Input 
                          id="maxInvestment" 
                          type="number"
                          defaultValue={sampleData.preferences.maxInvestment}
                          placeholder="Maximum per project (AUD)" 
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="preferredTerms">Preferred Investment Terms</Label>
                      <Select defaultValue={sampleData.preferences.preferredTerms}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="short">Short-term (under 2 years)</SelectItem>
                          <SelectItem value="medium">Medium-term (2-5 years)</SelectItem>
                          <SelectItem value="long">Long-term (5+ years)</SelectItem>
                          <SelectItem value="flexible">Flexible</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Shield className="h-5 w-5 text-blue-600" />
                      <span className="font-semibold text-blue-900">Sophisticated Investor Status</span>
                    </div>
                    <p className="text-blue-700 text-sm mt-1">
                      Based on your profile, you qualify as a sophisticated investor with access to all investment opportunities.
                    </p>
                  </div>
                </div>
              )}

              {/* Step 5: Opportunity Discovery */}
              {currentStep === 'discovery' && (
                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold mb-3">Available Investment Opportunities</h4>
                    <p className="text-gray-600 text-sm mb-4">
                      Browse and evaluate investment opportunities that match your profile and preferences.
                    </p>
                  </div>

                  <div className="space-y-4">
                    {sampleOpportunities.map((opportunity) => (
                      <Card key={opportunity.id} className={`cursor-pointer transition-all duration-200 ${
                        selectedOpportunity === opportunity.id ? 'ring-2 ring-emerald-500 shadow-lg' : 'hover:shadow-md'
                      }`} onClick={() => setSelectedOpportunity(opportunity.id)}>
                        <CardContent className="p-6">
                          <div className="flex justify-between items-start mb-4">
                            <div className="flex-1">
                              <h5 className="font-semibold text-lg">{opportunity.name}</h5>
                              <p className="text-gray-600">by {opportunity.developer}</p>
                              <div className="flex items-center gap-2 mt-1">
                                <MapPin className="h-4 w-4 text-gray-500" />
                                <span className="text-sm text-gray-600">{opportunity.location}</span>
                              </div>
                            </div>
                            <Badge variant={opportunity.riskLevel === 'Low-Medium' ? 'default' : 
                                          opportunity.riskLevel === 'Medium' ? 'secondary' : 'outline'}>
                              {opportunity.riskLevel} Risk
                            </Badge>
                          </div>

                          <div className="grid grid-cols-4 gap-4 mb-4">
                            <div className="text-center">
                              <div className="text-lg font-semibold text-emerald-600">
                                {formatPercentage(opportunity.targetReturn)}
                              </div>
                              <div className="text-xs text-gray-600">Target Return</div>
                            </div>
                            <div className="text-center">
                              <div className="text-lg font-semibold text-blue-600">
                                {formatCurrency(opportunity.minInvestment)}
                              </div>
                              <div className="text-xs text-gray-600">Min Investment</div>
                            </div>
                            <div className="text-center">
                              <div className="text-lg font-semibold text-purple-600">
                                {opportunity.duration}
                              </div>
                              <div className="text-xs text-gray-600">Duration</div>
                            </div>
                            <div className="text-center">
                              <div className="text-lg font-semibold text-orange-600">
                                {formatPercentage(opportunity.suitability)}
                              </div>
                              <div className="text-xs text-gray-600">Suitability</div>
                            </div>
                          </div>

                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span>Funding Progress</span>
                              <span>{formatCurrency(opportunity.raised)} / {formatCurrency(opportunity.totalRequired)}</span>
                            </div>
                            <Progress value={(opportunity.raised / opportunity.totalRequired) * 100} className="h-2" />
                          </div>

                          <div className="mt-3">
                            <div className="flex flex-wrap gap-1">
                              {opportunity.highlights.map((highlight, index) => (
                                <Badge key={index} variant="outline" className="text-xs">
                                  {highlight}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  {selectedOpportunity && (
                    <div className="bg-emerald-50 p-4 rounded-lg">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-5 w-5 text-emerald-600" />
                        <span className="font-semibold text-emerald-900">Opportunity Selected</span>
                      </div>
                      <p className="text-emerald-700 text-sm mt-1">
                        You have selected an investment opportunity. Proceed to review terms and make your investment.
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Step 6: Investment Selection */}
              {currentStep === 'investment' && selectedOpportunity && (
                <div className="space-y-6">
                  {(() => {
                    const opportunity = sampleOpportunities.find(op => op.id === selectedOpportunity);
                    if (!opportunity) return null;

                    return (
                      <>
                        <div>
                          <h4 className="font-semibold mb-3">Investment Details</h4>
                          <div className="bg-gray-50 p-4 rounded-lg">
                            <h5 className="font-semibold">{opportunity.name}</h5>
                            <p className="text-sm text-gray-600">by {opportunity.developer}</p>
                            <div className="grid grid-cols-3 gap-4 mt-3">
                              <div>
                                <span className="text-sm text-gray-600">Target Return</span>
                                <div className="font-semibold text-emerald-600">
                                  {formatPercentage(opportunity.targetReturn)}
                                </div>
                              </div>
                              <div>
                                <span className="text-sm text-gray-600">Duration</span>
                                <div className="font-semibold">{opportunity.duration}</div>
                              </div>
                              <div>
                                <span className="text-sm text-gray-600">Risk Level</span>
                                <div className="font-semibold">{opportunity.riskLevel}</div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <Separator />

                        <div>
                          <h4 className="font-semibold mb-3">Investment Amount</h4>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <Label htmlFor="investmentAmount">Investment Amount (AUD)</Label>
                              <Input 
                                id="investmentAmount" 
                                type="number"
                                value={investmentAmount}
                                onChange={(e) => setInvestmentAmount(Number(e.target.value))}
                                placeholder="Enter amount" 
                                min={opportunity.minInvestment}
                                max={sampleData.entity.cashAvailable}
                              />
                              <p className="text-xs text-gray-600 mt-1">
                                Min: {formatCurrency(opportunity.minInvestment)} | 
                                Available: {formatCurrency(sampleData.entity.cashAvailable)}
                              </p>
                            </div>
                            <div>
                              <Label>Projected Returns</Label>
                              <div className="p-3 bg-emerald-50 rounded-lg">
                                <div className="text-lg font-semibold text-emerald-600">
                                  {formatCurrency(investmentAmount * (opportunity.targetReturn / 100))}
                                </div>
                                <div className="text-sm text-emerald-700">
                                  Expected profit at {formatPercentage(opportunity.targetReturn)} return
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <Separator />

                        <div>
                          <h4 className="font-semibold mb-3">Investment Summary</h4>
                          <div className="space-y-3">
                            <div className="flex justify-between py-2 border-b border-gray-200">
                              <span className="text-gray-600">Investment Amount</span>
                              <span className="font-semibold">{formatCurrency(investmentAmount)}</span>
                            </div>
                            <div className="flex justify-between py-2 border-b border-gray-200">
                              <span className="text-gray-600">Expected Return</span>
                              <span className="font-semibold text-emerald-600">
                                {formatCurrency(investmentAmount * (opportunity.targetReturn / 100))}
                              </span>
                            </div>
                            <div className="flex justify-between py-2 border-b border-gray-200">
                              <span className="text-gray-600">Total Expected Value</span>
                              <span className="font-semibold text-blue-600">
                                {formatCurrency(investmentAmount + (investmentAmount * (opportunity.targetReturn / 100)))}
                              </span>
                            </div>
                            <div className="flex justify-between py-2">
                              <span className="text-gray-600">Investment Duration</span>
                              <span className="font-semibold">{opportunity.duration}</span>
                            </div>
                          </div>
                        </div>

                        <div className="bg-blue-50 p-4 rounded-lg">
                          <div className="flex items-center gap-2 mb-2">
                            <Info className="h-5 w-5 text-blue-600" />
                            <span className="font-semibold text-blue-900">Important Information</span>
                          </div>
                          <ul className="text-blue-700 text-sm space-y-1">
                            <li>• This investment is suitable for sophisticated investors</li>
                            <li>• Funds will be held in a trust account until project completion</li>
                            <li>• Regular updates will be provided throughout the project</li>
                            <li>• Returns are projections and not guaranteed</li>
                          </ul>
                        </div>
                      </>
                    );
                  })()}
                </div>
              )}

              {/* Step 7: Portfolio Management */}
              {currentStep === 'portfolio' && (
                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold mb-3">Your Investment Portfolio</h4>
                    <div className="grid grid-cols-3 gap-4 mb-4">
                      <div className="text-center p-4 bg-emerald-50 rounded-lg">
                        <div className="text-2xl font-bold text-emerald-600">{formatCurrency(750000)}</div>
                        <div className="text-sm text-emerald-700">Total Invested</div>
                        <div className="text-xs text-gray-600">Across 3 projects</div>
                      </div>
                      <div className="text-center p-4 bg-blue-50 rounded-lg">
                        <div className="text-2xl font-bold text-blue-600">{formatCurrency(142500)}</div>
                        <div className="text-sm text-blue-700">Expected Returns</div>
                        <div className="text-xs text-gray-600">19% average IRR</div>
                      </div>
                      <div className="text-center p-4 bg-purple-50 rounded-lg">
                        <div className="text-2xl font-bold text-purple-600">22 months</div>
                        <div className="text-sm text-purple-700">Avg Duration</div>
                        <div className="text-xs text-gray-600">Weighted average</div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h5 className="font-semibold mb-3">Active Investments</h5>
                    <div className="space-y-3">
                      <Card>
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <h6 className="font-semibold">Melbourne CBD Development</h6>
                              <p className="text-sm text-gray-600">Invested: {formatCurrency(250000)}</p>
                            </div>
                            <Badge variant="default">Active</Badge>
                          </div>
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span>Construction Progress</span>
                              <span>42%</span>
                            </div>
                            <Progress value={42} className="h-2" />
                          </div>
                          <div className="mt-3 flex justify-between text-sm">
                            <span className="text-gray-600">Expected Completion</span>
                            <span className="font-medium">Mar 2026</span>
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <h6 className="font-semibold">Brisbane Commercial Plaza</h6>
                              <p className="text-sm text-gray-600">Invested: {formatCurrency(200000)}</p>
                            </div>
                            <Badge variant="secondary">Pre-Construction</Badge>
                          </div>
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span>Project Setup</span>
                              <span>85%</span>
                            </div>
                            <Progress value={85} className="h-2" />
                          </div>
                          <div className="mt-3 flex justify-between text-sm">
                            <span className="text-gray-600">Construction Start</span>
                            <span className="font-medium">Jan 2026</span>
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <h6 className="font-semibold">Sydney Harbour Apartments</h6>
                              <p className="text-sm text-gray-600">Invested: {formatCurrency(300000)}</p>
                            </div>
                            <Badge className="bg-green-100 text-green-800">Completed</Badge>
                          </div>
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span>Project Status</span>
                              <span>Distributing Returns</span>
                            </div>
                            <Progress value={100} className="h-2" />
                          </div>
                          <div className="mt-3 flex justify-between text-sm">
                            <span className="text-green-600">Returns Received</span>
                            <span className="font-medium text-green-600">{formatCurrency(66900)}</span>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-emerald-50 to-blue-50 p-4 rounded-lg">
                    <h5 className="font-semibold text-emerald-900 mb-2">Portfolio Performance</h5>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-600">Total Portfolio Value</span>
                        <div className="font-semibold text-emerald-600">{formatCurrency(892500)}</div>
                      </div>
                      <div>
                        <span className="text-gray-600">Unrealized Gains</span>
                        <div className="font-semibold text-blue-600">{formatCurrency(142500)}</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 8: Ongoing Management */}
              {currentStep === 'ongoing' && (
                <div className="space-y-6">
                  <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg">
                    <h4 className="font-semibold text-green-900 mb-2">🎉 Investment Journey Complete!</h4>
                    <p className="text-green-700">
                      You have successfully set up your investment portfolio and are now actively managing your real estate investments.
                    </p>
                  </div>

                  <div>
                    <h5 className="font-semibold mb-3">Investment Dashboard Features</h5>
                    <div className="grid grid-cols-2 gap-4">
                      <Card>
                        <CardContent className="p-4">
                          <div className="flex items-center gap-3 mb-3">
                            <BarChart3 className="h-8 w-8 text-blue-600" />
                            <div>
                              <h6 className="font-semibold">Performance Analytics</h6>
                              <p className="text-sm text-gray-600">Track returns and portfolio metrics</p>
                            </div>
                          </div>
                          <Button size="sm" className="w-full">
                            <Eye className="h-4 w-4 mr-2" />
                            View Analytics
                          </Button>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardContent className="p-4">
                          <div className="flex items-center gap-3 mb-3">
                            <Bell className="h-8 w-8 text-emerald-600" />
                            <div>
                              <h6 className="font-semibold">Project Updates</h6>
                              <p className="text-sm text-gray-600">Real-time project notifications</p>
                            </div>
                          </div>
                          <Button size="sm" variant="outline" className="w-full">
                            <Settings className="h-4 w-4 mr-2" />
                            Notification Settings
                          </Button>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardContent className="p-4">
                          <div className="flex items-center gap-3 mb-3">
                            <FileText className="h-8 w-8 text-purple-600" />
                            <div>
                              <h6 className="font-semibold">Document Center</h6>
                              <p className="text-sm text-gray-600">Access all investment documents</p>
                            </div>
                          </div>
                          <Button size="sm" variant="outline" className="w-full">
                            <Download className="h-4 w-4 mr-2" />
                            Download Reports
                          </Button>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardContent className="p-4">
                          <div className="flex items-center gap-3 mb-3">
                            <TrendingUp className="h-8 w-8 text-orange-600" />
                            <div>
                              <h6 className="font-semibold">New Opportunities</h6>
                              <p className="text-sm text-gray-600">Discover matching investments</p>
                            </div>
                          </div>
                          <Button size="sm" variant="outline" className="w-full">
                            <Star className="h-4 w-4 mr-2" />
                            Browse Projects
                          </Button>
                        </CardContent>
                      </Card>
                    </div>
                  </div>

                  <div>
                    <h5 className="font-semibold mb-3">Recent Activity</h5>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 p-3 border rounded-lg">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <div className="flex-1">
                          <span className="font-medium">Return Distribution Received</span>
                          <p className="text-sm text-gray-600">Sydney Harbour Apartments - {formatCurrency(66900)}</p>
                        </div>
                        <span className="text-sm text-gray-500">2 days ago</span>
                      </div>
                      <div className="flex items-center gap-3 p-3 border rounded-lg">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <div className="flex-1">
                          <span className="font-medium">Project Update</span>
                          <p className="text-sm text-gray-600">Melbourne CBD - Milestone 2 completed</p>
                        </div>
                        <span className="text-sm text-gray-500">1 week ago</span>
                      </div>
                      <div className="flex items-center gap-3 p-3 border rounded-lg">
                        <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                        <div className="flex-1">
                          <span className="font-medium">New Investment Opportunity</span>
                          <p className="text-sm text-gray-600">Perth Residential Development available</p>
                        </div>
                        <span className="text-sm text-gray-500">2 weeks ago</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h5 className="font-semibold text-blue-900 mb-2">What's Next?</h5>
                    <ul className="text-blue-700 text-sm space-y-1">
                      <li>• Monitor your portfolio performance through the dashboard</li>
                      <li>• Review new investment opportunities as they become available</li>
                      <li>• Receive regular updates on project progress and milestones</li>
                      <li>• Access detailed reports and documentation as needed</li>
                    </ul>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between pt-6 border-t">
                <Button 
                  variant="outline" 
                  onClick={handlePrevious} 
                  disabled={currentStepIndex === 0}
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Previous
                </Button>
                <Button 
                  onClick={currentStepIndex === INVESTOR_STEPS.length - 1 ? () => window.open('/dashboard', '_blank') : simulateSubmit}
                  disabled={isSubmitting}
                >
                  {isSubmitting && <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />}
                  {currentStepIndex === INVESTOR_STEPS.length - 1 ? 'Open Dashboard' : 'Continue'}
                  {currentStepIndex < INVESTOR_STEPS.length - 1 && <ArrowRight className="h-4 w-4 ml-2" />}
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
              {INVESTOR_STEPS.map((step, index) => (
                <div 
                  key={step.id}
                  className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-colors ${
                    currentStep === step.id ? 'bg-emerald-100 text-emerald-700' : 
                    index < currentStepIndex ? 'bg-gray-100 text-gray-700' : 'text-gray-500'
                  }`}
                  onClick={() => index <= currentStepIndex && setCurrentStep(step.id)}
                >
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold ${
                    currentStep === step.id ? 'bg-emerald-600 text-white' :
                    index < currentStepIndex ? 'bg-gray-600 text-white' : 'bg-gray-300 text-gray-600'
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

          {/* Investment Summary */}
          {currentStepIndex >= 5 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Investment Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Selected Project</span>
                  <span className="font-semibold text-sm">Melbourne CBD</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Investment Amount</span>
                  <span className="font-semibold">{formatCurrency(investmentAmount)}</span>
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
                  <span className="font-semibold text-green-600">12 minutes</span>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Help & Support */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Need Help?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" size="sm" className="w-full justify-start">
                <FileText className="h-4 w-4 mr-2" />
                Investment Guide
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start">
                <Users className="h-4 w-4 mr-2" />
                Contact Support
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start">
                <Calendar className="h-4 w-4 mr-2" />
                Schedule Call
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}