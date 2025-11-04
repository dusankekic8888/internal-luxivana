"use client"

import React, { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"
import { Progress } from "@/components/ui/progress"
import { CreditCard, DollarSign, Settings, CheckCircle, AlertTriangle, TrendingUp, Clock, Globe, Shield, Zap, Plus, TestTube2, MonitorCheck } from 'lucide-react'
import { format } from 'date-fns'
import { 
  PaymentSystemIntegration, 
  PaymentFee, 
  InvestorPaymentProfile,
  BankAccount,
  DigitalWallet
} from '@/lib/admin-types'

interface PaymentSystemManagementProps {
  paymentSystems: PaymentSystemIntegration[]
  onAddSystem: (system: Partial<PaymentSystemIntegration>) => void
  onUpdateSystem: (systemId: string, updates: Partial<PaymentSystemIntegration>) => void
  onDeleteSystem: (systemId: string) => void
  onTestSystem: (systemId: string) => void
}

export default function PaymentSystemManagement({
  paymentSystems,
  onAddSystem,
  onUpdateSystem,
  onDeleteSystem,
  onTestSystem
}: PaymentSystemManagementProps) {
  const [selectedSystem, setSelectedSystem] = useState<PaymentSystemIntegration | null>(null)
  const [isAddingSystem, setIsAddingSystem] = useState(false)
  const [newSystemData, setNewSystemData] = useState<Partial<PaymentSystemIntegration>>({
    provider: "stripe",
    isActive: true,
    isDefault: false,
    supportedCurrencies: ["AUD"],
    supportedCountries: ["AU"],
    apiCredentials: {
      environment: "sandbox",
      webhookEndpoint: "",
      publicKey: ""
    }
  })

  const getSystemStatusColor = (status: string) => {
    switch (status) {
      case "active": return "default"
      case "inactive": return "secondary"
      case "maintenance": return "secondary"
      case "error": return "destructive"
      default: return "secondary"
    }
  }

  const getSystemStatusIcon = (status: string) => {
    switch (status) {
      case "active": return CheckCircle
      case "inactive": return Clock
      case "maintenance": return Settings
      case "error": return AlertTriangle
      default: return Clock
    }
  }

  const averageUptime = paymentSystems.reduce((sum, system) => sum + system.uptime, 0) / paymentSystems.length

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Payment System Management</h2>
        <p className="text-muted-foreground">Configure and monitor payment gateway integrations for distributions</p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Systems</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {paymentSystems.filter(s => s.status === "active").length}
            </div>
            <p className="text-xs text-muted-foreground">
              {paymentSystems.length} total configured
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Uptime</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{averageUptime.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">Last 30 days</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Transaction Volume</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">AUD $2.1M</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">99.2%</div>
            <p className="text-xs text-muted-foreground">Payment success rate</p>
          </CardContent>
        </Card>
      </div>

      {/* Controls */}
      <div className="flex justify-between items-center">
        <div className="space-x-2">
          <Button 
            onClick={() => setIsAddingSystem(true)}
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Payment System
          </Button>
          <Button variant="outline">
            <MonitorCheck className="mr-2 h-4 w-4" />
            Run Health Check
          </Button>
        </div>
      </div>

      {/* Payment Systems List */}
      <div className="grid gap-4">
        {paymentSystems.map((system) => {
          const StatusIcon = getSystemStatusIcon(system.status)
          return (
            <Card key={system.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center space-x-2">
                      <CreditCard className="h-5 w-5" />
                      <h3 className="font-semibold capitalize">{system.provider}</h3>
                    </div>
                    <div className="flex space-x-2">
                      <Badge variant={getSystemStatusColor(system.status)}>
                        <StatusIcon className="mr-1 h-3 w-3" />
                        {system.status}
                      </Badge>
                      {system.isDefault && (
                        <Badge variant="default">Default</Badge>
                      )}
                      {system.apiCredentials.environment === "sandbox" && (
                        <Badge variant="outline">Sandbox</Badge>
                      )}
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => onTestSystem(system.id)}
                    >
                      <TestTube2 className="mr-1 h-3 w-3" />
                      Test
                    </Button>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => setSelectedSystem(system)}
                        >
                          <Settings className="mr-1 h-3 w-3" />
                          Configure
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                        <PaymentSystemConfigDialog
                          system={system}
                          onUpdate={(updates) => {
                            onUpdateSystem(system.id, updates)
                            setSelectedSystem(null)
                          }}
                          onDelete={() => {
                            onDeleteSystem(system.id)
                            setSelectedSystem(null)
                          }}
                        />
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Currencies:</span>
                    <div>{system.supportedCurrencies.join(', ')}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Countries:</span>
                    <div>{system.supportedCountries.length} supported</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Uptime:</span>
                    <div className="flex items-center space-x-1">
                      <span>{system.uptime}%</span>
                      <Progress value={system.uptime} className="h-2 w-16" />
                    </div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Last Check:</span>
                    <div>{format(system.lastHealthCheck, 'MMM dd, HH:mm')}</div>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {system.capabilities.instantTransfer && (
                    <Badge variant="outline">
                      <Zap className="mr-1 h-3 w-3" />
                      Instant Transfer
                    </Badge>
                  )}
                  {system.capabilities.scheduledPayments && (
                    <Badge variant="outline">
                      <Clock className="mr-1 h-3 w-3" />
                      Scheduled
                    </Badge>
                  )}
                  {system.capabilities.internationalTransfers && (
                    <Badge variant="outline">
                      <Globe className="mr-1 h-3 w-3" />
                      International
                    </Badge>
                  )}
                  {system.capabilities.bulkPayments && (
                    <Badge variant="outline">Bulk Payments</Badge>
                  )}
                </div>

                {system.transactionFees.length > 0 && (
                  <div className="mt-4 text-sm">
                    <span className="text-muted-foreground">Transaction Fees:</span>
                    <div className="flex space-x-4">
                      {system.transactionFees.map((fee, index) => (
                        <span key={index}>
                          {fee.domesticRate}% domestic
                          {fee.internationalRate && `, ${fee.internationalRate}% international`}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )
        })}

        {paymentSystems.length === 0 && (
          <Card>
            <CardContent className="text-center py-8">
              <CreditCard className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No Payment Systems Configured</h3>
              <p className="text-muted-foreground mb-4">
                Add a payment gateway to start processing distributions
              </p>
              <Button onClick={() => setIsAddingSystem(true)}>
                <Plus className="mr-2 h-4 w-4" />
                Add Payment System
              </Button>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Add System Dialog */}
      <Dialog open={isAddingSystem} onOpenChange={setIsAddingSystem}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Add Payment System</DialogTitle>
            <DialogDescription>
              Configure a new payment gateway for processing distributions
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Provider</Label>
                <Select 
                  value={newSystemData.provider} 
                  onValueChange={(value) => setNewSystemData({...newSystemData, provider: value as any})}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="stripe">Stripe</SelectItem>
                    <SelectItem value="paypal">PayPal</SelectItem>
                    <SelectItem value="adyen">Adyen</SelectItem>
                    <SelectItem value="square">Square</SelectItem>
                    <SelectItem value="bank_transfer">Bank Transfer</SelectItem>
                    <SelectItem value="custom">Custom Integration</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Environment</Label>
                <Select 
                  value={newSystemData.apiCredentials?.environment} 
                  onValueChange={(value) => setNewSystemData({
                    ...newSystemData, 
                    apiCredentials: {...newSystemData.apiCredentials, environment: value as any}
                  })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sandbox">Sandbox</SelectItem>
                    <SelectItem value="production">Production</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Switch 
                checked={newSystemData.isActive} 
                onCheckedChange={(checked) => setNewSystemData({...newSystemData, isActive: checked})}
              />
              <Label>Activate immediately</Label>
            </div>

            <div className="flex items-center space-x-2">
              <Switch 
                checked={newSystemData.isDefault} 
                onCheckedChange={(checked) => setNewSystemData({...newSystemData, isDefault: checked})}
              />
              <Label>Set as default payment method</Label>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddingSystem(false)}>
              Cancel
            </Button>
            <Button onClick={() => {
              onAddSystem(newSystemData)
              setIsAddingSystem(false)
              setNewSystemData({
                provider: "stripe",
                isActive: true,
                isDefault: false,
                supportedCurrencies: ["AUD"],
                supportedCountries: ["AU"],
                apiCredentials: {
                  environment: "sandbox",
                  webhookEndpoint: "",
                  publicKey: ""
                }
              })
            }}>
              Add System
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

function PaymentSystemConfigDialog({
  system,
  onUpdate,
  onDelete
}: {
  system: PaymentSystemIntegration
  onUpdate: (updates: Partial<PaymentSystemIntegration>) => void
  onDelete: () => void
}) {
  const [editedSystem, setEditedSystem] = useState<PaymentSystemIntegration>({...system})

  return (
    <>
      <DialogHeader>
        <DialogTitle>Configure {system.provider}</DialogTitle>
        <DialogDescription>
          Manage settings and configuration for this payment system
        </DialogDescription>
      </DialogHeader>

      <Tabs defaultValue="general" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="api">API Settings</TabsTrigger>
          <TabsTrigger value="fees">Fee Structure</TabsTrigger>
          <TabsTrigger value="limits">Limits</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-4 mt-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Status</Label>
              <Select 
                value={editedSystem.status} 
                onValueChange={(value) => setEditedSystem({...editedSystem, status: value as any})}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                  <SelectItem value="maintenance">Maintenance</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Environment</Label>
              <Select 
                value={editedSystem.apiCredentials.environment} 
                onValueChange={(value) => setEditedSystem({
                  ...editedSystem, 
                  apiCredentials: {...editedSystem.apiCredentials, environment: value as any}
                })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sandbox">Sandbox</SelectItem>
                  <SelectItem value="production">Production</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Switch 
                checked={editedSystem.isActive} 
                onCheckedChange={(checked) => setEditedSystem({...editedSystem, isActive: checked})}
              />
              <Label>System is active</Label>
            </div>

            <div className="flex items-center space-x-2">
              <Switch 
                checked={editedSystem.isDefault} 
                onCheckedChange={(checked) => setEditedSystem({...editedSystem, isDefault: checked})}
              />
              <Label>Default payment method</Label>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Supported Currencies</Label>
            <Input 
              value={editedSystem.supportedCurrencies.join(', ')} 
              placeholder="AUD, USD, EUR"
              onChange={(e) => setEditedSystem({
                ...editedSystem, 
                supportedCurrencies: e.target.value.split(',').map(c => c.trim())
              })}
            />
          </div>

          <div className="space-y-2">
            <Label>Supported Countries</Label>
            <Input 
              value={editedSystem.supportedCountries.join(', ')} 
              placeholder="AU, US, UK"
              onChange={(e) => setEditedSystem({
                ...editedSystem, 
                supportedCountries: e.target.value.split(',').map(c => c.trim())
              })}
            />
          </div>
        </TabsContent>

        <TabsContent value="api" className="space-y-4 mt-4">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Public Key</Label>
              <Input 
                type="password"
                value={editedSystem.apiCredentials.publicKey || ''} 
                placeholder="pk_live_..."
                onChange={(e) => setEditedSystem({
                  ...editedSystem, 
                  apiCredentials: {...editedSystem.apiCredentials, publicKey: e.target.value}
                })}
              />
            </div>

            <div className="space-y-2">
              <Label>Webhook Endpoint</Label>
              <Input 
                value={editedSystem.apiCredentials.webhookEndpoint || ''} 
                placeholder="https://yourdomain.com/webhook"
                onChange={(e) => setEditedSystem({
                  ...editedSystem, 
                  apiCredentials: {...editedSystem.apiCredentials, webhookEndpoint: e.target.value}
                })}
              />
            </div>
          </div>
        </TabsContent>

        <TabsContent value="fees" className="space-y-4 mt-4">
          <div className="space-y-4">
            <h4 className="font-medium">Transaction Fees</h4>
            {editedSystem.transactionFees.map((fee, index) => (
              <div key={index} className="grid grid-cols-3 gap-4 p-3 border rounded">
                <div className="space-y-2">
                  <Label>Domestic Rate (%)</Label>
                  <Input 
                    type="number" 
                    step="0.01"
                    value={fee.domesticRate || ''} 
                    onChange={(e) => {
                      const newFees = [...editedSystem.transactionFees]
                      newFees[index] = {...fee, domesticRate: parseFloat(e.target.value)}
                      setEditedSystem({...editedSystem, transactionFees: newFees})
                    }}
                  />
                </div>
                <div className="space-y-2">
                  <Label>International Rate (%)</Label>
                  <Input 
                    type="number" 
                    step="0.01"
                    value={fee.internationalRate || ''} 
                    onChange={(e) => {
                      const newFees = [...editedSystem.transactionFees]
                      newFees[index] = {...fee, internationalRate: parseFloat(e.target.value)}
                      setEditedSystem({...editedSystem, transactionFees: newFees})
                    }}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Description</Label>
                  <Input 
                    value={fee.description} 
                    onChange={(e) => {
                      const newFees = [...editedSystem.transactionFees]
                      newFees[index] = {...fee, description: e.target.value}
                      setEditedSystem({...editedSystem, transactionFees: newFees})
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="limits" className="space-y-4 mt-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Daily Limit ($)</Label>
              <Input 
                type="number"
                value={editedSystem.dailyLimit || ''} 
                onChange={(e) => setEditedSystem({...editedSystem, dailyLimit: parseInt(e.target.value)})}
              />
            </div>
            <div className="space-y-2">
              <Label>Monthly Limit ($)</Label>
              <Input 
                type="number"
                value={editedSystem.monthlyLimit || ''} 
                onChange={(e) => setEditedSystem({...editedSystem, monthlyLimit: parseInt(e.target.value)})}
              />
            </div>
            <div className="space-y-2">
              <Label>Per Transaction Limit ($)</Label>
              <Input 
                type="number"
                value={editedSystem.perTransactionLimit || ''} 
                onChange={(e) => setEditedSystem({...editedSystem, perTransactionLimit: parseInt(e.target.value)})}
              />
            </div>
            <div className="space-y-2">
              <Label>Minimum Amount ($)</Label>
              <Input 
                type="number"
                value={editedSystem.minimumAmount || ''} 
                onChange={(e) => setEditedSystem({...editedSystem, minimumAmount: parseInt(e.target.value)})}
              />
            </div>
          </div>
        </TabsContent>
      </Tabs>

      <DialogFooter className="flex justify-between">
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="destructive">Delete System</Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete Payment System</AlertDialogTitle>
              <AlertDialogDescription>
                This will permanently delete this payment system configuration. This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={onDelete}>Delete</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        <div className="space-x-2">
          <Button variant="outline" onClick={() => setEditedSystem({...system})}>
            Reset
          </Button>
          <Button onClick={() => onUpdate(editedSystem)}>
            Save Changes
          </Button>
        </div>
      </DialogFooter>
    </>
  )
}