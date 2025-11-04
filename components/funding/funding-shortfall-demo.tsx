"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { 
  AlertTriangle, 
  DollarSign, 
  Clock, 
  RefreshCw,
  ArrowRight,
  CheckCircle,
  XCircle
} from "lucide-react"

export function FundingShortfallDemo() {
  const [selectedAction, setSelectedAction] = useState("")
  const [showActionDialog, setShowActionDialog] = useState(false)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
    }).format(amount)
  }

  const sampleProject = {
    id: "proj-hardy-st-004",
    name: "Hardy Street Development",
    targetAmount: 2850000,
    currentAmount: 2280000,
    shortfallAmount: 570000,
    shortfallPercentage: 20,
    deadline: "2024-11-15",
    investorCount: 18,
    status: "shortfall_detected"
  }

  return (
    <div className="space-y-6 p-6">
      {/* Red border utility styles for marking changes */}
      <style jsx>{`
        .change-highlight {
          border: 2px solid #ef4444 !important;
          box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1) !important;
          animation: pulse-red 2s infinite;
          border-radius: 8px;
        }
        
        @keyframes pulse-red {
          0%, 100% {
            box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
          }
          50% {
            box-shadow: 0 0 0 6px rgba(239, 68, 68, 0.2);
          }
        }
        
        .change-highlight-static {
          border: 2px solid #ef4444 !important;
          border-radius: 6px;
        }

        .solution-highlight {
          border: 2px solid #ef4444 !important;
          background: rgba(239, 68, 68, 0.05) !important;
          border-radius: 8px;
          position: relative;
        }

        .solution-highlight::before {
          content: "NEW FEATURE";
          position: absolute;
          top: -8px;
          left: 16px;
          background: #ef4444;
          color: white;
          padding: 2px 8px;
          font-size: 10px;
          font-weight: bold;
          border-radius: 4px;
        }
      `}</style>

      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Partial Funding Management Demo</h1>
          <p className="text-muted-foreground">
            <span className="text-red-600 font-medium">RED BORDERS</span> highlight the new solution for handling projects that don't reach full funding
          </p>
        </div>

        {/* Project Status - Normal Display */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-orange-500" />
              Current Project Status
            </CardTitle>
            <CardDescription>Standard project monitoring without solution</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-6">
              <div>
                <div className="text-sm text-muted-foreground mb-1">Target Amount</div>
                <div className="text-lg font-semibold">{formatCurrency(sampleProject.targetAmount)}</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-1">Current Amount</div>
                <div className="text-lg font-semibold text-blue-600">{formatCurrency(sampleProject.currentAmount)}</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-1">Shortfall</div>
                <div className="text-lg font-semibold text-red-600">{formatCurrency(sampleProject.shortfallAmount)}</div>
              </div>
            </div>
            <div className="mt-4">
              <div className="flex justify-between text-sm mb-2">
                <span>Funding Progress</span>
                <span>{100 - sampleProject.shortfallPercentage}% Complete</span>
              </div>
              <Progress value={100 - sampleProject.shortfallPercentage} className="h-3" />
            </div>
          </CardContent>
        </Card>

        {/* THE NEW SOLUTION - MARKED WITH RED BORDER */}
        <Card className="solution-highlight mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-red-700">
              <CheckCircle className="h-5 w-5" />
              Partial Funding Resolution System
            </CardTitle>
            <CardDescription className="text-red-600">
              <strong>NEW:</strong> Four comprehensive strategies to handle funding shortfalls
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              {/* Strategy 1: Return Funds */}
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <XCircle className="h-4 w-4 text-red-600" />
                  <span className="font-medium text-red-800">1. Return Funds</span>
                </div>
                <p className="text-sm text-red-700 mb-3">
                  Automatically refund investors when project falls below viability threshold
                </p>
                <ul className="text-xs text-red-600 space-y-1">
                  <li>• Automated refund processing</li>
                  <li>• Configurable processing fees</li>
                  <li>• Investor communication system</li>
                </ul>
              </div>

              {/* Strategy 2: Cover the Gap */}
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <DollarSign className="h-4 w-4 text-blue-600" />
                  <span className="font-medium text-blue-800">2. Cover the Gap</span>
                </div>
                <p className="text-sm text-blue-700 mb-3">
                  Use internal funding sources to cover shortfall
                </p>
                <ul className="text-xs text-blue-600 space-y-1">
                  <li>• Company reserves</li>
                  <li>• Developer contribution</li>
                  <li>• Bridge financing options</li>
                </ul>
              </div>

              {/* Strategy 3: Extend Marketing */}
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <RefreshCw className="h-4 w-4 text-green-600" />
                  <span className="font-medium text-green-800">3. Extend Marketing</span>
                </div>
                <p className="text-sm text-green-700 mb-3">
                  Extended funding period with enhanced marketing campaigns
                </p>
                <ul className="text-xs text-green-600 space-y-1">
                  <li>• Additional marketing budget</li>
                  <li>• New promotional channels</li>
                  <li>• Extended deadline management</li>
                </ul>
              </div>

              {/* Strategy 4: Scale Project */}
              <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <ArrowRight className="h-4 w-4 text-purple-600" />
                  <span className="font-medium text-purple-800">4. Scale Project</span>
                </div>
                <p className="text-sm text-purple-700 mb-3">
                  Adjust project scope to match available funding
                </p>
                <ul className="text-xs text-purple-600 space-y-1">
                  <li>• Scope adjustment planning</li>
                  <li>• Return calculation updates</li>
                  <li>• Timeline modification</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Interface - With Red Border Highlighting */}
        <Card className="change-highlight">
          <CardHeader>
            <CardTitle>Hardy Street Development - Action Required</CardTitle>
            <CardDescription>
              Project is {sampleProject.shortfallPercentage}% short of target. Select resolution strategy.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-4 p-4 bg-orange-50 border border-orange-200 rounded-lg">
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">{sampleProject.shortfallPercentage}%</div>
                  <div className="text-xs text-orange-700">Shortfall</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">{sampleProject.investorCount}</div>
                  <div className="text-xs text-orange-700">Investors</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">5</div>
                  <div className="text-xs text-orange-700">Days Left</div>
                </div>
              </div>

              {/* Action Selection */}
              <div className="space-y-3">
                <Label>Recommended Action</Label>
                <Select value={selectedAction} onValueChange={setSelectedAction}>
                  <SelectTrigger className="change-highlight-static">
                    <SelectValue placeholder="Select resolution strategy..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="extend_marketing">🔄 Extend Marketing (Recommended)</SelectItem>
                    <SelectItem value="cover_gap">💰 Cover Gap</SelectItem>
                    <SelectItem value="return_funds">❌ Return Funds</SelectItem>
                    <SelectItem value="scale_project">📏 Scale Project</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4">
                <Dialog open={showActionDialog} onOpenChange={setShowActionDialog}>
                  <DialogTrigger asChild>
                    <Button 
                      className="change-highlight-static" 
                      disabled={!selectedAction}
                    >
                      Execute Action
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Execute Funding Resolution</DialogTitle>
                      <DialogDescription>
                        Configure action details for {selectedAction?.replace('_', ' ')}
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      {selectedAction === 'extend_marketing' && (
                        <div className="space-y-3">
                          <div>
                            <Label>Extension Period (days)</Label>
                            <Input type="number" defaultValue="30" />
                          </div>
                          <div>
                            <Label>Additional Marketing Budget</Label>
                            <Input type="number" defaultValue="15000" />
                          </div>
                          <div>
                            <Label>Marketing Channels</Label>
                            <div className="space-y-2">
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" defaultChecked />
                                <span className="text-sm">Digital advertising</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" defaultChecked />
                                <span className="text-sm">Email campaigns</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" />
                                <span className="text-sm">Social media boost</span>
                              </label>
                            </div>
                          </div>
                        </div>
                      )}
                      
                      {selectedAction === 'cover_gap' && (
                        <div className="space-y-3">
                          <div>
                            <Label>Coverage Source</Label>
                            <Select>
                              <SelectTrigger>
                                <SelectValue placeholder="Select funding source" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="company_reserves">Company Reserves</SelectItem>
                                <SelectItem value="developer_contribution">Developer Contribution</SelectItem>
                                <SelectItem value="bridge_loan">Bridge Loan</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <Label>Coverage Amount</Label>
                            <Input type="number" defaultValue={sampleProject.shortfallAmount} />
                          </div>
                        </div>
                      )}

                      <div className="flex gap-2 pt-4">
                        <Button onClick={() => {
                          alert(`${selectedAction?.replace('_', ' ')} executed successfully for Hardy Street Development!`)
                          setShowActionDialog(false)
                        }}>
                          Confirm Action
                        </Button>
                        <Button variant="outline" onClick={() => setShowActionDialog(false)}>
                          Cancel
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
                
                <Button variant="outline">
                  View Impact Analysis
                </Button>
                <Button variant="outline">
                  Notify Stakeholders
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Impact Summary - Also highlighted */}
        <Card className="change-highlight-static">
          <CardHeader>
            <CardTitle className="text-sm">Expected Impact (Extend Marketing)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-4 gap-4 text-sm">
              <div>
                <div className="text-muted-foreground">Success Probability</div>
                <div className="font-medium text-green-600">75%</div>
              </div>
              <div>
                <div className="text-muted-foreground">Additional Cost</div>
                <div className="font-medium">{formatCurrency(15000)}</div>
              </div>
              <div>
                <div className="text-muted-foreground">Timeline Impact</div>
                <div className="font-medium">+30 days</div>
              </div>
              <div>
                <div className="text-muted-foreground">ROI Adjustment</div>
                <div className="font-medium text-orange-600">-0.5%</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Legend */}
        <div className="mt-8 p-4 bg-gray-50 rounded-lg">
          <h3 className="font-medium mb-3">Red Border Legend:</h3>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 border-2 border-red-500 rounded" style={{animation: 'pulse-red 2s infinite'}}></div>
              <span><strong>Animated Red Border:</strong> New feature - Comprehensive funding shortfall management system</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 border-2 border-red-500 rounded"></div>
              <span><strong>Static Red Border:</strong> Modified elements - Action buttons and impact analysis</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 bg-red-50 border-2 border-red-500 rounded relative">
                <div className="absolute -top-1 -left-1 w-2 h-1 bg-red-500 text-white text-xs"></div>
              </div>
              <span><strong>Solution Highlight:</strong> Main solution area with "NEW FEATURE" badge</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}