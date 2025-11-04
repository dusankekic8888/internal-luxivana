"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { 
  validateDistributionChoice,
  calculateDistributionAmounts,
  formatValidationErrors,
  isDistributionChoiceReady,
  getDistributionWarnings,
  sanitizeNumericInput,
  formatCurrency as utilFormatCurrency,
  type DistributionChoice as ValidatedDistributionChoice,
  type AvailableProject as ValidatedAvailableProject,
  type ValidationError
} from "@/lib/distribution-validation"
import { 
  Wallet, 
  RefreshCw, 
  PieChart, 
  DollarSign, 
  ArrowRight, 
  CheckCircle, 
  AlertTriangle,
  Info,
  Calculator,
  TrendingUp,
  Building2,
  Clock,
  Receipt
} from "lucide-react"

interface ReturnDistributionOptionsProps {
  investorData: {
    id: string
    name: string
    email: string
    investmentAmount: number
    expectedReturn: number
    shareholding: number
    status: string
  }
  projectData: {
    id: string
    name: string
    type: 'residential' | 'commercial' | 'mixed'
  }
  availableProjects?: Array<{
    id: string
    name: string
    type: 'residential' | 'commercial' | 'mixed'
    minInvestment: number
    expectedROI: number
    duration: string
    status: 'open' | 'funding' | 'construction'
  }>
  onDistributionChoice: (choice: DistributionChoice) => void
}

interface DistributionChoice {
  type: 'cashout' | 'reinvest' | 'split'
  cashoutAmount?: number
  reinvestAmount?: number
  reinvestProjectId?: string
  splitPercentage?: number
}

