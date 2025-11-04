"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Plus, Edit, Trash2, CalendarIcon, TrendingUp, TrendingDown, DollarSign } from "lucide-react"
import { format } from "date-fns"
import type { CashFlowEntry } from "@/lib/financial-types"

interface CashFlowManagerProps {
  projectId: string
  cashFlowEntries: CashFlowEntry[]
  onAddEntry: (entry: Omit<CashFlowEntry, "id" | "createdAt">) => void
  onUpdateEntry: (id: string, entry: Partial<CashFlowEntry>) => void
  onDeleteEntry: (id: string) => void
}

export function CashFlowManager({
  projectId,
  cashFlowEntries,
  onAddEntry,
  onUpdateEntry,
  onDeleteEntry,
}: CashFlowManagerProps) {
  const [isAddingEntry, setIsAddingEntry] = useState(false)
  const [editingEntry, setEditingEntry] = useState<string | null>(null)
  const [selectedDate, setSelectedDate] = useState<Date>()
  const [newEntry, setNewEntry] = useState({
    cashIn: 0,
    cashOut: 0,
    category: "",
    description: "",
    isActual: true,
  })

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value)
  }

  const handleAddEntry = () => {
    if (!selectedDate) return

    const entry = {
      projectId,
      month: selectedDate.getMonth() + 1,
      year: selectedDate.getFullYear(),
      netCashFlow: newEntry.cashIn - newEntry.cashOut,
      ...newEntry,
    }

    onAddEntry(entry)
    setNewEntry({ cashIn: 0, cashOut: 0, category: "", description: "", isActual: true })
    setSelectedDate(undefined)
    setIsAddingEntry(false)
  }

  const calculateTotals = () => {
    const totals = cashFlowEntries.reduce(
      (acc, entry) => ({
        totalCashIn: acc.totalCashIn + entry.cashIn,
        totalCashOut: acc.totalCashOut + entry.cashOut,
        netCashFlow: acc.netCashFlow + entry.netCashFlow,
      }),
      { totalCashIn: 0, totalCashOut: 0, netCashFlow: 0 },
    )
    return totals
  }

  const totals = calculateTotals()

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-balance">Cash Flow Management</h2>
          <p className="text-muted-foreground text-pretty">Track and project cash inflows and outflows</p>
        </div>
        <Button onClick={() => setIsAddingEntry(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add Entry
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Cash In</p>
                <p className="text-2xl font-bold text-primary">{formatCurrency(totals.totalCashIn)}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Cash Out</p>
                <p className="text-2xl font-bold text-destructive">{formatCurrency(totals.totalCashOut)}</p>
              </div>
              <TrendingDown className="h-8 w-8 text-destructive" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Net Cash Flow</p>
                <p className={`text-2xl font-bold ${totals.netCashFlow >= 0 ? "text-primary" : "text-destructive"}`}>
                  {formatCurrency(totals.netCashFlow)}
                </p>
              </div>
              <DollarSign className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Entry Form */}
      {isAddingEntry && (
        <Card>
          <CardHeader>
            <CardTitle>Add Cash Flow Entry</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left font-normal bg-transparent">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {selectedDate ? format(selectedDate, "PPP") : "Select date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar mode="single" selected={selectedDate} onSelect={setSelectedDate} initialFocus />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="space-y-2">
                <Label>Category</Label>
                <Select
                  value={newEntry.category}
                  onValueChange={(value) => setNewEntry({ ...newEntry, category: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Operations">Operations</SelectItem>
                    <SelectItem value="Construction">Construction</SelectItem>
                    <SelectItem value="Financing">Financing</SelectItem>
                    <SelectItem value="Sales">Sales</SelectItem>
                    <SelectItem value="Maintenance">Maintenance</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Cash In ($)</Label>
                <Input
                  type="number"
                  value={newEntry.cashIn}
                  onChange={(e) => setNewEntry({ ...newEntry, cashIn: Number(e.target.value) })}
                  placeholder="0"
                />
              </div>

              <div className="space-y-2">
                <Label>Cash Out ($)</Label>
                <Input
                  type="number"
                  value={newEntry.cashOut}
                  onChange={(e) => setNewEntry({ ...newEntry, cashOut: Number(e.target.value) })}
                  placeholder="0"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                value={newEntry.description}
                onChange={(e) => setNewEntry({ ...newEntry, description: e.target.value })}
                placeholder="Enter description"
                rows={2}
              />
            </div>

            <div className="space-y-2">
              <Label>Type</Label>
              <Select
                value={newEntry.isActual ? "actual" : "projected"}
                onValueChange={(value) => setNewEntry({ ...newEntry, isActual: value === "actual" })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="actual">Actual</SelectItem>
                  <SelectItem value="projected">Projected</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex gap-2">
              <Button onClick={handleAddEntry}>Add Entry</Button>
              <Button variant="outline" onClick={() => setIsAddingEntry(false)}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Cash Flow Table */}
      <Card>
        <CardHeader>
          <CardTitle>Cash Flow Entries</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Cash In</TableHead>
                <TableHead>Cash Out</TableHead>
                <TableHead>Net Flow</TableHead>
                <TableHead>Type</TableHead>
                <TableHead className="w-20">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {cashFlowEntries.map((entry) => (
                <TableRow key={entry.id}>
                  <TableCell>{`${entry.month}/${entry.year}`}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{entry.category}</Badge>
                  </TableCell>
                  <TableCell className="max-w-xs truncate">{entry.description}</TableCell>
                  <TableCell className="text-primary font-medium">{formatCurrency(entry.cashIn)}</TableCell>
                  <TableCell className="text-destructive font-medium">{formatCurrency(entry.cashOut)}</TableCell>
                  <TableCell className={`font-medium ${entry.netCashFlow >= 0 ? "text-primary" : "text-destructive"}`}>
                    {formatCurrency(entry.netCashFlow)}
                  </TableCell>
                  <TableCell>
                    <Badge variant={entry.isActual ? "default" : "secondary"}>
                      {entry.isActual ? "Actual" : "Projected"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="sm" onClick={() => setEditingEntry(entry.id)}>
                        <Edit className="h-3 w-3" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => onDeleteEntry(entry.id)}>
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
