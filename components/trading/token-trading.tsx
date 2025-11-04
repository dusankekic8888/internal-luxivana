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
  TrendingUp,
  TrendingDown,
  DollarSign,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Snowflake,
  Eye,
  Plus,
  Minus,
  ArrowRightLeft,
  Coins
} from "lucide-react"
import { TokenHolding, SellOrder, BuyOrder, OrderMatch, OrderFreeze } from "@/lib/admin-types"
import { format } from "date-fns"

interface TokenTradingProps {
  tokenHoldings: TokenHolding[]
  sellOrders: SellOrder[]
  buyOrders: BuyOrder[]
  orderMatches: OrderMatch[]
  orderFreezes: OrderFreeze[]
  onCreateSellOrder: (order: Partial<SellOrder>) => void
  onCreateBuyOrder: (order: Partial<BuyOrder>) => void
  onCancelOrder: (orderId: string, type: "sell" | "buy") => void
  onAcceptMatch: (matchId: string) => void
}

export function TokenTradingComponent({
  tokenHoldings,
  sellOrders,
  buyOrders,
  orderMatches,
  orderFreezes,
  onCreateSellOrder,
  onCreateBuyOrder,
  onCancelOrder,
  onAcceptMatch
}: TokenTradingProps) {
  const [selectedHolding, setSelectedHolding] = useState<TokenHolding | null>(null)
  const [sellOrderDialog, setSellOrderDialog] = useState(false)
  const [buyOrderDialog, setBuyOrderDialog] = useState(false)
  const [sellAmount, setSellAmount] = useState("")
  const [sellPrice, setSellPrice] = useState("")
  const [sellOrderType, setSellOrderType] = useState<"market" | "limit" | "urgent">("limit")
  const [urgencyReason, setUrgencyReason] = useState("")
  const [buyProjectId, setBuyProjectId] = useState("")
  const [buyAmount, setBuyAmount] = useState("")
  const [buyPrice, setBuyPrice] = useState("")

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-green-100 text-green-800"
      case "completed": return "bg-blue-100 text-blue-800"
      case "partial": return "bg-yellow-100 text-yellow-800"
      case "cancelled": return "bg-gray-100 text-gray-800"
      case "frozen": return "bg-red-100 text-red-800"
      case "for_sale": return "bg-orange-100 text-orange-800"
      case "locked": return "bg-red-100 text-red-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getOrderTypeColor = (type: string) => {
    switch (type) {
      case "market": return "bg-blue-100 text-blue-800"
      case "limit": return "bg-green-100 text-green-800"
      case "urgent": return "bg-red-100 text-red-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const handleCreateSellOrder = () => {
    if (!selectedHolding || !sellAmount || !sellPrice) return

    const amount = parseFloat(sellAmount)
    const price = parseFloat(sellPrice)

    if (amount <= 0 || amount > selectedHolding.tokenAmount || price <= 0) return

    onCreateSellOrder({
      tokenHoldingId: selectedHolding.id,
      projectId: selectedHolding.projectId,
      projectName: selectedHolding.projectName,
      tokenAmount: amount,
      originalPrice: selectedHolding.originalPurchasePrice,
      askingPrice: price,
      orderType: sellOrderType,
      urgencyReason: sellOrderType === "urgent" ? urgencyReason : undefined
    })

    setSellOrderDialog(false)
    setSellAmount("")
    setSellPrice("")
    setUrgencyReason("")
    setSelectedHolding(null)
  }

  const handleCreateBuyOrder = () => {
    if (!buyProjectId || !buyAmount || !buyPrice) return

    const amount = parseFloat(buyAmount)
    const price = parseFloat(buyPrice)

    if (amount <= 0 || price <= 0) return

    onCreateBuyOrder({
      projectId: buyProjectId,
      tokenAmount: amount,
      bidPrice: price,
      orderType: "limit"
    })

    setBuyOrderDialog(false)
    setBuyAmount("")
    setBuyPrice("")
    setBuyProjectId("")
  }

  const activeSellOrders = sellOrders.filter(o => o.status === "active")
  const activeBuyOrders = buyOrders.filter(o => o.status === "active")
  const pendingMatches = orderMatches.filter(m => m.status === "pending")
  const activeHoldings = tokenHoldings.filter(h => h.status === "active")
  const activeOrderFreezes = orderFreezes.filter(f => f.status === "active")

  // Calculate portfolio summary
  const totalPortfolioValue = tokenHoldings.reduce((sum, h) => sum + h.currentValue, 0)
  const totalOriginalInvestment = tokenHoldings.reduce((sum, h) => sum + (h.originalPurchasePrice * h.tokenAmount), 0)
  const totalGainLoss = totalPortfolioValue - totalOriginalInvestment
  const totalGainLossPercentage = totalOriginalInvestment > 0 ? (totalGainLoss / totalOriginalInvestment) * 100 : 0

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Coins className="h-5 w-5" />
            Token Trading & Secondary Market
          </h3>
          <p className="text-sm text-muted-foreground">
            Trade property tokens, manage sell orders, and track market activity
          </p>
        </div>
        <div className="flex gap-2">
          <Dialog open={buyOrderDialog} onOpenChange={setBuyOrderDialog}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Plus className="h-4 w-4 mr-1" />
                Buy Tokens
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create Buy Order</DialogTitle>
                <DialogDescription>
                  Place an order to buy tokens from other investors
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="buy-project">Project</Label>
                  <Select value={buyProjectId} onValueChange={setBuyProjectId}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select project" />
                    </SelectTrigger>
                    <SelectContent>
                      {/* This would be populated with available projects */}
                      <SelectItem value="proj1">25 Hardy St, Bondi Beach</SelectItem>
                      <SelectItem value="proj2">Luxury Apartments Southbank</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="buy-amount">Token Amount</Label>
                    <Input
                      id="buy-amount"
                      type="number"
                      value={buyAmount}
                      onChange={(e) => setBuyAmount(e.target.value)}
                      placeholder="0"
                      min="1"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="buy-price">Price per Token (AUD)</Label>
                    <Input
                      id="buy-price"
                      type="number"
                      value={buyPrice}
                      onChange={(e) => setBuyPrice(e.target.value)}
                      placeholder="0.00"
                      min="0.01"
                      step="0.01"
                    />
                  </div>
                </div>
                {buyAmount && buyPrice && (
                  <div className="p-3 bg-muted/50 rounded">
                    <div className="text-sm">
                      <div className="flex justify-between">
                        <span>Total Cost:</span>
                        <span className="font-semibold">
                          ${(parseFloat(buyAmount) * parseFloat(buyPrice)).toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between text-muted-foreground">
                        <span>Platform Fee (1%):</span>
                        <span>
                          ${((parseFloat(buyAmount) * parseFloat(buyPrice)) * 0.01).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setBuyOrderDialog(false)}>
                  Cancel
                </Button>
                <Button onClick={handleCreateBuyOrder} disabled={!buyProjectId || !buyAmount || !buyPrice}>
                  Place Buy Order
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Active Order Freezes Alert */}
      {activeOrderFreezes.length > 0 && (
        <Alert className="border-red-200 bg-red-50">
          <Snowflake className="h-4 w-4 text-red-600" />
          <AlertTitle className="text-red-800">Trading Restrictions Active</AlertTitle>
          <AlertDescription className="text-red-700">
            {activeOrderFreezes.length} project{activeOrderFreezes.length > 1 ? "s have" : " has"} trading restrictions in place.
            <div className="mt-2 space-y-1">
              {activeOrderFreezes.map(freeze => (
                <div key={freeze.id} className="text-sm">
                  <strong>{freeze.projectName}</strong>: {freeze.reason} 
                  (Until {format(freeze.endDate, "MMM dd, yyyy")})
                </div>
              ))}
            </div>
          </AlertDescription>
        </Alert>
      )}

      {/* Portfolio Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Portfolio Value</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${totalPortfolioValue.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">Current market value</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Gain/Loss</CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${totalGainLoss >= 0 ? "text-green-600" : "text-red-600"}`}>
              {totalGainLoss >= 0 ? "+" : ""}${totalGainLoss.toLocaleString()}
            </div>
            <p className={`text-xs ${totalGainLoss >= 0 ? "text-green-600" : "text-red-600"}`}>
              {totalGainLoss >= 0 ? "+" : ""}{totalGainLossPercentage.toFixed(2)}%
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Active Sell Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">
              {activeSellOrders.length}
            </div>
            <p className="text-xs text-muted-foreground">
              ${activeSellOrders.reduce((sum, o) => sum + (o.askingPrice * o.tokenAmount), 0).toLocaleString()} value
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Pending Matches</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {pendingMatches.length}
            </div>
            <p className="text-xs text-muted-foreground">
              ${pendingMatches.reduce((sum, m) => sum + m.totalAmount, 0).toLocaleString()} value
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="holdings" className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="holdings">Holdings ({activeHoldings.length})</TabsTrigger>
          <TabsTrigger value="sell-orders">Sell Orders ({activeSellOrders.length})</TabsTrigger>
          <TabsTrigger value="buy-orders">Buy Orders ({activeBuyOrders.length})</TabsTrigger>
          <TabsTrigger value="matches">Matches ({pendingMatches.length})</TabsTrigger>
          <TabsTrigger value="market">Market</TabsTrigger>
        </TabsList>

        <TabsContent value="holdings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Your Token Holdings</CardTitle>
              <CardDescription>
                Property tokens you own and can trade
              </CardDescription>
            </CardHeader>
            <CardContent>
              {activeHoldings.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  No token holdings
                </div>
              ) : (
                <div className="space-y-4">
                  {activeHoldings.map((holding) => {
                    const gainLoss = holding.currentValue - (holding.originalPurchasePrice * holding.tokenAmount)
                    const gainLossPercentage = ((holding.currentValue / (holding.originalPurchasePrice * holding.tokenAmount)) - 1) * 100
                    const isProjectFrozen = activeOrderFreezes.some(f => f.projectId === holding.projectId)
                    
                    return (
                      <div key={holding.id} className="p-4 border rounded">
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <div className="font-semibold">{holding.projectName}</div>
                            <div className="text-sm text-muted-foreground">
                              {holding.tokenAmount} tokens • Purchased: {format(holding.purchaseDate, "MMM dd, yyyy")}
                            </div>
                          </div>
                          <div className="text-right">
                            <Badge className={getStatusColor(holding.status)}>
                              {holding.status.replace("_", " ")}
                            </Badge>
                            {isProjectFrozen && (
                              <Badge variant="destructive" className="ml-1">
                                <Snowflake className="h-3 w-3 mr-1" />
                                Frozen
                              </Badge>
                            )}
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-4 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">Original Price:</span>
                            <div className="font-medium">${holding.originalPurchasePrice.toLocaleString()}</div>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Current Value:</span>
                            <div className="font-medium">${holding.currentValue.toLocaleString()}</div>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Total Investment:</span>
                            <div className="font-medium">
                              ${(holding.originalPurchasePrice * holding.tokenAmount).toLocaleString()}
                            </div>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Gain/Loss:</span>
                            <div className={`font-medium ${gainLoss >= 0 ? "text-green-600" : "text-red-600"}`}>
                              {gainLoss >= 0 ? "+" : ""}${gainLoss.toLocaleString()} ({gainLoss >= 0 ? "+" : ""}{gainLossPercentage.toFixed(2)}%)
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-2 mt-3">
                          <Dialog open={sellOrderDialog && selectedHolding?.id === holding.id} onOpenChange={(open) => {
                            setSellOrderDialog(open)
                            if (open) setSelectedHolding(holding)
                            else setSelectedHolding(null)
                          }}>
                            <DialogTrigger asChild>
                              <Button 
                                variant="outline" 
                                size="sm" 
                                disabled={isProjectFrozen || holding.tokenAmount === 0}
                                onClick={() => setSelectedHolding(holding)}
                              >
                                <Minus className="h-4 w-4 mr-1" />
                                Sell Tokens
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>Create Sell Order - {holding.projectName}</DialogTitle>
                                <DialogDescription>
                                  List your tokens for sale on the secondary market
                                </DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4">
                                <div className="p-3 bg-muted/50 rounded">
                                  <div className="text-sm space-y-1">
                                    <div className="flex justify-between">
                                      <span>Available Tokens:</span>
                                      <span className="font-medium">{holding.tokenAmount}</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span>Original Purchase Price:</span>
                                      <span className="font-medium">${holding.originalPurchasePrice.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span>Current Market Value:</span>
                                      <span className="font-medium">${(holding.currentValue / holding.tokenAmount).toLocaleString()}</span>
                                    </div>
                                  </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                  <div className="space-y-2">
                                    <Label htmlFor="sell-amount">Tokens to Sell</Label>
                                    <Input
                                      id="sell-amount"
                                      type="number"
                                      value={sellAmount}
                                      onChange={(e) => setSellAmount(e.target.value)}
                                      placeholder="0"
                                      min="1"
                                      max={holding.tokenAmount}
                                    />
                                  </div>
                                  <div className="space-y-2">
                                    <Label htmlFor="sell-price">Price per Token (AUD)</Label>
                                    <Input
                                      id="sell-price"
                                      type="number"
                                      value={sellPrice}
                                      onChange={(e) => setSellPrice(e.target.value)}
                                      placeholder="0.00"
                                      min="0.01"
                                      step="0.01"
                                    />
                                  </div>
                                </div>

                                <div className="space-y-2">
                                  <Label htmlFor="order-type">Order Type</Label>
                                  <Select value={sellOrderType} onValueChange={(value: any) => setSellOrderType(value)}>
                                    <SelectTrigger>
                                      <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="limit">Limit Order - Set your price</SelectItem>
                                      <SelectItem value="market">Market Order - Sell at current price</SelectItem>
                                      <SelectItem value="urgent">Urgent Sale - Below market price</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>

                                {sellOrderType === "urgent" && (
                                  <div className="space-y-2">
                                    <Label htmlFor="urgency-reason">Urgency Reason</Label>
                                    <Textarea
                                      id="urgency-reason"
                                      value={urgencyReason}
                                      onChange={(e) => setUrgencyReason(e.target.value)}
                                      placeholder="Explain why you need urgent sale..."
                                      className="min-h-[80px]"
                                    />
                                  </div>
                                )}

                                {sellAmount && sellPrice && (
                                  <div className="p-3 bg-muted/50 rounded">
                                    <div className="text-sm space-y-1">
                                      <div className="flex justify-between">
                                        <span>Sale Amount:</span>
                                        <span className="font-semibold">
                                          ${(parseFloat(sellAmount) * parseFloat(sellPrice)).toLocaleString()}
                                        </span>
                                      </div>
                                      <div className="flex justify-between text-muted-foreground">
                                        <span>Platform Fee (2%):</span>
                                        <span>
                                          -${((parseFloat(sellAmount) * parseFloat(sellPrice)) * 0.02).toLocaleString()}
                                        </span>
                                      </div>
                                      <hr className="my-1" />
                                      <div className="flex justify-between font-semibold">
                                        <span>Net Proceeds:</span>
                                        <span className="text-green-600">
                                          ${((parseFloat(sellAmount) * parseFloat(sellPrice)) * 0.98).toLocaleString()}
                                        </span>
                                      </div>
                                    </div>
                                  </div>
                                )}
                              </div>
                              <DialogFooter>
                                <Button variant="outline" onClick={() => setSellOrderDialog(false)}>
                                  Cancel
                                </Button>
                                <Button 
                                  onClick={handleCreateSellOrder} 
                                  disabled={
                                    !sellAmount || 
                                    !sellPrice || 
                                    parseFloat(sellAmount) <= 0 || 
                                    parseFloat(sellAmount) > holding.tokenAmount ||
                                    parseFloat(sellPrice) <= 0 ||
                                    (sellOrderType === "urgent" && !urgencyReason)
                                  }
                                >
                                  Create Sell Order
                                </Button>
                              </DialogFooter>
                            </DialogContent>
                          </Dialog>

                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4 mr-1" />
                            View Details
                          </Button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sell-orders" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Your Sell Orders</CardTitle>
              <CardDescription>
                Track your active and completed sell orders
              </CardDescription>
            </CardHeader>
            <CardContent>
              {sellOrders.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  No sell orders
                </div>
              ) : (
                <div className="space-y-4">
                  {sellOrders.map((order) => (
                    <div key={order.id} className="p-4 border rounded">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <div className="font-semibold">{order.projectName}</div>
                          <div className="text-sm text-muted-foreground">
                            {order.tokenAmount} tokens @ ${order.askingPrice.toLocaleString()} each
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={getOrderTypeColor(order.orderType)}>
                            {order.orderType}
                          </Badge>
                          <Badge className={getStatusColor(order.status)}>
                            {order.status}
                          </Badge>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-4 text-sm mb-3">
                        <div>
                          <span className="text-muted-foreground">Total Value:</span>
                          <div className="font-medium">
                            ${(order.tokenAmount * order.askingPrice).toLocaleString()}
                          </div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Created:</span>
                          <div className="font-medium">{format(order.createdAt, "MMM dd, yyyy")}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Original Price:</span>
                          <div className="font-medium">${order.originalPrice.toLocaleString()}</div>
                        </div>
                      </div>

                      {order.status === "frozen" && order.frozenReason && (
                        <div className="p-2 bg-red-50 border border-red-200 rounded text-sm text-red-800 mb-3">
                          <strong>Frozen:</strong> {order.frozenReason}
                          {order.frozenUntil && ` (Until ${format(order.frozenUntil, "MMM dd, yyyy")})`}
                        </div>
                      )}

                      {order.urgencyReason && (
                        <div className="p-2 bg-orange-50 border border-orange-200 rounded text-sm text-orange-800 mb-3">
                          <strong>Urgent Sale Reason:</strong> {order.urgencyReason}
                        </div>
                      )}

                      {order.status === "active" && (
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" onClick={() => onCancelOrder(order.id, "sell")}>
                            <XCircle className="h-4 w-4 mr-1" />
                            Cancel Order
                          </Button>
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4 mr-1" />
                            View Interest
                          </Button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="buy-orders" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Your Buy Orders</CardTitle>
              <CardDescription>
                Track your active buy orders and bids
              </CardDescription>
            </CardHeader>
            <CardContent>
              {buyOrders.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  No buy orders
                </div>
              ) : (
                <div className="space-y-4">
                  {buyOrders.map((order) => (
                    <div key={order.id} className="p-4 border rounded">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <div className="font-semibold">Project {order.projectId}</div>
                          <div className="text-sm text-muted-foreground">
                            {order.tokenAmount} tokens @ ${order.bidPrice.toLocaleString()} each
                          </div>
                        </div>
                        <Badge className={getStatusColor(order.status)}>
                          {order.status}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-4 text-sm mb-3">
                        <div>
                          <span className="text-muted-foreground">Total Bid:</span>
                          <div className="font-medium">
                            ${(order.tokenAmount * order.bidPrice).toLocaleString()}
                          </div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Created:</span>
                          <div className="font-medium">{format(order.createdAt, "MMM dd, yyyy")}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Order Type:</span>
                          <div className="font-medium capitalize">{order.orderType}</div>
                        </div>
                      </div>

                      {order.status === "active" && (
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" onClick={() => onCancelOrder(order.id, "buy")}>
                            <XCircle className="h-4 w-4 mr-1" />
                            Cancel Order
                          </Button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="matches" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Order Matches</CardTitle>
              <CardDescription>
                Pending and completed order matches requiring your attention
              </CardDescription>
            </CardHeader>
            <CardContent>
              {orderMatches.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  No order matches
                </div>
              ) : (
                <div className="space-y-4">
                  {orderMatches.map((match) => (
                    <div key={match.id} className="p-4 border rounded">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <div className="font-semibold">Order Match</div>
                          <div className="text-sm text-muted-foreground">
                            Project {match.projectId} • {match.tokenAmount} tokens @ ${match.price.toLocaleString()}
                          </div>
                        </div>
                        <Badge className={getStatusColor(match.status)}>
                          {match.status}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-4 gap-4 text-sm mb-3">
                        <div>
                          <span className="text-muted-foreground">Total Amount:</span>
                          <div className="font-medium">${match.totalAmount.toLocaleString()}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Seller Fee:</span>
                          <div className="font-medium">${match.fees.sellerFee.toLocaleString()}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Buyer Fee:</span>
                          <div className="font-medium">${match.fees.buyerFee.toLocaleString()}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Matched:</span>
                          <div className="font-medium">{format(match.matchedAt, "MMM dd")}</div>
                        </div>
                      </div>

                      {match.status === "pending" && (
                        <div className="flex gap-2">
                          <Button variant="default" size="sm" onClick={() => onAcceptMatch(match.id)}>
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Accept Match
                          </Button>
                          <Button variant="outline" size="sm">
                            <XCircle className="h-4 w-4 mr-1" />
                            Decline
                          </Button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="market" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Market Overview</CardTitle>
              <CardDescription>
                View available tokens and market activity
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                Market data and available tokens would be displayed here
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}