export function ReturnDistributionOptions({ 
  investorData, 
  projectData, 
  availableProjects = [], 
  onDistributionChoice 
}: ReturnDistributionOptionsProps) {
  const [distributionType, setDistributionType] = useState<'cashout' | 'reinvest' | 'split'>('cashout')
  const [splitPercentage, setSplitPercentage] = useState([50])
  const [selectedProject, setSelectedProject] = useState<string>('')
  const [customReinvestAmount, setCustomReinvestAmount] = useState('')
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [validationErrors, setValidationErrors] = useState<ValidationError[]>([])
  const [warnings, setWarnings] = useState<string[]>([])

  const formatCurrency = (amount: number) => {
    return utilFormatCurrency(amount)
  }

  const calculateROI = (investment: number, expectedReturn: number) => {
    return (((expectedReturn - investment) / investment) * 100).toFixed(1)
  }

  const calculateSplitAmounts = () => {
    const percentage = splitPercentage[0]
    const cashoutAmount = Math.round((investorData.expectedReturn * percentage) / 100)
    const reinvestAmount = investorData.expectedReturn - cashoutAmount
    return { cashoutAmount, reinvestAmount }
  }

  // Current distribution choice
  const currentChoice: ValidatedDistributionChoice = {
    type: distributionType,
    cashoutAmount: distributionType === 'cashout' ? investorData.expectedReturn : 
                  distributionType === 'split' ? calculateSplitAmounts().cashoutAmount : 0,
    reinvestAmount: distributionType === 'reinvest' ? (customReinvestAmount ? parseInt(customReinvestAmount) : investorData.expectedReturn) :
                   distributionType === 'split' ? calculateSplitAmounts().reinvestAmount : 0,
    reinvestProjectId: selectedProject || undefined,
    splitPercentage: distributionType === 'split' ? splitPercentage[0] : undefined
  }

  // Validate choice whenever inputs change
  useEffect(() => {
    const validation = validateDistributionChoice(
      currentChoice,
      investorData.expectedReturn,
      availableProjects as ValidatedAvailableProject[]
    )
    setValidationErrors(validation.errors)
    
    const warningMessages = getDistributionWarnings(
      currentChoice,
      investorData.expectedReturn,
      availableProjects as ValidatedAvailableProject[]
    )
    setWarnings(warningMessages)
  }, [distributionType, splitPercentage, selectedProject, customReinvestAmount, investorData.expectedReturn, availableProjects])

  const isChoiceValid = validationErrors.length === 0

  const getReinvestAmount = () => {
    return currentChoice.reinvestAmount || 0
  }

  const getCashoutAmount = () => {
    return currentChoice.cashoutAmount || 0
  }

  const handleSubmitChoice = async () => {
    if (!isChoiceValid) return

    setIsProcessing(true)
    try {
      await onDistributionChoice(currentChoice)
      setIsDialogOpen(false)
    } catch (error) {
      console.error('Failed to process distribution choice:', error)
    } finally {
      setIsProcessing(false)
    }
  }

  const selectedProjectData = availableProjects.find(p => p.id === selectedProject)

  return (
    <Card className="border-2 border-blue-200 bg-blue-50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <PieChart className="w-5 h-5 text-blue-600" />
          Choose Your Distribution Method
        </CardTitle>
        <CardDescription>
          Decide how you'd like to handle your returns from {projectData.name}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Return Summary */}
          <div className="bg-white border border-blue-200 rounded-lg p-4">
            <h4 className="font-medium text-blue-800 mb-3">Your Return Summary</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Original Investment</p>
                <p className="font-bold">{formatCurrency(investorData.investmentAmount)}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Return</p>
                <p className="font-bold text-green-600">{formatCurrency(investorData.expectedReturn)}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Profit</p>
                <p className="font-bold text-purple-600">
                  {formatCurrency(investorData.expectedReturn - investorData.investmentAmount)}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">ROI</p>
                <p className="font-bold text-orange-600">
                  {calculateROI(investorData.investmentAmount, investorData.expectedReturn)}%
                </p>
              </div>
            </div>
          </div>

          {/* Distribution Options */}
          <div className="space-y-4">
            <h4 className="font-medium">Distribution Options</h4>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Cashout Option */}
              <Card 
                className={`cursor-pointer transition-all ${
                  distributionType === 'cashout' 
                    ? 'border-green-500 bg-green-50 shadow-md' 
                    : 'hover:border-green-300'
                }`}
                onClick={() => setDistributionType('cashout')}
              >
                <CardContent className="pt-6">
                  <div className="text-center space-y-3">
                    <Wallet className="w-8 h-8 text-green-600 mx-auto" />
                    <h3 className="font-medium">Full Cashout</h3>
                    <p className="text-sm text-muted-foreground">
                      Receive all {formatCurrency(investorData.expectedReturn)} as cash payment
                    </p>
                    <div className="text-lg font-bold text-green-600">
                      {formatCurrency(investorData.expectedReturn)}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Reinvest Option */}
              <Card 
                className={`cursor-pointer transition-all ${
                  distributionType === 'reinvest' 
                    ? 'border-blue-500 bg-blue-50 shadow-md' 
                    : 'hover:border-blue-300'
                }`}
                onClick={() => setDistributionType('reinvest')}
              >
                <CardContent className="pt-6">
                  <div className="text-center space-y-3">
                    <RefreshCw className="w-8 h-8 text-blue-600 mx-auto" />
                    <h3 className="font-medium">Full Reinvestment</h3>
                    <p className="text-sm text-muted-foreground">
                      Reinvest all returns into a new project
                    </p>
                    <div className="text-lg font-bold text-blue-600">
                      {formatCurrency(investorData.expectedReturn)}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Split Option */}
              <Card 
                className={`cursor-pointer transition-all ${
                  distributionType === 'split' 
                    ? 'border-purple-500 bg-purple-50 shadow-md' 
                    : 'hover:border-purple-300'
                }`}
                onClick={() => setDistributionType('split')}
              >
                <CardContent className="pt-6">
                  <div className="text-center space-y-3">
                    <PieChart className="w-8 h-8 text-purple-600 mx-auto" />
                    <h3 className="font-medium">Split Returns</h3>
                    <p className="text-sm text-muted-foreground">
                      Choose how much to cashout vs reinvest
                    </p>
                    <div className="text-sm font-bold text-purple-600">
                      Customizable Split
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Reinvestment Project Selection */}
          {(distributionType === 'reinvest' || distributionType === 'split') && (
            <div className="space-y-4 p-4 bg-white border rounded-lg">
              <div className="flex items-center gap-2">
                <Building2 className="w-5 h-5 text-blue-600" />
                <h4 className="font-medium">Select Investment Project</h4>
              </div>
              
              {availableProjects.length > 0 ? (
                <div className="space-y-4">
                  <Select value={selectedProject} onValueChange={setSelectedProject}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose a project to reinvest in" />
                    </SelectTrigger>
                    <SelectContent>
                      {availableProjects.map((project) => (
                        <SelectItem key={project.id} value={project.id}>
                          <div className="flex items-center justify-between w-full">
                            <span className="font-medium">{project.name}</span>
                            <Badge variant="outline" className="ml-2">
                              {project.expectedROI}% ROI
                            </Badge>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  {selectedProjectData && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-muted-foreground">Project Type</p>
                          <p className="font-medium capitalize">{selectedProjectData.type}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Expected ROI</p>
                          <p className="font-medium text-green-600">{selectedProjectData.expectedROI}%</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Duration</p>
                          <p className="font-medium">{selectedProjectData.duration}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Min Investment</p>
                          <p className="font-medium">{formatCurrency(selectedProjectData.minInvestment)}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Alert>
                  <Info className="h-4 w-4" />
                  <AlertDescription>
                    No investment projects are currently available for reinvestment. Please choose the cashout option.
                  </AlertDescription>
                </Alert>
              )}
            </div>
          )}

          {/* Split Configuration */}
          {distributionType === 'split' && (
            <div className="space-y-4 p-4 bg-white border rounded-lg">
              <div className="flex items-center gap-2">
                <Calculator className="w-5 h-5 text-purple-600" />
                <h4 className="font-medium">Configure Split</h4>
              </div>
              
              <div className="space-y-4">
                <div>
                  <Label>Cashout Percentage: {splitPercentage[0]}%</Label>
                  <Slider
                    value={splitPercentage}
                    onValueChange={setSplitPercentage}
                    max={100}
                    min={0}
                    step={5}
                    className="mt-2"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <Wallet className="w-4 h-4 text-green-600" />
                      <p className="font-medium text-green-800">Cashout</p>
                    </div>
                    <p className="text-xl font-bold text-green-600">
                      {formatCurrency(calculateSplitAmounts().cashoutAmount)}
                    </p>
                    <p className="text-sm text-green-700">{splitPercentage[0]}% of total return</p>
                  </div>
                  
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <RefreshCw className="w-4 h-4 text-blue-600" />
                      <p className="font-medium text-blue-800">Reinvest</p>
                    </div>
                    <p className="text-xl font-bold text-blue-600">
                      {formatCurrency(calculateSplitAmounts().reinvestAmount)}
                    </p>
                    <p className="text-sm text-blue-700">{100 - splitPercentage[0]}% of total return</p>
                  </div>
                </div>

                {selectedProjectData && calculateSplitAmounts().reinvestAmount < selectedProjectData.minInvestment && (
                  <Alert>
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription>
                      The reinvestment amount ({formatCurrency(calculateSplitAmounts().reinvestAmount)}) 
                      is below the minimum required for {selectedProjectData.name} 
                      ({formatCurrency(selectedProjectData.minInvestment)}). 
                      Please adjust your split or choose a different project.
                    </AlertDescription>
                  </Alert>
                )}
              </div>
            </div>
          )}

          {/* Custom Reinvest Amount for Full Reinvestment */}
          {distributionType === 'reinvest' && (
            <div className="space-y-4 p-4 bg-white border rounded-lg">
              <div className="flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-blue-600" />
                <h4 className="font-medium">Reinvestment Amount</h4>
              </div>
              
              <div className="space-y-2">
                <Label>Reinvest Amount (leave blank to reinvest full amount)</Label>
                <Input
                  type="number"
                  placeholder={`Max: ${investorData.expectedReturn}`}
                  value={customReinvestAmount}
                  onChange={(e) => {
                    const sanitized = sanitizeNumericInput(e.target.value, investorData.expectedReturn)
                    setCustomReinvestAmount(sanitized?.toString() || '')
                  }}
                  max={investorData.expectedReturn}
                />
                <p className="text-sm text-muted-foreground">
                  Any remaining amount will be paid out as cash
                </p>
              </div>
            </div>
          )}

          {/* Validation Errors */}
          {validationErrors.length > 0 && (
            <Alert>
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                {formatValidationErrors(validationErrors)}
              </AlertDescription>
            </Alert>
          )}

          {/* Warnings */}
          {warnings.length > 0 && isChoiceValid && (
            <Alert>
              <Info className="h-4 w-4" />
              <AlertDescription>
                <div className="space-y-1">
                  {warnings.map((warning, index) => (
                    <p key={index}>• {warning}</p>
                  ))}
                </div>
              </AlertDescription>
            </Alert>
          )}

          {/* Action Button */}
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button 
                className="w-full" 
                size="lg"
                disabled={!isChoiceValid}
              >
                <ArrowRight className="w-4 h-4 mr-2" />
                Proceed with {distributionType === 'cashout' ? 'Cashout' : distributionType === 'reinvest' ? 'Reinvestment' : 'Split Distribution'}
              </Button>
            </DialogTrigger>
            
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Confirm Distribution Choice</DialogTitle>
                <DialogDescription>
                  Please review your distribution selection for {projectData.name}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-6">
                {/* Summary */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-medium mb-3">Distribution Summary</h4>
                  
                  {distributionType === 'cashout' && (
                    <div className="flex items-center justify-between">
                      <span>Total Cashout:</span>
                      <span className="font-bold text-green-600">{formatCurrency(investorData.expectedReturn)}</span>
                    </div>
                  )}

                  {distributionType === 'reinvest' && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span>Reinvestment:</span>
                        <span className="font-bold text-blue-600">{formatCurrency(getReinvestAmount())}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Project:</span>
                        <span className="font-medium">{selectedProjectData?.name}</span>
                      </div>
                      {customReinvestAmount && parseInt(customReinvestAmount) < investorData.expectedReturn && (
                        <div className="flex items-center justify-between">
                          <span>Cash Payment:</span>
                          <span className="font-bold text-green-600">
                            {formatCurrency(investorData.expectedReturn - parseInt(customReinvestAmount))}
                          </span>
                        </div>
                      )}
                    </div>
                  )}

                  {distributionType === 'split' && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span>Cashout ({splitPercentage[0]}%):</span>
                        <span className="font-bold text-green-600">{formatCurrency(getCashoutAmount())}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Reinvestment ({100 - splitPercentage[0]}%):</span>
                        <span className="font-bold text-blue-600">{formatCurrency(getReinvestAmount())}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Project:</span>
                        <span className="font-medium">{selectedProjectData?.name}</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Important Notes */}
                <Alert>
                  <Info className="h-4 w-4" />
                  <AlertDescription>
                    <ul className="space-y-1 text-sm">
                      <li>• This choice is final and cannot be changed once processed</li>
                      <li>• Cash payments will be processed within 1-3 business days</li>
                      <li>• Reinvestments will be automatically allocated to your chosen project</li>
                      <li>• You'll receive confirmation emails for all transactions</li>
                    </ul>
                  </AlertDescription>
                </Alert>
              </div>

              <DialogFooter>
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSubmitChoice} disabled={isProcessing}>
                  {isProcessing ? (
                    <>
                      <Clock className="w-4 h-4 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Confirm Choice
                    </>
                  )}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </CardContent>
    </Card>
  )
}