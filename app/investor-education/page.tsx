"use client"

import { InvestorEducationFeeCalculator } from "@/components/education/investor-fee-calculator"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Play, 
  Download, 
  BookOpen, 
  Calculator, 
  Shield, 
  TrendingUp,
  FileText,
  ExternalLink 
} from "lucide-react"

export default function InvestorEducationPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        
        {/* Hero Section */}
        <div className="text-center space-y-6">
          <Badge className="bg-blue-100 text-blue-800 px-4 py-2">
            Investor Education Series
          </Badge>
          <h1 className="text-4xl font-bold tracking-tight text-gray-900">
            Understanding Fund Manager Contracts & Fees
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Learn exactly what fund managers charge, how fees impact your returns, and what to look for 
            in investment agreements. Complete transparency for informed investing.
          </p>
        </div>

        {/* Video Section */}
        <Card className="overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
            <CardTitle className="flex items-center gap-2 text-2xl">
              <Play className="w-6 h-6" />
              Educational Video: Fund Manager Fee Transparency
            </CardTitle>
            <CardDescription className="text-blue-100">
              8-10 minute comprehensive guide to understanding investment fees and contracts
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="relative bg-gray-900 aspect-video flex items-center justify-center">
              <div className="text-center text-white space-y-4">
                <Play className="w-16 h-16 mx-auto opacity-75" />
                <div>
                  <h3 className="text-xl font-semibold">Video Coming Soon</h3>
                  <p className="text-gray-300">Complete script and interactive materials available below</p>
                </div>
                <div className="flex gap-3 justify-center">
                  <Button className="bg-blue-600 hover:bg-blue-700">
                    <Download className="w-4 h-4 mr-2" />
                    Download Script
                  </Button>
                  <Button variant="outline" className="border-white text-white hover:bg-white hover:text-gray-900">
                    <FileText className="w-4 h-4 mr-2" />
                    View Materials
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6 text-center">
              <TrendingUp className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-green-600">19.2%</div>
              <div className="text-sm text-muted-foreground">Average Platform IRR</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Shield className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-blue-600">100%</div>
              <div className="text-sm text-muted-foreground">Fee Transparency</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Calculator className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-purple-600">3.4-5.1%</div>
              <div className="text-sm text-muted-foreground">Total Fee Range</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <BookOpen className="w-8 h-8 text-orange-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-orange-600">98/100</div>
              <div className="text-sm text-muted-foreground">Investor Satisfaction</div>
            </CardContent>
          </Card>
        </div>

        {/* Interactive Fee Calculator */}
        <InvestorEducationFeeCalculator />

        {/* Key Learning Points */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                What You'll Learn
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-blue-600 text-sm font-semibold">1</span>
                  </div>
                  <div>
                    <h4 className="font-semibold">Complete Fee Structures</h4>
                    <p className="text-sm text-muted-foreground">
                      Understand all types of fees: management, performance, platform, and administrative charges.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-blue-600 text-sm font-semibold">2</span>
                  </div>
                  <div>
                    <h4 className="font-semibold">Industry Comparisons</h4>
                    <p className="text-sm text-muted-foreground">
                      See how different platforms and fund managers compare on fees and value.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-blue-600 text-sm font-semibold">3</span>
                  </div>
                  <div>
                    <h4 className="font-semibold">Contract Red Flags</h4>
                    <p className="text-sm text-muted-foreground">
                      Identify warning signs and must-have protections in investment agreements.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-blue-600 text-sm font-semibold">4</span>
                  </div>
                  <div>
                    <h4 className="font-semibold">Fee Impact on Returns</h4>
                    <p className="text-sm text-muted-foreground">
                      Calculate exactly how fees affect your investment returns over time.
                    </p>
                  </div>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Additional Resources
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 border rounded-lg">
                  <h4 className="font-semibold mb-2">Sample Investment Agreements</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    Review actual contract templates with investor-friendly annotations.
                  </p>
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    Download Templates
                  </Button>
                </div>

                <div className="p-4 border rounded-lg">
                  <h4 className="font-semibold mb-2">Fee Comparison Spreadsheet</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    Compare multiple investment options side-by-side.
                  </p>
                  <Button variant="outline" size="sm">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Access Tool
                  </Button>
                </div>

                <div className="p-4 border rounded-lg">
                  <h4 className="font-semibold mb-2">Regulatory Guide</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    Understanding ASIC compliance and investor protections.
                  </p>
                  <Button variant="outline" size="sm">
                    <BookOpen className="w-4 h-4 mr-2" />
                    Read Guide
                  </Button>
                </div>

                <div className="p-4 border rounded-lg">
                  <h4 className="font-semibold mb-2">Investment Checklist</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    Essential questions to ask before investing.
                  </p>
                  <Button variant="outline" size="sm">
                    <Shield className="w-4 h-4 mr-2" />
                    Get Checklist
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Call to Action */}
        <Card className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
          <CardContent className="p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Ready to Start Investing with Transparency?</h2>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Experience the difference of complete fee transparency and professional investment management. 
              Start with our platform demo or speak with an investment advisor.
            </p>
            <div className="flex gap-4 justify-center">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                <Play className="w-5 h-5 mr-2" />
                Try Platform Demo
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                <BookOpen className="w-5 h-5 mr-2" />
                Schedule Consultation
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Footer Disclaimer */}
        <div className="text-center text-sm text-muted-foreground max-w-4xl mx-auto">
          <p>
            This educational content is for informational purposes only and does not constitute financial advice. 
            Past performance does not guarantee future returns. All investments carry risk and you should consider 
            seeking independent financial advice before making investment decisions. Luxivana Holdings Pty Ltd 
            is licensed under AFSL #123456.
          </p>
        </div>
      </div>
    </div>
  )
}