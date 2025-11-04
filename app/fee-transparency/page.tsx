"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { 
  Info, 
  Calculator, 
  Shield, 
  TrendingUp, 
  Users, 
  Building2,
  ArrowLeft,
  PlayCircle,
  FileText,
  DollarSign,
  PieChart,
  AlertTriangle,
  CheckCircle
} from "lucide-react"
import { InvestorEducationFeeCalculator } from "@/components/education/investor-fee-calculator"
import { useRouter } from "next/navigation"

export default function FeeTransparencyPage() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("overview")

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-AU", {
      style: "currency",
      currency: "AUD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const formatPercentage = (value: number) => {
    return `${value.toFixed(2)}%`
  }

  // Sample fee structure data
  const luxivanaFees = {
    platform: 1.5,
    processing: 2.9,
    management: 1.0,
    performance: 15,
    administrative: 5
  }

  const industryComparison = [
    { provider: "Luxivana", platform: 1.5, management: 1.0, performance: 15, total: "1.5-3.5%" },
    { provider: "Traditional Fund Manager", platform: 0, management: 2.5, performance: 20, total: "2.5-4.0%" },
    { provider: "Real Estate Investment Trust", platform: 0, management: 1.8, performance: 0, total: "1.8-2.2%" },
    { provider: "Property Syndicates", platform: 3.0, management: 2.0, performance: 20, total: "3.0-5.5%" }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <Button 
            variant="outline" 
            onClick={() => router.back()}
            className="flex items-center gap-2 mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
          
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-3">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Shield className="h-8 w-8 text-blue-600" />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-gray-900">Fee Transparency Center</h1>
                <p className="text-lg text-gray-600">Understanding investment costs and fund manager fees</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-6 text-sm">
              <Badge className="bg-green-100 text-green-800">No Hidden Fees</Badge>
              <Badge className="bg-blue-100 text-blue-800">Transparent Pricing</Badge>
              <Badge className="bg-purple-100 text-purple-800">Industry Leading</Badge>
            </div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="calculator">Fee Calculator</TabsTrigger>
            <TabsTrigger value="comparison">Industry Comparison</TabsTrigger>
            <TabsTrigger value="video">Educational Video</TabsTrigger>
            <TabsTrigger value="contracts">Contract Details</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-8">
            {/* Fee Structure Overview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="h-6 w-6 text-blue-600" />
                  Luxivana Fee Structure
                </CardTitle>
                <CardDescription>
                  Complete breakdown of all fees associated with investing through Luxivana
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* Platform Fee */}
                  <div className="p-4 bg-blue-50 rounded-lg border">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 bg-blue-100 rounded">
                        <Building2 className="h-4 w-4 text-blue-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-blue-900">Platform Fee</h4>
                        <div className="text-2xl font-bold text-blue-600">{formatPercentage(luxivanaFees.platform)}</div>
                      </div>
                    </div>
                    <p className="text-sm text-blue-800 mb-2">One-time fee on investment amount</p>
                    <ul className="text-xs text-blue-700 space-y-1">
                      <li>• Technology platform access</li>
                      <li>• Investment processing</li>
                      <li>• Document management</li>
                      <li>• Portfolio tracking</li>
                    </ul>
                  </div>

                  {/* Processing Fee */}
                  <div className="p-4 bg-green-50 rounded-lg border">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 bg-green-100 rounded">
                        <DollarSign className="h-4 w-4 text-green-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-green-900">Processing Fee</h4>
                        <div className="text-2xl font-bold text-green-600">{formatPercentage(luxivanaFees.processing)}</div>
                      </div>
                    </div>
                    <p className="text-sm text-green-800 mb-2">Payment processing costs</p>
                    <ul className="text-xs text-green-700 space-y-1">
                      <li>• Secure payment processing</li>
                      <li>• Banking fees</li>
                      <li>• Transaction verification</li>
                      <li>• Compliance checks</li>
                    </ul>
                  </div>

                  {/* Management Fee */}
                  <div className="p-4 bg-purple-50 rounded-lg border">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 bg-purple-100 rounded">
                        <Users className="h-4 w-4 text-purple-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-purple-900">Management Fee</h4>
                        <div className="text-2xl font-bold text-purple-600">{formatPercentage(luxivanaFees.management)}</div>
                      </div>
                    </div>
                    <p className="text-sm text-purple-800 mb-2">Annual fee while invested</p>
                    <ul className="text-xs text-purple-700 space-y-1">
                      <li>• Active project management</li>
                      <li>• Investor communications</li>
                      <li>• Financial reporting</li>
                      <li>• Asset maintenance</li>
                    </ul>
                  </div>

                  {/* Performance Fee */}
                  <div className="p-4 bg-orange-50 rounded-lg border">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 bg-orange-100 rounded">
                        <TrendingUp className="h-4 w-4 text-orange-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-orange-900">Performance Fee</h4>
                        <div className="text-2xl font-bold text-orange-600">{formatPercentage(luxivanaFees.performance)}</div>
                      </div>
                    </div>
                    <p className="text-sm text-orange-800 mb-2">Only on profits above 8% IRR</p>
                    <ul className="text-xs text-orange-700 space-y-1">
                      <li>• Success-based compensation</li>
                      <li>• Aligned with your returns</li>
                      <li>• No fee if IRR ≤ 8%</li>
                      <li>• Incentivizes performance</li>
                    </ul>
                  </div>

                  {/* Administrative Fee */}
                  <div className="p-4 bg-gray-50 rounded-lg border">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 bg-gray-100 rounded">
                        <FileText className="h-4 w-4 text-gray-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">Administrative Fee</h4>
                        <div className="text-2xl font-bold text-gray-600">{formatPercentage(luxivanaFees.administrative)}</div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-800 mb-2">Exit and distribution processing</p>
                    <ul className="text-xs text-gray-700 space-y-1">
                      <li>• Sale transaction processing</li>
                      <li>• Distribution calculations</li>
                      <li>• Tax documentation</li>
                      <li>• Final reporting</li>
                    </ul>
                  </div>

                  {/* No Hidden Fees */}
                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 bg-green-100 rounded">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-green-900">No Hidden Fees</h4>
                        <div className="text-lg font-bold text-green-600">Guaranteed</div>
                      </div>
                    </div>
                    <p className="text-sm text-green-800 mb-2">Complete transparency promise</p>
                    <ul className="text-xs text-green-700 space-y-1">
                      <li>• All fees disclosed upfront</li>
                      <li>• No surprise charges</li>
                      <li>• No exit penalties</li>
                      <li>• No early redemption fees</li>
                    </ul>
                  </div>
                </div>

                {/* Fee Example */}
                <div className="mt-8 p-6 bg-blue-50 rounded-lg border border-blue-200">
                  <h4 className="font-semibold text-blue-900 mb-4">Example: $100,000 Investment Over 18 Months</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <h5 className="font-medium text-blue-800">Initial Fees (One-time)</h5>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Investment Amount:</span>
                          <span className="font-medium">{formatCurrency(100000)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Platform Fee (1.5%):</span>
                          <span className="font-medium">{formatCurrency(1500)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Processing Fee (2.9%):</span>
                          <span className="font-medium">{formatCurrency(2900)}</span>
                        </div>
                        <div className="flex justify-between font-bold border-t pt-2">
                          <span>Total Initial Cost:</span>
                          <span>{formatCurrency(104400)}</span>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <h5 className="font-medium text-blue-800">Ongoing & Exit Fees</h5>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Management Fee (1.5 years):</span>
                          <span className="font-medium">{formatCurrency(1500)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Administrative Fee (at exit):</span>
                          <span className="font-medium">{formatCurrency(5000)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Performance Fee*:</span>
                          <span className="font-medium">Variable</span>
                        </div>
                        <div className="flex justify-between font-bold border-t pt-2">
                          <span>Total Additional Fees:</span>
                          <span>{formatCurrency(6500)}+</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-blue-700 mt-4">
                    *Performance fee only applies to profits above 8% IRR. If your investment achieves 20% IRR with $25,000 profit, 
                    the performance fee would be $1,800 (15% of $12,000 excess profit above 8% threshold).
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Why Our Fees Are Fair */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-6 w-6 text-green-600" />
                  Why Our Fees Are Fair & Competitive
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold text-green-800">What You Get For Your Fees</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>Access to exclusive, vetted investment opportunities</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>Professional due diligence and risk assessment</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>Real-time project monitoring and reporting</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>Regulatory compliance and legal protection</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>24/7 investor portal and support</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>Professional property and asset management</span>
                      </li>
                    </ul>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-semibold text-blue-800">Fee Alignment Principles</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start gap-2">
                        <Info className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                        <span><strong>Performance-Based:</strong> We only earn performance fees when you profit</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Info className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                        <span><strong>Transparent:</strong> All fees disclosed before you invest</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Info className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                        <span><strong>Competitive:</strong> Lower than traditional property syndicates</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Info className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                        <span><strong>Fair Value:</strong> Comprehensive service for reasonable cost</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Info className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                        <span><strong>No Surprises:</strong> Fixed structure with no hidden charges</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Call to Action */}
            <Card className="border-green-200 bg-green-50">
              <CardContent className="pt-6">
                <div className="text-center space-y-4">
                  <h3 className="text-xl font-bold text-green-900">Ready to Invest with Confidence?</h3>
                  <p className="text-green-800">
                    Now that you understand our transparent fee structure, explore our current investment opportunities
                  </p>
                  <div className="flex gap-3 justify-center">
                    <Button 
                      onClick={() => router.push('/marketplace')}
                      className="bg-green-600 hover:bg-green-700"
                    >
                      View Investment Opportunities
                    </Button>
                    <Button 
                      variant="outline"
                      onClick={() => setActiveTab("calculator")}
                      className="border-green-300 text-green-700 hover:bg-green-100"
                    >
                      Use Fee Calculator
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="calculator" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calculator className="h-6 w-6 text-blue-600" />
                  Interactive Fee Calculator
                </CardTitle>
                <CardDescription>
                  Calculate the exact fees for your investment amount and compare with industry standards
                </CardDescription>
              </CardHeader>
              <CardContent>
                <InvestorEducationFeeCalculator />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="comparison" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-6 w-6 text-purple-600" />
                  Industry Fee Comparison
                </CardTitle>
                <CardDescription>
                  How Luxivana's fees compare to traditional investment alternatives
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="border-b bg-gray-50">
                        <th className="text-left p-3 font-semibold">Provider Type</th>
                        <th className="text-center p-3 font-semibold">Platform Fee</th>
                        <th className="text-center p-3 font-semibold">Management Fee</th>
                        <th className="text-center p-3 font-semibold">Performance Fee</th>
                        <th className="text-center p-3 font-semibold">Total Fee Range</th>
                      </tr>
                    </thead>
                    <tbody>
                      {industryComparison.map((provider, index) => (
                        <tr key={index} className={`border-b ${provider.provider === 'Luxivana' ? 'bg-blue-50' : ''}`}>
                          <td className="p-3 font-medium">
                            {provider.provider}
                            {provider.provider === 'Luxivana' && (
                              <Badge className="ml-2 bg-blue-100 text-blue-800">Our Platform</Badge>
                            )}
                          </td>
                          <td className="text-center p-3">{provider.platform}%</td>
                          <td className="text-center p-3">{provider.management}%</td>
                          <td className="text-center p-3">{provider.performance}%</td>
                          <td className="text-center p-3 font-medium">{provider.total}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-green-50 rounded-lg text-center">
                    <div className="text-2xl font-bold text-green-600">32%</div>
                    <div className="text-sm text-green-800">Lower than traditional syndicates</div>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg text-center">
                    <div className="text-2xl font-bold text-blue-600">50%</div>
                    <div className="text-sm text-blue-800">Better fee transparency</div>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-lg text-center">
                    <div className="text-2xl font-bold text-purple-600">0</div>
                    <div className="text-sm text-purple-800">Hidden fees or charges</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="video" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PlayCircle className="h-6 w-6 text-red-600" />
                  Educational Video: Understanding Fund Manager Fees
                </CardTitle>
                <CardDescription>
                  Learn about fund management fees, contracts, and how to protect your investments
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Video Player Placeholder */}
                  <div className="aspect-video bg-gray-900 rounded-lg flex items-center justify-center">
                    <div className="text-center text-white">
                      <PlayCircle className="h-20 w-20 mx-auto mb-4 opacity-70" />
                      <h3 className="text-xl font-semibold mb-2">Understanding Fund Manager Fees</h3>
                      <p className="text-sm opacity-80">8-minute educational video</p>
                      <Button className="mt-4 bg-red-600 hover:bg-red-700">
                        <PlayCircle className="h-4 w-4 mr-2" />
                        Play Video
                      </Button>
                    </div>
                  </div>

                  {/* Video Chapters */}
                  <Card className="bg-gray-50">
                    <CardHeader>
                      <CardTitle className="text-lg">Video Chapters</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center gap-3 p-2 bg-white rounded cursor-pointer hover:bg-blue-50">
                          <div className="text-sm font-mono text-blue-600">0:00</div>
                          <div className="text-sm">Introduction to Fund Management</div>
                        </div>
                        <div className="flex items-center gap-3 p-2 bg-white rounded cursor-pointer hover:bg-blue-50">
                          <div className="text-sm font-mono text-blue-600">1:30</div>
                          <div className="text-sm">Common Fee Types Explained</div>
                        </div>
                        <div className="flex items-center gap-3 p-2 bg-white rounded cursor-pointer hover:bg-blue-50">
                          <div className="text-sm font-mono text-blue-600">3:15</div>
                          <div className="text-sm">Industry Fee Comparison</div>
                        </div>
                        <div className="flex items-center gap-3 p-2 bg-white rounded cursor-pointer hover:bg-blue-50">
                          <div className="text-sm font-mono text-blue-600">4:45</div>
                          <div className="text-sm">Understanding Performance Fees</div>
                        </div>
                        <div className="flex items-center gap-3 p-2 bg-white rounded cursor-pointer hover:bg-blue-50">
                          <div className="text-sm font-mono text-blue-600">6:00</div>
                          <div className="text-sm">Red Flags and Warning Signs</div>
                        </div>
                        <div className="flex items-center gap-3 p-2 bg-white rounded cursor-pointer hover:bg-blue-50">
                          <div className="text-sm font-mono text-blue-600">7:20</div>
                          <div className="text-sm">Questions to Ask Fund Managers</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Additional Resources */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Download Resources</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <Button variant="outline" className="w-full justify-start">
                          <FileText className="h-4 w-4 mr-2" />
                          Fee Comparison Worksheet
                        </Button>
                        <Button variant="outline" className="w-full justify-start">
                          <FileText className="h-4 w-4 mr-2" />
                          Questions for Fund Managers
                        </Button>
                        <Button variant="outline" className="w-full justify-start">
                          <FileText className="h-4 w-4 mr-2" />
                          Contract Review Checklist
                        </Button>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Next Steps</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <Button variant="outline" className="w-full justify-start" onClick={() => setActiveTab("calculator")}>
                          <Calculator className="h-4 w-4 mr-2" />
                          Try Our Fee Calculator
                        </Button>
                        <Button variant="outline" className="w-full justify-start" onClick={() => setActiveTab("contracts")}>
                          <FileText className="h-4 w-4 mr-2" />
                          Review Contract Details
                        </Button>
                        <Button className="w-full" onClick={() => router.push('/marketplace')}>
                          <Building2 className="h-4 w-4 mr-2" />
                          Browse Investments
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="contracts" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-6 w-6 text-gray-600" />
                  Contract Terms & Legal Protections
                </CardTitle>
                <CardDescription>
                  Understanding your rights and protections as an investor
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Key Contract Terms */}
                  <div>
                    <h4 className="font-semibold mb-4">Key Contract Terms You Should Know</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Card className="p-4">
                        <h5 className="font-medium text-green-800 mb-2">Fee Cap Guarantee</h5>
                        <p className="text-sm text-gray-700 mb-2">
                          All fees are capped at the disclosed maximums. No additional fees can be charged without explicit consent.
                        </p>
                        <Badge className="bg-green-100 text-green-800">Investor Protection</Badge>
                      </Card>

                      <Card className="p-4">
                        <h5 className="font-medium text-blue-800 mb-2">Performance Fee Hurdle</h5>
                        <p className="text-sm text-gray-700 mb-2">
                          Performance fees only apply to returns above 8% IRR, ensuring you benefit first.
                        </p>
                        <Badge className="bg-blue-100 text-blue-800">Aligned Interests</Badge>
                      </Card>

                      <Card className="p-4">
                        <h5 className="font-medium text-purple-800 mb-2">Quarterly Reporting</h5>
                        <p className="text-sm text-gray-700 mb-2">
                          Detailed financial reports every quarter with full fee breakdown and project updates.
                        </p>
                        <Badge className="bg-purple-100 text-purple-800">Transparency</Badge>
                      </Card>

                      <Card className="p-4">
                        <h5 className="font-medium text-orange-800 mb-2">Exit Rights</h5>
                        <p className="text-sm text-gray-700 mb-2">
                          Clear exit procedures with no penalty fees for standard investment term completion.
                        </p>
                        <Badge className="bg-orange-100 text-orange-800">Flexibility</Badge>
                      </Card>
                    </div>
                  </div>

                  {/* Warning Signs */}
                  <Card className="border-yellow-200 bg-yellow-50">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-yellow-800">
                        <AlertTriangle className="h-5 w-5" />
                        Red Flags to Watch For
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <h5 className="font-medium text-yellow-800 mb-2">Fee Structure Red Flags</h5>
                          <ul className="space-y-1 text-sm text-yellow-700">
                            <li>• Vague or unclear fee descriptions</li>
                            <li>• "Additional fees may apply" language</li>
                            <li>• No performance hurdles or thresholds</li>
                            <li>• Excessive management fees ({">"}2.5%)</li>
                            <li>• Hidden exit or early withdrawal penalties</li>
                          </ul>
                        </div>
                        <div>
                          <h5 className="font-medium text-yellow-800 mb-2">Contract Red Flags</h5>
                          <ul className="space-y-1 text-sm text-yellow-700">
                            <li>• Pressure to sign immediately</li>
                            <li>• No cooling-off period</li>
                            <li>• Limited or no reporting requirements</li>
                            <li>• Unclear dispute resolution process</li>
                            <li>• No independent oversight or auditing</li>
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Questions to Ask */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Questions to Ask Any Fund Manager</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <h5 className="font-medium text-gray-800 mb-2">About Fees</h5>
                          <ul className="space-y-1 text-sm text-gray-600 ml-4">
                            <li>1. What are ALL the fees I will pay?</li>
                            <li>2. When are performance fees calculated and paid?</li>
                            <li>3. Are there any circumstances where additional fees could be charged?</li>
                            <li>4. How do your fees compare to industry standards?</li>
                            <li>5. Can you provide a detailed fee calculation example?</li>
                          </ul>
                        </div>
                        <div>
                          <h5 className="font-medium text-gray-800 mb-2">About Performance</h5>
                          <ul className="space-y-1 text-sm text-gray-600 ml-4">
                            <li>1. What is your track record over the last 5 years?</li>
                            <li>2. How many investments have failed or underperformed?</li>
                            <li>3. What is your average holding period?</li>
                            <li>4. How do you measure and report performance?</li>
                            <li>5. What happens if the investment underperforms?</li>
                          </ul>
                        </div>
                        <div>
                          <h5 className="font-medium text-gray-800 mb-2">About Protection</h5>
                          <ul className="space-y-1 text-sm text-gray-600 ml-4">
                            <li>1. What regulatory oversight applies to you?</li>
                            <li>2. Do you have professional indemnity insurance?</li>
                            <li>3. Who audits your financial reports?</li>
                            <li>4. What are my rights if I want to exit early?</li>
                            <li>5. How are disputes resolved?</li>
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}