"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Search, SlidersHorizontal, X } from "lucide-react"
import { cn } from "@/lib/utils"

export interface FilterOption {
  value: string
  label: string
}

export interface SearchFiltersProps {
  searchTerm: string
  onSearchChange: (term: string) => void
  searchPlaceholder?: string
  filters: Array<{
    key: string
    label: string
    value: string
    options: FilterOption[]
    onChange: (value: string) => void
  }>
  onClearAll: () => void
  resultCount?: {
    filtered: number
    total: number
  }
  className?: string
}

export function SearchFilters({
  searchTerm,
  onSearchChange,
  searchPlaceholder = "Search...",
  filters,
  onClearAll,
  resultCount,
  className
}: SearchFiltersProps) {
  const [showFilters, setShowFilters] = useState(false)

  const activeFiltersCount = filters.filter(f => f.value !== "all" && f.value !== "").length
  const hasActiveFilters = searchTerm || activeFiltersCount > 0

  return (
    <Card className={cn("w-full", className)}>
      <CardContent className="pt-6">
        <div className="flex flex-col gap-4">
          {/* Main search and filter toggle */}
          <div className="flex items-center gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder={searchPlaceholder}
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pl-10"
              />
              {searchTerm && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onSearchChange("")}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0 hover:bg-gray-100"
                >
                  <X className="h-3 w-3" />
                </Button>
              )}
            </div>
            
            <Button 
              variant="outline" 
              onClick={() => setShowFilters(!showFilters)}
              className={cn(
                "flex items-center gap-2",
                showFilters && "bg-emerald-50 border-emerald-200 text-emerald-700"
              )}
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
              {activeFiltersCount > 0 && (
                <Badge variant="secondary" className="ml-1 text-xs">
                  {activeFiltersCount}
                </Badge>
              )}
            </Button>
          </div>

          {/* Expanded filters */}
          {showFilters && filters.length > 0 && (
            <div className={cn(
              "grid gap-4 pt-4 border-t",
              filters.length === 1 && "grid-cols-1",
              filters.length === 2 && "grid-cols-1 md:grid-cols-2",
              filters.length >= 3 && "grid-cols-1 md:grid-cols-3"
            )}>
              {filters.map((filter) => (
                <div key={filter.key}>
                  <label className="block text-sm font-medium mb-2">{filter.label}</label>
                  <Select value={filter.value} onValueChange={filter.onChange}>
                    <SelectTrigger>
                      <SelectValue placeholder={`All ${filter.label.toLowerCase()}`} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All {filter.label.toLowerCase()}</SelectItem>
                      {filter.options.map(option => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              ))}
            </div>
          )}

          {/* Filter results summary */}
          {hasActiveFilters && (
            <div className="flex items-center justify-between pt-2 border-t">
              <div className="text-sm text-gray-600">
                {resultCount ? (
                  <>
                    Showing {resultCount.filtered} of {resultCount.total} results
                    {searchTerm && ` matching "${searchTerm}"`}
                  </>
                ) : (
                  <>
                    {searchTerm && `Searching for "${searchTerm}"`}
                    {activeFiltersCount > 0 && ` • ${activeFiltersCount} filter${activeFiltersCount > 1 ? 's' : ''} applied`}
                  </>
                )}
              </div>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={onClearAll}
                className="text-emerald-600 hover:text-emerald-700"
              >
                Clear all
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

// Quick filter chips component for showing active filters
export interface FilterChip {
  key: string
  label: string
  value: string
  onRemove: () => void
}

interface FilterChipsProps {
  chips: FilterChip[]
  onClearAll: () => void
  className?: string
}

export function FilterChips({ chips, onClearAll, className }: FilterChipsProps) {
  if (chips.length === 0) return null

  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      <span className="text-sm text-gray-500">Active filters:</span>
      {chips.map((chip) => (
        <Badge 
          key={chip.key} 
          variant="secondary" 
          className="flex items-center gap-1 pr-1"
        >
          <span className="text-xs">{chip.label}: {chip.value}</span>
          <Button
            variant="ghost"
            size="sm"
            onClick={chip.onRemove}
            className="h-4 w-4 p-0 hover:bg-transparent"
          >
            <X className="h-3 w-3" />
          </Button>
        </Badge>
      ))}
      {chips.length > 1 && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onClearAll}
          className="text-xs text-gray-500 hover:text-gray-700"
        >
          Clear all
        </Button>
      )}
    </div>
  )
}