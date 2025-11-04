"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { 
  Snowflake,
  Play,
  Timer,
  AlertTriangle,
  CheckCircle,
  TrendingDown,
  DollarSign,
  Users,
  Calendar,
  Activity,
  Edit,
  Trash2
} from "lucide-react"
import { OrderFreeze, SellOrder, BuyOrder, Project } from "@/lib/admin-types"
import { format, differenceInHours, addDays, isAfter } from "date-fns"

interface OrderFreezeManagementProps {
  orderFreezes: OrderFreeze[]
  sellOrders: SellOrder[]
  buyOrders: BuyOrder[]
  projects: Project[]
  onCreateFreeze: (freeze: Partial<OrderFreeze>) => void
  onUpdateFreeze: (freezeId: string, updates: Partial<OrderFreeze>) => void
  onCancelFreeze: (freezeId: string, reason?: string) => void
  onExtendFreeze: (freezeId: string, additionalHours: number, reason: string) => void
}

export function OrderFreezeManagement({
  orderFreezes,
  sellOrders,
  buyOrders,
  projects,
  onCreateFreeze,
  onUpdateFreeze,
  onCancelFreeze,
  onExtendFreeze
}: OrderFreezeManagementProps) {
  const [createDialog, setCreateDialog] = useState(false)
  const [extendDialog, setExtendDialog] = useState(false)
  const [selectedFreeze, setSelectedFreeze] = useState<OrderFreeze | null>(null)
  
  const [freezeForm, setFreezeForm] = useState({
    projectId: "",
    projectName: "",
    freezeType: "all_orders" as const,
    reason: "",
    duration: "24",
    notifyInvestors: true
  })

  const [extendForm, setExtendForm] = useState({
    additionalHours: "24",
    reason: ""
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-red-100 text-red-800"
      case "scheduled": return "bg-yellow-100 text-yellow-800"
      case "completed": return "bg-gray-100 text-gray-800"
      case "cancelled": return "bg-blue-100 text-blue-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getFreezeTypeLabel = (type: string) => {
    switch (type) {
      case "all_orders": return "All Orders"
      case "sell_orders": return "Sell Orders Only"
      case "buy_orders": return "Buy Orders Only"
      case "new_investments": return "New Investments"
      default: return type
    }
  }

  const getTimeRemaining = (endDate: Date) => {
    const now = new Date()
    if (isAfter(now, endDate)) return "Expired"
    
    const hoursRemaining = differenceInHours(endDate, now)
    if (hoursRemaining < 24) {
      return `${hoursRemaining}h remaining`
    } else {
      const daysRemaining = Math.floor(hoursRemaining / 24)
      return `${daysRemaining}d remaining`
    }
  }

  const getAffectedOrders = (freeze: OrderFreeze) => {
    let affected = 0
    const projectOrders = [...sellOrders, ...buyOrders].filter(order => 
      order.projectName.includes(freeze.projectName) && order.status === "active"
    )

    switch (freeze.freezeType) {
      case "all_orders":
        affected = projectOrders.length
        break
      case "sell_orders":
        affected = sellOrders.filter(order => 
          order.projectName.includes(freeze.projectName) && order.status === "active"
        ).length
        break
      case "buy_orders":
        affected = buyOrders.filter(order => 
          order.projectName && order.projectName.includes(freeze.projectName) && order.status === "active"
        ).length
        break
      case "new_investments":
        // This would be calculated based on new investment orders
        affected = 0
        break
    }

    return affected
  }

  const getTotalValueFrozen = (freeze: OrderFreeze) => {
    const projectOrders = [...sellOrders, ...buyOrders].filter(order => 
      order.projectName.includes(freeze.projectName) && order.status === "active"
    )

    let totalValue = 0
    switch (freeze.freezeType) {
      case "all_orders":
        totalValue = projectOrders.reduce((sum, order) => {
          if ('tokenAmount' in order) {
            return sum + (order.tokenAmount * ('askingPrice' in order ? order.askingPrice : order.bidPrice))
          }
          return sum
        }, 0)
        break
      case "sell_orders":
        totalValue = sellOrders
          .filter(order => order.projectName.includes(freeze.projectName) && order.status === "active")
          .reduce((sum, order) => sum + (order.tokenAmount * order.askingPrice), 0)
        break
      case "buy_orders":
        totalValue = buyOrders
          .filter(order => order.projectName && order.projectName.includes(freeze.projectName) && order.status === "active")
          .reduce((sum, order) => sum + (order.tokenAmount * order.bidPrice), 0)
        break
    }

    return totalValue
  }

  const handleCreateFreeze = () => {
    if (!freezeForm.projectId || !freezeForm.reason) return

    const startDate = new Date()
    const endDate = addDays(startDate, parseInt(freezeForm.duration) / 24)

    onCreateFreeze({
      projectId: freezeForm.projectId,
      projectName: freezeForm.projectName,
      freezeType: freezeForm.freezeType,
      reason: freezeForm.reason,
      startDate,
      endDate,
      status: "active"
    })

    setCreateDialog(false)
    setFreezeForm({
      projectId: "",
      projectName: "",
      freezeType: "all_orders",
      reason: "",
      duration: "24",
      notifyInvestors: true
    })
  }

  const handleExtendFreeze = () => {
    if (!selectedFreeze || !extendForm.additionalHours || !extendForm.reason) return

    onExtendFreeze(
      selectedFreeze.id,
      parseInt(extendForm.additionalHours),
      extendForm.reason
    )

    setExtendDialog(false)
    setExtendForm({ additionalHours: "24", reason: "" })
    setSelectedFreeze(null)
  }

  // Filter freezes by status
  const activeFreezes = orderFreezes.filter(f => f.status === "active")
  const expiredFreezes = orderFreezes.filter(f => f.status === "expired")
  const cancelledFreezes = orderFreezes.filter(f => f.status === "cancelled")

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Snowflake className="h-5 w-5" />
            Order Freeze Management
          </h3>
          <p className="text-sm text-muted-foreground">
            Control and monitor trading restrictions across projects
          </p>
        </div>
        <Dialog open={createDialog} onOpenChange={setCreateDialog}>
          <DialogTrigger asChild>
            <Button>
              <Snowflake className="h-4 w-4 mr-1" />
              Create Freeze
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create Trading Freeze</DialogTitle>
              <DialogDescription>
                Temporarily suspend trading for a specific project and order type
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="freeze-project">Project</Label>
                  <Select 
                    value={freezeForm.projectId} 
                    onValueChange={(value) => {
                      const project = projects.find(p => p.id === value)
                      setFreezeForm(prev => ({ 
                        ...prev, 
                        projectId: value,
                        projectName: project?.name || ""
                      }))
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select project" />
                    </SelectTrigger>
                    <SelectContent>
                      {projects.map(project => (
                        <SelectItem key={project.id} value={project.id}>
                          {project.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="freeze-type">Freeze Type</Label>
                  <Select 
                    value={freezeForm.freezeType} 
                    onValueChange={(value: any) => 
                      setFreezeForm(prev => ({ ...prev, freezeType: value }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all_orders">All Orders</SelectItem>
                      <SelectItem value="sell_orders">Sell Orders Only</SelectItem>
                      <SelectItem value="buy_orders">Buy Orders Only</SelectItem>
                      <SelectItem value="new_investments">New Investments</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="freeze-duration">Duration</Label>
                <Select 
                  value={freezeForm.duration} 
                  onValueChange={(value) => 
                    setFreezeForm(prev => ({ ...prev, duration: value }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 Hour</SelectItem>
                    <SelectItem value="6">6 Hours</SelectItem>
                    <SelectItem value="12">12 Hours</SelectItem>
                    <SelectItem value="24">1 Day</SelectItem>
                    <SelectItem value="72">3 Days</SelectItem>
                    <SelectItem value="168">1 Week</SelectItem>
                    <SelectItem value="336">2 Weeks</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="freeze-reason">Reason for Freeze</Label>
                <Textarea
                  id="freeze-reason"
                  value={freezeForm.reason}
                  onChange={(e) => setFreezeForm(prev => ({ ...prev, reason: e.target.value }))}
                  placeholder="Explain why trading should be frozen (this will be visible to investors)..."
                  className="min-h-[100px]"
                />
              </div>

              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="notify-investors"
                  checked={freezeForm.notifyInvestors}
                  onChange={(e) => setFreezeForm(prev => ({ ...prev, notifyInvestors: e.target.checked }))}
                  className="rounded"
                />
                <Label htmlFor="notify-investors" className="text-sm">
                  Notify affected investors via email
                </Label>
              </div>

              {freezeForm.projectId && (
                <Alert className="border-orange-200 bg-orange-50">
                  <AlertTriangle className="h-4 w-4 text-orange-600" />
                  <AlertTitle className="text-orange-800">Impact Preview</AlertTitle>
                  <AlertDescription className="text-orange-700">
                    This will affect approximately {getAffectedOrders({ 
                      projectName: freezeForm.projectName, 
                      freezeType: freezeForm.freezeType 
                    } as OrderFreeze)} active orders with an estimated value of $
                    {getTotalValueFrozen({ 
                      projectName: freezeForm.projectName, 
                      freezeType: freezeForm.freezeType 
                    } as OrderFreeze).toLocaleString()}.
                  </AlertDescription>
                </Alert>
              )}
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setCreateDialog(false)}>
                Cancel
              </Button>
              <Button 
                onClick={handleCreateFreeze}
                disabled={!freezeForm.projectId || !freezeForm.reason}
                variant="destructive"
              >
                Create Freeze
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Active Freezes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {activeFreezes.length}
            </div>
            <p className="text-xs text-muted-foreground">Currently frozen</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Affected Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">
              {activeFreezes.reduce((sum, freeze) => sum + getAffectedOrders(freeze), 0)}
            </div>
            <p className="text-xs text-muted-foreground">Orders frozen</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Frozen Value</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              ${activeFreezes.reduce((sum, freeze) => sum + getTotalValueFrozen(freeze), 0).toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">Total value frozen</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Expired</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">
              {expiredFreezes.length}
            </div>
            <p className="text-xs text-muted-foreground">Expired freezes</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="active" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="active">Active ({activeFreezes.length})</TabsTrigger>
          <TabsTrigger value="expired">Expired ({expiredFreezes.length})</TabsTrigger>
          <TabsTrigger value="cancelled">Cancelled ({cancelledFreezes.length})</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="space-y-4">
          {activeFreezes.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center text-muted-foreground">
                No active order freezes
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {activeFreezes.map((freeze) => {
                const affectedOrders = getAffectedOrders(freeze)
                const frozenValue = getTotalValueFrozen(freeze)
                const timeRemaining = getTimeRemaining(freeze.endDate)
                
                return (
                  <Card key={freeze.id} className="border-red-200">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="text-lg flex items-center gap-2">
                            <Snowflake className="h-5 w-5 text-red-600" />
                            {freeze.projectName}
                          </CardTitle>
                          <CardDescription>
                            {getFreezeTypeLabel(freeze.freezeType)} • 
                            Started: {format(freeze.startDate, "MMM dd, yyyy 'at' HH:mm")} •
                            {timeRemaining}
                          </CardDescription>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={getStatusColor(freeze.status)}>
                            {freeze.status}
                          </Badge>
                          {freeze.isExtended && (
                            <Badge variant="outline">Extended</Badge>
                          )}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="p-3 bg-red-50 border border-red-200 rounded">
                        <div className="text-sm font-medium text-red-800 mb-1">Freeze Reason:</div>
                        <div className="text-sm text-red-700">{freeze.reason}</div>
                      </div>

                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Affected Orders:</span>
                          <div className="font-medium text-red-600">{affectedOrders}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Frozen Value:</span>
                          <div className="font-medium text-red-600">${frozenValue.toLocaleString()}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Time Remaining:</span>
                          <div className="font-medium text-red-600">{timeRemaining}</div>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Dialog open={extendDialog && selectedFreeze?.id === freeze.id} onOpenChange={(open) => {
                          setExtendDialog(open)
                          if (open) setSelectedFreeze(freeze)
                          else setSelectedFreeze(null)
                        }}>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm" onClick={() => setSelectedFreeze(freeze)}>
                              <Timer className="h-4 w-4 mr-1" />
                              Extend
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Extend Order Freeze</DialogTitle>
                              <DialogDescription>
                                Extend the freeze period for {freeze.projectName}
                              </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div className="space-y-2">
                                <Label htmlFor="additional-hours">Additional Time</Label>
                                <Select 
                                  value={extendForm.additionalHours} 
                                  onValueChange={(value) => 
                                    setExtendForm(prev => ({ ...prev, additionalHours: value }))
                                  }
                                >
                                  <SelectTrigger>
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="6">6 Hours</SelectItem>
                                    <SelectItem value="12">12 Hours</SelectItem>
                                    <SelectItem value="24">1 Day</SelectItem>
                                    <SelectItem value="72">3 Days</SelectItem>
                                    <SelectItem value="168">1 Week</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              
                              <div className="space-y-2">
                                <Label htmlFor="extend-reason">Reason for Extension</Label>
                                <Textarea
                                  id="extend-reason"
                                  value={extendForm.reason}
                                  onChange={(e) => setExtendForm(prev => ({ ...prev, reason: e.target.value }))}
                                  placeholder="Explain why the freeze needs to be extended..."
                                  className="min-h-[80px]"
                                />
                              </div>
                            </div>
                            <DialogFooter>
                              <Button variant="outline" onClick={() => setExtendDialog(false)}>
                                Cancel
                              </Button>
                              <Button 
                                onClick={handleExtendFreeze}
                                disabled={!extendForm.reason}
                              >
                                Extend Freeze
                              </Button>
                            </DialogFooter>
                          </DialogContent>
                        </Dialog>
                        
                        <Button 
                          variant="secondary" 
                          size="sm"
                          onClick={() => onCancelFreeze(freeze.id, "Manually cancelled by admin")}
                        >
                          <Play className="h-4 w-4 mr-1" />
                          Unfreeze
                        </Button>
                        
                        <Button variant="outline" size="sm">
                          <Users className="h-4 w-4 mr-1" />
                          Notify Investors
                        </Button>
                        
                        <Button variant="outline" size="sm">
                          <Activity className="h-4 w-4 mr-1" />
                          View Impact
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}
        </TabsContent>

        <TabsContent value="expired" className="space-y-4">
          <div className="text-center py-8 text-muted-foreground">
            Expired freezes would appear here
          </div>
        </TabsContent>

        <TabsContent value="cancelled" className="space-y-4">
          <div className="text-center py-8 text-muted-foreground">
            Cancelled freeze history would appear here
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="text-center py-8 text-muted-foreground">
            Freeze analytics and reporting would appear here
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}