"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Settings,
  Building,
  Users,
  Bell,
  CreditCard,
  Shield,
  FileText,
  Calendar,
  Mail,
  Smartphone,
  Globe,
  Lock,
  Key,
  Download,
  Upload,
  Trash2,
  Copy,
  Eye,
  EyeOff
} from "lucide-react"

interface PropertySettingsProps {
  propertyId: string
  propertyName: string
}

export function PropertySettings({ propertyId, propertyName }: PropertySettingsProps) {
  const [activeTab, setActiveTab] = useState("general")
  const [showApiKeys, setShowApiKeys] = useState(false)
  
  // Mock settings data - replace with actual API calls
  const [settings, setSettings] = useState({
    general: {
      name: propertyName,
      description: "Premium residential property with modern amenities",
      propertyType: "residential",
      address: "123 Main Street, Downtown, City",
      units: 24,
      buildingYear: 2018,
      timezone: "America/New_York",
      currency: "USD",
      language: "en"
    },
    notifications: {
      emailNotifications: true,
      smsNotifications: false,
      pushNotifications: true,
      weeklyReports: true,
      monthlyReports: true,
      maintenanceAlerts: true,
      complianceReminders: true,
      financialUpdates: true,
      tenantUpdates: false,
      investorUpdates: true,
      notificationFrequency: "immediate"
    },
    financial: {
      autoCalculateRoi: true,
      defaultCurrency: "USD",
      taxYear: "2024",
      accountingMethod: "accrual",
      depreciation: true,
      autoGenerateReports: true,
      reportFrequency: "monthly",
      paymentReminders: true,
      lateFeesEnabled: true,
      lateFeePercentage: 5
    },
    access: {
      managerEmails: ["property.manager@email.com"],
      investorAccess: true,
      developerAccess: true,
      auditorAccess: false,
      publicReports: true,
      dataRetentionYears: 7,
      twoFactorAuth: true,
      apiAccess: true
    },
    integration: {
      stripeEnabled: true,
      paypalEnabled: false,
      bankTransferEnabled: true,
      quickbooksIntegration: false,
      slackNotifications: false,
      emailProvider: "sendgrid",
      smsProvider: "twilio",
      storageProvider: "aws"
    }
  })

  const handleSettingChange = (category: string, key: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category as keyof typeof prev],
        [key]: value
      }
    }))
  }

  const exportSettings = () => {
    const dataStr = JSON.stringify(settings, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${propertyId}-settings.json`
    link.click()
  }

  const resetToDefaults = () => {
    // Reset to default settings
    console.log("Resetting to defaults...")
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Property Settings</h1>
          <p className="text-muted-foreground">{propertyName}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={exportSettings}>
            <Download className="h-4 w-4 mr-2" />
            Export Settings
          </Button>
          <Button variant="outline">
            <Upload className="h-4 w-4 mr-2" />
            Import Settings
          </Button>
          <Button>
            Save Changes
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="financial">Financial</TabsTrigger>
          <TabsTrigger value="access">Access & Security</TabsTrigger>
          <TabsTrigger value="integration">Integrations</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building className="h-5 w-5" />
                Property Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="property-name">Property Name</Label>
                  <Input 
                    id="property-name"
                    value={settings.general.name}
                    onChange={(e) => handleSettingChange('general', 'name', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="property-type">Property Type</Label>
                  <Select 
                    value={settings.general.propertyType}
                    onValueChange={(value) => handleSettingChange('general', 'propertyType', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="residential">Residential</SelectItem>
                      <SelectItem value="commercial">Commercial</SelectItem>
                      <SelectItem value="mixed_use">Mixed Use</SelectItem>
                      <SelectItem value="industrial">Industrial</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea 
                  id="description"
                  value={settings.general.description}
                  onChange={(e) => handleSettingChange('general', 'description', e.target.value)}
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Address</Label>
                <Input 
                  id="address"
                  value={settings.general.address}
                  onChange={(e) => handleSettingChange('general', 'address', e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="units">Total Units</Label>
                  <Input 
                    id="units"
                    type="number"
                    value={settings.general.units}
                    onChange={(e) => handleSettingChange('general', 'units', parseInt(e.target.value))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="building-year">Building Year</Label>
                  <Input 
                    id="building-year"
                    type="number"
                    value={settings.general.buildingYear}
                    onChange={(e) => handleSettingChange('general', 'buildingYear', parseInt(e.target.value))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="timezone">Timezone</Label>
                  <Select 
                    value={settings.general.timezone}
                    onValueChange={(value) => handleSettingChange('general', 'timezone', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="America/New_York">Eastern Time</SelectItem>
                      <SelectItem value="America/Chicago">Central Time</SelectItem>
                      <SelectItem value="America/Denver">Mountain Time</SelectItem>
                      <SelectItem value="America/Los_Angeles">Pacific Time</SelectItem>
                      <SelectItem value="Europe/London">GMT</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="currency">Default Currency</Label>
                  <Select 
                    value={settings.general.currency}
                    onValueChange={(value) => handleSettingChange('general', 'currency', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="USD">USD - US Dollar</SelectItem>
                      <SelectItem value="EUR">EUR - Euro</SelectItem>
                      <SelectItem value="GBP">GBP - British Pound</SelectItem>
                      <SelectItem value="CAD">CAD - Canadian Dollar</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="language">Language</Label>
                  <Select 
                    value={settings.general.language}
                    onValueChange={(value) => handleSettingChange('general', 'language', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="es">Spanish</SelectItem>
                      <SelectItem value="fr">French</SelectItem>
                      <SelectItem value="de">German</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Notification Preferences
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Communication Channels */}
              <div className="space-y-4">
                <h4 className="font-semibold">Communication Channels</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Mail className="h-4 w-4" />
                      <div>
                        <p className="font-medium">Email Notifications</p>
                        <p className="text-sm text-muted-foreground">Receive notifications via email</p>
                      </div>
                    </div>
                    <Switch 
                      checked={settings.notifications.emailNotifications}
                      onCheckedChange={(checked) => handleSettingChange('notifications', 'emailNotifications', checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Smartphone className="h-4 w-4" />
                      <div>
                        <p className="font-medium">SMS Notifications</p>
                        <p className="text-sm text-muted-foreground">Receive urgent notifications via SMS</p>
                      </div>
                    </div>
                    <Switch 
                      checked={settings.notifications.smsNotifications}
                      onCheckedChange={(checked) => handleSettingChange('notifications', 'smsNotifications', checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Bell className="h-4 w-4" />
                      <div>
                        <p className="font-medium">Push Notifications</p>
                        <p className="text-sm text-muted-foreground">Browser push notifications</p>
                      </div>
                    </div>
                    <Switch 
                      checked={settings.notifications.pushNotifications}
                      onCheckedChange={(checked) => handleSettingChange('notifications', 'pushNotifications', checked)}
                    />
                  </div>
                </div>
              </div>

              <Separator />

              {/* Notification Types */}
              <div className="space-y-4">
                <h4 className="font-semibold">Notification Types</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { key: 'maintenanceAlerts', label: 'Maintenance Alerts', desc: 'Urgent repair and maintenance notifications' },
                    { key: 'complianceReminders', label: 'Compliance Reminders', desc: 'Regulatory and compliance deadline alerts' },
                    { key: 'financialUpdates', label: 'Financial Updates', desc: 'Income, expense, and payment notifications' },
                    { key: 'tenantUpdates', label: 'Tenant Updates', desc: 'Tenant-related notifications and changes' },
                    { key: 'investorUpdates', label: 'Investor Updates', desc: 'Investor communication and report notifications' },
                    { key: 'weeklyReports', label: 'Weekly Reports', desc: 'Automated weekly summary reports' },
                    { key: 'monthlyReports', label: 'Monthly Reports', desc: 'Comprehensive monthly financial reports' }
                  ].map((notification) => (
                    <div key={notification.key} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">{notification.label}</p>
                        <p className="text-xs text-muted-foreground">{notification.desc}</p>
                      </div>
                      <Switch 
                        checked={settings.notifications[notification.key as keyof typeof settings.notifications] as boolean}
                        onCheckedChange={(checked) => handleSettingChange('notifications', notification.key, checked)}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Notification Timing */}
              <div className="space-y-4">
                <h4 className="font-semibold">Notification Timing</h4>
                <div className="space-y-2">
                  <Label htmlFor="frequency">Default Frequency</Label>
                  <Select 
                    value={settings.notifications.notificationFrequency}
                    onValueChange={(value) => handleSettingChange('notifications', 'notificationFrequency', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="immediate">Immediate</SelectItem>
                      <SelectItem value="hourly">Hourly Digest</SelectItem>
                      <SelectItem value="daily">Daily Digest</SelectItem>
                      <SelectItem value="weekly">Weekly Summary</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="financial" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                Financial Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Calculation Settings */}
              <div className="space-y-4">
                <h4 className="font-semibold">Calculation Settings</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Auto-Calculate ROI</p>
                      <p className="text-sm text-muted-foreground">Automatically calculate return on investment metrics</p>
                    </div>
                    <Switch 
                      checked={settings.financial.autoCalculateRoi}
                      onCheckedChange={(checked) => handleSettingChange('financial', 'autoCalculateRoi', checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Enable Depreciation</p>
                      <p className="text-sm text-muted-foreground">Include property depreciation in calculations</p>
                    </div>
                    <Switch 
                      checked={settings.financial.depreciation}
                      onCheckedChange={(checked) => handleSettingChange('financial', 'depreciation', checked)}
                    />
                  </div>
                </div>
              </div>

              <Separator />

              {/* Accounting Settings */}
              <div className="space-y-4">
                <h4 className="font-semibold">Accounting Settings</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="accounting-method">Accounting Method</Label>
                    <Select 
                      value={settings.financial.accountingMethod}
                      onValueChange={(value) => handleSettingChange('financial', 'accountingMethod', value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="accrual">Accrual</SelectItem>
                        <SelectItem value="cash">Cash</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="tax-year">Tax Year</Label>
                    <Select 
                      value={settings.financial.taxYear}
                      onValueChange={(value) => handleSettingChange('financial', 'taxYear', value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="2024">2024</SelectItem>
                        <SelectItem value="2025">2025</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Report Settings */}
              <div className="space-y-4">
                <h4 className="font-semibold">Report Settings</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Auto-Generate Reports</p>
                      <p className="text-sm text-muted-foreground">Automatically generate financial reports</p>
                    </div>
                    <Switch 
                      checked={settings.financial.autoGenerateReports}
                      onCheckedChange={(checked) => handleSettingChange('financial', 'autoGenerateReports', checked)}
                    />
                  </div>
                </div>
                
                {settings.financial.autoGenerateReports && (
                  <div className="space-y-2">
                    <Label htmlFor="report-frequency">Report Frequency</Label>
                    <Select 
                      value={settings.financial.reportFrequency}
                      onValueChange={(value) => handleSettingChange('financial', 'reportFrequency', value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="monthly">Monthly</SelectItem>
                        <SelectItem value="quarterly">Quarterly</SelectItem>
                        <SelectItem value="yearly">Yearly</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}
              </div>

              <Separator />

              {/* Payment Settings */}
              <div className="space-y-4">
                <h4 className="font-semibold">Payment Settings</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Payment Reminders</p>
                      <p className="text-sm text-muted-foreground">Send automated payment reminders</p>
                    </div>
                    <Switch 
                      checked={settings.financial.paymentReminders}
                      onCheckedChange={(checked) => handleSettingChange('financial', 'paymentReminders', checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Late Fees</p>
                      <p className="text-sm text-muted-foreground">Enable automatic late fee calculations</p>
                    </div>
                    <Switch 
                      checked={settings.financial.lateFeesEnabled}
                      onCheckedChange={(checked) => handleSettingChange('financial', 'lateFeesEnabled', checked)}
                    />
                  </div>
                </div>
                
                {settings.financial.lateFeesEnabled && (
                  <div className="space-y-2">
                    <Label htmlFor="late-fee-percentage">Late Fee Percentage</Label>
                    <Input 
                      id="late-fee-percentage"
                      type="number"
                      value={settings.financial.lateFeePercentage}
                      onChange={(e) => handleSettingChange('financial', 'lateFeePercentage', parseFloat(e.target.value))}
                      min="0"
                      max="100"
                      step="0.1"
                    />
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="access" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Access Control & Security
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* User Access */}
              <div className="space-y-4">
                <h4 className="font-semibold">User Access</h4>
                <div className="space-y-3">
                  <div>
                    <Label htmlFor="manager-emails">Property Manager Emails</Label>
                    <div className="mt-2 space-y-2">
                      {settings.access.managerEmails.map((email, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <Input value={email} readOnly />
                          <Button size="sm" variant="outline">
                            <Copy className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                      <Button variant="outline" size="sm">
                        <Users className="h-4 w-4 mr-2" />
                        Add Manager
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Access Permissions */}
              <div className="space-y-4">
                <h4 className="font-semibold">Access Permissions</h4>
                <div className="space-y-3">
                  {[
                    { key: 'investorAccess', label: 'Investor Access', desc: 'Allow investors to view reports and documents' },
                    { key: 'developerAccess', label: 'Developer Access', desc: 'Allow developers to view project progress' },
                    { key: 'auditorAccess', label: 'Auditor Access', desc: 'Allow auditors to view financial records' },
                    { key: 'publicReports', label: 'Public Reports', desc: 'Make basic reports publicly accessible' }
                  ].map((permission) => (
                    <div key={permission.key} className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">{permission.label}</p>
                        <p className="text-sm text-muted-foreground">{permission.desc}</p>
                      </div>
                      <Switch 
                        checked={settings.access[permission.key as keyof typeof settings.access] as boolean}
                        onCheckedChange={(checked) => handleSettingChange('access', permission.key, checked)}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Security Settings */}
              <div className="space-y-4">
                <h4 className="font-semibold">Security Settings</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Two-Factor Authentication</p>
                      <p className="text-sm text-muted-foreground">Require 2FA for sensitive operations</p>
                    </div>
                    <Switch 
                      checked={settings.access.twoFactorAuth}
                      onCheckedChange={(checked) => handleSettingChange('access', 'twoFactorAuth', checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">API Access</p>
                      <p className="text-sm text-muted-foreground">Enable API access for integrations</p>
                    </div>
                    <Switch 
                      checked={settings.access.apiAccess}
                      onCheckedChange={(checked) => handleSettingChange('access', 'apiAccess', checked)}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="data-retention">Data Retention (Years)</Label>
                  <Input 
                    id="data-retention"
                    type="number"
                    value={settings.access.dataRetentionYears}
                    onChange={(e) => handleSettingChange('access', 'dataRetentionYears', parseInt(e.target.value))}
                    min="1"
                    max="50"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="integration" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5" />
                Third-Party Integrations
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Payment Providers */}
              <div className="space-y-4">
                <h4 className="font-semibold">Payment Providers</h4>
                <div className="space-y-3">
                  {[
                    { key: 'stripeEnabled', label: 'Stripe', desc: 'Online payments and subscriptions', icon: CreditCard },
                    { key: 'paypalEnabled', label: 'PayPal', desc: 'PayPal payments and transfers', icon: CreditCard },
                    { key: 'bankTransferEnabled', label: 'Bank Transfer', desc: 'Direct bank transfers', icon: CreditCard }
                  ].map((provider) => (
                    <div key={provider.key} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <provider.icon className="h-5 w-5" />
                        <div>
                          <p className="font-medium">{provider.label}</p>
                          <p className="text-sm text-muted-foreground">{provider.desc}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Switch 
                          checked={settings.integration[provider.key as keyof typeof settings.integration] as boolean}
                          onCheckedChange={(checked) => handleSettingChange('integration', provider.key, checked)}
                        />
                        {settings.integration[provider.key as keyof typeof settings.integration] && (
                          <Button size="sm" variant="outline">
                            Configure
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Business Tools */}
              <div className="space-y-4">
                <h4 className="font-semibold">Business Tools</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <FileText className="h-5 w-5" />
                      <div>
                        <p className="font-medium">QuickBooks Integration</p>
                        <p className="text-sm text-muted-foreground">Sync financial data with QuickBooks</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Switch 
                        checked={settings.integration.quickbooksIntegration}
                        onCheckedChange={(checked) => handleSettingChange('integration', 'quickbooksIntegration', checked)}
                      />
                      <Button size="sm" variant="outline">
                        Connect
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Communication Tools */}
              <div className="space-y-4">
                <h4 className="font-semibold">Communication Tools</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <Bell className="h-5 w-5" />
                      <div>
                        <p className="font-medium">Slack Notifications</p>
                        <p className="text-sm text-muted-foreground">Send alerts to Slack channels</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Switch 
                        checked={settings.integration.slackNotifications}
                        onCheckedChange={(checked) => handleSettingChange('integration', 'slackNotifications', checked)}
                      />
                      <Button size="sm" variant="outline">
                        Configure
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Service Providers */}
              <div className="space-y-4">
                <h4 className="font-semibold">Service Providers</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email-provider">Email Provider</Label>
                    <Select 
                      value={settings.integration.emailProvider}
                      onValueChange={(value) => handleSettingChange('integration', 'emailProvider', value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="sendgrid">SendGrid</SelectItem>
                        <SelectItem value="mailgun">Mailgun</SelectItem>
                        <SelectItem value="ses">Amazon SES</SelectItem>
                        <SelectItem value="postmark">Postmark</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="sms-provider">SMS Provider</Label>
                    <Select 
                      value={settings.integration.smsProvider}
                      onValueChange={(value) => handleSettingChange('integration', 'smsProvider', value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="twilio">Twilio</SelectItem>
                        <SelectItem value="nexmo">Nexmo</SelectItem>
                        <SelectItem value="aws-sns">AWS SNS</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="storage-provider">Storage Provider</Label>
                  <Select 
                    value={settings.integration.storageProvider}
                    onValueChange={(value) => handleSettingChange('integration', 'storageProvider', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="aws">Amazon S3</SelectItem>
                      <SelectItem value="gcp">Google Cloud Storage</SelectItem>
                      <SelectItem value="azure">Azure Storage</SelectItem>
                      <SelectItem value="dropbox">Dropbox Business</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Separator />

              {/* API Keys */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold">API Keys & Credentials</h4>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setShowApiKeys(!showApiKeys)}
                  >
                    {showApiKeys ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    {showApiKeys ? 'Hide' : 'Show'} Keys
                  </Button>
                </div>
                {showApiKeys && (
                  <div className="space-y-3 p-4 bg-muted/50 rounded-lg">
                    <div className="space-y-2">
                      <Label htmlFor="api-key">API Key</Label>
                      <div className="flex gap-2">
                        <Input 
                          id="api-key"
                          value="sk_live_***************************"
                          readOnly
                        />
                        <Button size="sm" variant="outline">
                          <Copy className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="webhook-url">Webhook URL</Label>
                      <div className="flex gap-2">
                        <Input 
                          id="webhook-url"
                          value="https://api.property.com/webhooks/property_123"
                          readOnly
                        />
                        <Button size="sm" variant="outline">
                          <Copy className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      <Key className="h-4 w-4 mr-2" />
                      Regenerate Keys
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Danger Zone */}
      <Card className="border-red-200">
        <CardHeader>
          <CardTitle className="text-red-600">Danger Zone</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium">Reset to Default Settings</h4>
              <p className="text-sm text-muted-foreground">
                This will reset all settings to their default values. This action cannot be undone.
              </p>
            </div>
            <Button variant="outline" className="text-red-600 border-red-200" onClick={resetToDefaults}>
              Reset Settings
            </Button>
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium">Delete Property</h4>
              <p className="text-sm text-muted-foreground">
                Permanently delete this property and all associated data. This action cannot be undone.
              </p>
            </div>
            <Button variant="destructive">
              <Trash2 className="h-4 w-4 mr-2" />
              Delete Property
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}