"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Database, Shield, Bell, Globe, Percent, Calculator, TrendingUp, AlertTriangle } from "lucide-react"
import { FeeConfigurationService } from "@/lib/fee-config"

interface SystemConfig {
  platformName: string
  maintenanceMode: boolean
  registrationEnabled: boolean
  kycRequired: boolean
  emailNotifications: boolean
  smsNotifications: boolean
  maxFileSize: number
  sessionTimeout: number
}

interface FeeConfig {
  // Administrative Fees
  luxivanaAdminFee: number
  platformFee: number
  paymentProcessingFee: number
  managementFee: number
  performanceFee: number
  
  // Profit Sharing Structure (should total 100%)
  developerShare: number
  investorShare: number
  
  // Fee Calculation Settings
  feeCalculationMethod: "percentage" | "tiered" | "fixed"
  minimumFee: number
  maximumFee: number
  
  // Special Configurations
  accreditedInvestorDiscount: number
  bulkInvestmentDiscount: number
  earlyBirdDiscount: number
}

export function SystemSettings() {
  const [config, setConfig] = useState<SystemConfig>({
    platformName: "KYC Investment Platform",
    maintenanceMode: false,
    registrationEnabled: true,
    kycRequired: true,
    emailNotifications: true,
    smsNotifications: false,
    maxFileSize: 10,
    sessionTimeout: 30,
  })

  const [feeConfig, setFeeConfig] = useState<FeeConfig>({
    // Administrative Fees (percentages)
    luxivanaAdminFee: 5.0,
    platformFee: 1.5,
    paymentProcessingFee: 2.9,
    managementFee: 1.0,
    performanceFee: 15.0,
    
    // Profit Sharing Structure
    developerShare: 15.0,
    investorShare: 80.0,
    
    // Fee Calculation Settings
    feeCalculationMethod: "percentage",
    minimumFee: 100,
    maximumFee: 50000,
    
    // Special Configurations
    accreditedInvestorDiscount: 0.5,
    bulkInvestmentDiscount: 1.0,
    earlyBirdDiscount: 0.25,
  })

  const [isSaving, setIsSaving] = useState(false)

  const handleSave = async () => {
    setIsSaving(true)
    try {
      // Update fee configuration
      FeeConfigurationService.updateConfig(feeConfig, "admin")
      
      // Simulate API call for other settings
      await new Promise((resolve) => setTimeout(resolve, 1000))
      
      // You could add a toast notification here
      console.log("Settings saved successfully")
    } catch (error) {
      console.error("Failed to save settings:", error)
      // You could add error handling here
    } finally {
      setIsSaving(false)
    }
  }

  // Validation for profit sharing structure
  const totalProfitShare = feeConfig.developerShare + feeConfig.investorShare + feeConfig.luxivanaAdminFee
  const isProfitShareValid = Math.abs(totalProfitShare - 100) < 0.01

  // Calculate effective investor return after all fees
  const calculateEffectiveReturn = (grossReturn: number) => {
    const afterAdminFee = grossReturn * (1 - feeConfig.luxivanaAdminFee / 100)
    const afterPlatformFee = afterAdminFee * (1 - feeConfig.platformFee / 100)
    const afterManagementFee = afterPlatformFee * (1 - feeConfig.managementFee / 100)
    return afterManagementFee
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">System Settings</h2>
          <p className="text-gray-600">Configure platform-wide settings and preferences</p>
        </div>
        <Button onClick={handleSave} disabled={isSaving}>
          {isSaving ? "Saving..." : "Save Changes"}
        </Button>
      </div>

      <Tabs defaultValue="general" className="space-y-6">
        <TabsList>
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="fees">Fee Structure</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="w-5 h-5" />
                Platform Configuration
              </CardTitle>
              <CardDescription>Basic platform settings and preferences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="platformName">Platform Name</Label>
                  <Input
                    id="platformName"
                    value={config.platformName}
                    onChange={(e) => setConfig({ ...config, platformName: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="sessionTimeout">Session Timeout (minutes)</Label>
                  <Input
                    id="sessionTimeout"
                    type="number"
                    value={config.sessionTimeout}
                    onChange={(e) => setConfig({ ...config, sessionTimeout: Number.parseInt(e.target.value) })}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Maintenance Mode</Label>
                    <p className="text-sm text-gray-500">Temporarily disable platform access</p>
                  </div>
                  <Switch
                    checked={config.maintenanceMode}
                    onCheckedChange={(checked) => setConfig({ ...config, maintenanceMode: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>User Registration</Label>
                    <p className="text-sm text-gray-500">Allow new user registrations</p>
                  </div>
                  <Switch
                    checked={config.registrationEnabled}
                    onCheckedChange={(checked) => setConfig({ ...config, registrationEnabled: checked })}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="fees" className="space-y-6">
          {!isProfitShareValid && (
            <Alert>
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                Profit sharing structure must total 100%. Current total: {totalProfitShare.toFixed(2)}%
              </AlertDescription>
            </Alert>
          )}

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Percent className="w-5 h-5" />
                Administrative Fee Structure
              </CardTitle>
              <CardDescription>Configure platform fees and revenue sharing</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-medium text-sm text-gray-700">Primary Administrative Fees</h4>
                  
                  <div className="space-y-2">
                    <Label htmlFor="luxivanaAdminFee">Luxivana Administrative Fee (%)</Label>
                    <Input
                      id="luxivanaAdminFee"
                      type="number"
                      step="0.1"
                      min="0"
                      max="20"
                      value={feeConfig.luxivanaAdminFee}
                      onChange={(e) => setFeeConfig({ 
                        ...feeConfig, 
                        luxivanaAdminFee: Number.parseFloat(e.target.value) || 0 
                      })}
                    />
                    <p className="text-xs text-gray-500">Main platform administration fee from profit sharing</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="platformFee">Platform Transaction Fee (%)</Label>
                    <Input
                      id="platformFee"
                      type="number"
                      step="0.1"
                      min="0"
                      max="10"
                      value={feeConfig.platformFee}
                      onChange={(e) => setFeeConfig({ 
                        ...feeConfig, 
                        platformFee: Number.parseFloat(e.target.value) || 0 
                      })}
                    />
                    <p className="text-xs text-gray-500">Transaction processing and platform usage</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="paymentProcessingFee">Payment Processing Fee (%)</Label>
                    <Input
                      id="paymentProcessingFee"
                      type="number"
                      step="0.1"
                      min="0"
                      max="5"
                      value={feeConfig.paymentProcessingFee}
                      onChange={(e) => setFeeConfig({ 
                        ...feeConfig, 
                        paymentProcessingFee: Number.parseFloat(e.target.value) || 0 
                      })}
                    />
                    <p className="text-xs text-gray-500">Stripe/payment gateway fees</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium text-sm text-gray-700">Ongoing Management Fees</h4>
                  
                  <div className="space-y-2">
                    <Label htmlFor="managementFee">Annual Management Fee (%)</Label>
                    <Input
                      id="managementFee"
                      type="number"
                      step="0.1"
                      min="0"
                      max="5"
                      value={feeConfig.managementFee}
                      onChange={(e) => setFeeConfig({ 
                        ...feeConfig, 
                        managementFee: Number.parseFloat(e.target.value) || 0 
                      })}
                    />
                    <p className="text-xs text-gray-500">Annual fee for portfolio management</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="performanceFee">Performance Fee (%)</Label>
                    <Input
                      id="performanceFee"
                      type="number"
                      step="0.1"
                      min="0"
                      max="30"
                      value={feeConfig.performanceFee}
                      onChange={(e) => setFeeConfig({ 
                        ...feeConfig, 
                        performanceFee: Number.parseFloat(e.target.value) || 0 
                      })}
                    />
                    <p className="text-xs text-gray-500">Fee on returns above target performance</p>
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <h4 className="font-medium text-sm text-gray-700 mb-4">Profit Sharing Structure</h4>
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="developerShare">Developer Share (%)</Label>
                    <Input
                      id="developerShare"
                      type="number"
                      step="0.1"
                      min="0"
                      max="50"
                      value={feeConfig.developerShare}
                      onChange={(e) => setFeeConfig({ 
                        ...feeConfig, 
                        developerShare: Number.parseFloat(e.target.value) || 0 
                      })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="investorShare">Investor Share (%)</Label>
                    <Input
                      id="investorShare"
                      type="number"
                      step="0.1"
                      min="50"
                      max="95"
                      value={feeConfig.investorShare}
                      onChange={(e) => setFeeConfig({ 
                        ...feeConfig, 
                        investorShare: Number.parseFloat(e.target.value) || 0 
                      })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Luxivana Share (%)</Label>
                    <Input
                      type="number"
                      value={feeConfig.luxivanaAdminFee}
                      disabled
                      className="bg-gray-50"
                    />
                    <p className="text-xs text-gray-500">Automatically calculated from admin fee</p>
                  </div>
                </div>

                <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between text-sm">
                    <span>Total Allocation:</span>
                    <span className={`font-medium ${isProfitShareValid ? 'text-green-600' : 'text-red-600'}`}>
                      {totalProfitShare.toFixed(2)}%
                    </span>
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <h4 className="font-medium text-sm text-gray-700 mb-4">Special Discounts & Configurations</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="accreditedInvestorDiscount">Accredited Investor Discount (%)</Label>
                    <Input
                      id="accreditedInvestorDiscount"
                      type="number"
                      step="0.1"
                      min="0"
                      max="2"
                      value={feeConfig.accreditedInvestorDiscount}
                      onChange={(e) => setFeeConfig({ 
                        ...feeConfig, 
                        accreditedInvestorDiscount: Number.parseFloat(e.target.value) || 0 
                      })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="bulkInvestmentDiscount">Bulk Investment Discount (%)</Label>
                    <Input
                      id="bulkInvestmentDiscount"
                      type="number"
                      step="0.1"
                      min="0"
                      max="3"
                      value={feeConfig.bulkInvestmentDiscount}
                      onChange={(e) => setFeeConfig({ 
                        ...feeConfig, 
                        bulkInvestmentDiscount: Number.parseFloat(e.target.value) || 0 
                      })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="minimumFee">Minimum Fee (AUD)</Label>
                    <Input
                      id="minimumFee"
                      type="number"
                      min="0"
                      value={feeConfig.minimumFee}
                      onChange={(e) => setFeeConfig({ 
                        ...feeConfig, 
                        minimumFee: Number.parseInt(e.target.value) || 0 
                      })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="maximumFee">Maximum Fee (AUD)</Label>
                    <Input
                      id="maximumFee"
                      type="number"
                      min="0"
                      value={feeConfig.maximumFee}
                      onChange={(e) => setFeeConfig({ 
                        ...feeConfig, 
                        maximumFee: Number.parseInt(e.target.value) || 0 
                      })}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="w-5 h-5" />
                Fee Impact Calculator
              </CardTitle>
              <CardDescription>Preview how current fee structure affects returns</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h5 className="font-medium text-sm">Example Investment: $100,000</h5>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Gross Return (15%):</span>
                      <span className="font-medium">$15,000</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                      <span>Less Admin Fee ({feeConfig.luxivanaAdminFee}%):</span>
                      <span>-${(15000 * feeConfig.luxivanaAdminFee / 100).toFixed(0)}</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                      <span>Less Platform Fee ({feeConfig.platformFee}%):</span>
                      <span>-${(15000 * feeConfig.platformFee / 100).toFixed(0)}</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                      <span>Less Management Fee ({feeConfig.managementFee}%):</span>
                      <span>-${(15000 * feeConfig.managementFee / 100).toFixed(0)}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between font-medium text-green-600">
                      <span>Net Return to Investor:</span>
                      <span>${calculateEffectiveReturn(15000).toFixed(0)}</span>
                    </div>
                    <div className="flex justify-between text-sm text-gray-500">
                      <span>Effective Return Rate:</span>
                      <span>{(calculateEffectiveReturn(15000) / 100000 * 100).toFixed(2)}%</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h5 className="font-medium text-sm">Revenue Distribution Breakdown</h5>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Total Project Profit:</span>
                      <span className="font-medium">$500,000</span>
                    </div>
                    <div className="flex justify-between text-blue-600">
                      <span>Developer ({feeConfig.developerShare}%):</span>
                      <span>${(500000 * feeConfig.developerShare / 100).toFixed(0)}</span>
                    </div>
                    <div className="flex justify-between text-green-600">
                      <span>Investors ({feeConfig.investorShare}%):</span>
                      <span>${(500000 * feeConfig.investorShare / 100).toFixed(0)}</span>
                    </div>
                    <div className="flex justify-between text-purple-600">
                      <span>Luxivana ({feeConfig.luxivanaAdminFee}%):</span>
                      <span>${(500000 * feeConfig.luxivanaAdminFee / 100).toFixed(0)}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between font-medium">
                      <span>Total Distributed:</span>
                      <span>${totalProfitShare.toFixed(0)}%</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Security Settings
              </CardTitle>
              <CardDescription>Configure security and compliance settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Mandatory KYC Verification</Label>
                  <p className="text-sm text-gray-500">Require KYC completion for all users</p>
                </div>
                <Switch
                  checked={config.kycRequired}
                  onCheckedChange={(checked) => setConfig({ ...config, kycRequired: checked })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="maxFileSize">Maximum File Upload Size (MB)</Label>
                <Input
                  id="maxFileSize"
                  type="number"
                  value={config.maxFileSize}
                  onChange={(e) => setConfig({ ...config, maxFileSize: Number.parseInt(e.target.value) })}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="w-5 h-5" />
                Notification Settings
              </CardTitle>
              <CardDescription>Configure system-wide notification preferences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Email Notifications</Label>
                  <p className="text-sm text-gray-500">Send email notifications to users</p>
                </div>
                <Switch
                  checked={config.emailNotifications}
                  onCheckedChange={(checked) => setConfig({ ...config, emailNotifications: checked })}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label>SMS Notifications</Label>
                  <p className="text-sm text-gray-500">Send SMS notifications to users</p>
                </div>
                <Switch
                  checked={config.smsNotifications}
                  onCheckedChange={(checked) => setConfig({ ...config, smsNotifications: checked })}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="integrations" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="w-5 h-5" />
                Third-Party Integrations
              </CardTitle>
              <CardDescription>Manage external service integrations</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h4 className="font-medium">Stripe Identity</h4>
                    <p className="text-sm text-gray-500">KYC verification service</p>
                  </div>
                  <Badge variant="secondary" className="bg-emerald-100 text-emerald-700">
                    Connected
                  </Badge>
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h4 className="font-medium">Email Service</h4>
                    <p className="text-sm text-gray-500">Transactional emails</p>
                  </div>
                  <Badge variant="secondary" className="bg-emerald-100 text-emerald-700">
                    Connected
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
