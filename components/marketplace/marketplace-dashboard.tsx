"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  TrendingUp, 
  TrendingDown,
  DollarSign, 
  Users, 
  Clock, 
  AlertTriangle,
  CheckCircle,
  Building2,
  FileText,
  Calendar,
  BarChart3,
  ShoppingCart,
  Handshake,
  Eye,
  Edit,
  X,
  Plus,
  Filter,
  Search,
  ExternalLink,
  Shield,
  Zap
} from 'lucide-react';
import { 
  sampleMarketplaceDashboardData,
  sampleListings,
  sampleOffers,
  sampleTrades,
  calculatePriceBand,
  validatePriceInBand
} from '@/lib/phase9-sample-data';
import type { 
  Listing, 
  Offer,
  Trade,
  ListingStatus,
  OfferStatus,
  TradeStatus,
  MarketplaceAlert
} from '@/lib/phase9-types';

// Status badge components
const ListingStatusBadge = ({ status }: { status: ListingStatus }) => {
  const variants = {
    'ACTIVE': 'bg-green-100 text-green-800',
    'PAUSED': 'bg-yellow-100 text-yellow-800',
    'EXPIRED': 'bg-gray-100 text-gray-800',
    'CANCELLED': 'bg-red-100 text-red-800',
    'FILLED': 'bg-blue-100 text-blue-800'
  };
  
  return (
    <Badge className={variants[status]}>
      {status}
    </Badge>
  );
};

const OfferStatusBadge = ({ status }: { status: OfferStatus }) => {
  const variants = {
    'PENDING': 'bg-yellow-100 text-yellow-800',
    'ACCEPTED': 'bg-green-100 text-green-800',
    'REJECTED': 'bg-red-100 text-red-800',
    'EXPIRED': 'bg-gray-100 text-gray-800',
    'CANCELLED': 'bg-orange-100 text-orange-800'
  };
  
  return (
    <Badge className={variants[status]}>
      {status}
    </Badge>
  );
};

const TradeStatusBadge = ({ status }: { status: TradeStatus }) => {
  const variants = {
    'PENDING': 'bg-yellow-100 text-yellow-800',
    'SETTLING': 'bg-blue-100 text-blue-800',
    'SETTLED': 'bg-green-100 text-green-800',
    'FAILED': 'bg-red-100 text-red-800',
    'REVERSED': 'bg-purple-100 text-purple-800'
  };
  
  return (
    <Badge className={variants[status]}>
      {status}
    </Badge>
  );
};

// Alert severity badge
const AlertBadge = ({ alert }: { alert: MarketplaceAlert }) => {
  const variants = {
    'INFO': 'bg-blue-100 text-blue-800',
    'WARNING': 'bg-yellow-100 text-yellow-800',
    'CRITICAL': 'bg-red-100 text-red-800'
  };
  
  return (
    <Badge className={variants[alert.severity]}>
      {alert.severity}
    </Badge>
  );
};

// Price change indicator
const PriceChange = ({ change, changePercent }: { change: number; changePercent: number }) => {
  const isPositive = change >= 0;
  const Icon = isPositive ? TrendingUp : TrendingDown;
  const colorClass = isPositive ? 'text-green-600' : 'text-red-600';
  
  return (
    <div className={`flex items-center space-x-1 ${colorClass}`}>
      <Icon className="h-3 w-3" />
      <span className="text-xs font-medium">
        {isPositive ? '+' : ''}{change.toFixed(2)} ({changePercent > 0 ? '+' : ''}{changePercent.toFixed(1)}%)
      </span>
    </div>
  );
};

// Overview Tab - OpenSea Style
const OverviewTab = ({ topProjects, hotProjects }: { 
  topProjects: Array<{id: string, name: string, type: string, yield: number, liquidityScore: number}>,
  hotProjects: Array<{id: string, name: string, type: string, discount: number, daysAgo: number}>
}) => {
  const { overview, topProjects: marketplaceTopProjects } = sampleMarketplaceDashboardData;
  
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-700 rounded-2xl p-8 text-white">
        <div className="max-w-4xl">
          <h2 className="text-3xl font-bold mb-4">
            Discover, Trade & Invest in Premium Real Estate
          </h2>
          <p className="text-lg text-blue-100 mb-6">
            The largest marketplace for secondary real estate investment trading with over $15.8M in volume
          </p>
          <div className="flex flex-wrap gap-4">
            <Button className="bg-white text-blue-600 hover:bg-gray-100">
              <Search className="h-4 w-4 mr-2" />
              Explore Marketplace
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-white/10">
              <Plus className="h-4 w-4 mr-2" />
              List Your Assets
            </Button>
          </div>
        </div>
      </div>

      {/* Key Metrics - OpenSea Style */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-0 shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-blue-100 rounded-full">
                <Building2 className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Listings</p>
                <div className="flex items-end space-x-2">
                  <span className="text-2xl font-bold">{overview.activeListings}</span>
                  <span className="text-sm text-muted-foreground">of {overview.totalListings}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-0 shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-green-100 rounded-full">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Volume</p>
                <div className="flex items-end space-x-2">
                  <span className="text-2xl font-bold">${(overview.totalVolume / 1000000).toFixed(1)}M</span>
                  <span className="text-sm text-muted-foreground">{overview.totalTrades} trades</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-0 shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-purple-100 rounded-full">
                <Zap className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Liquidity Index</p>
                <div className="flex items-center space-x-2">
                  <span className="text-2xl font-bold">{overview.liquidityIndex}</span>
                  <span className="text-sm text-muted-foreground">/100</span>
                </div>
                <Progress value={overview.liquidityIndex} className="mt-2 h-2" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-0 shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-orange-100 rounded-full">
                <Clock className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Avg Time to Trade</p>
                <div className="flex items-end space-x-2">
                  <span className="text-2xl font-bold">{overview.averageTimeToTrade}h</span>
                  <span className="text-sm text-muted-foreground">{(overview.averageDiscount * 100).toFixed(1)}% discount</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Featured Collections Style */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold">Top Performing Projects</h3>
          <Button variant="outline">View All Projects</Button>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {marketplaceTopProjects.map((project) => (
            <Card key={project.projectId} className="group hover:shadow-lg transition-all duration-300 border-0 shadow-sm overflow-hidden">
              {/* Project Image/Header */}
              <div className="h-32 bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500 relative">
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h4 className="font-semibold text-lg">{project.projectName}</h4>
                  <p className="text-sm opacity-90">{project.listingCount} listings available</p>
                </div>
                <div className="absolute top-4 right-4">
                  <div className="bg-white/90 text-gray-900 px-2 py-1 rounded text-sm font-medium">
                    Score: {project.liquidityScore}/100
                  </div>
                </div>
              </div>
              
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-2xl font-bold">${project.averagePrice.toFixed(0)}</div>
                    <div className="text-sm text-muted-foreground">Average Price</div>
                  </div>
                  <PriceChange 
                    change={project.priceChange24h} 
                    changePercent={project.priceChange24h / project.averagePrice * 100} 
                  />
                </div>
                
                <div className="grid grid-cols-3 gap-3 text-sm">
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className="font-semibold">${project.volume24h.toLocaleString()}</div>
                    <div className="text-xs text-muted-foreground">24h Volume</div>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className="font-semibold">${project.bid} / ${project.ask}</div>
                    <div className="text-xs text-muted-foreground">Bid / Ask</div>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className="font-semibold">{project.spread.toFixed(1)}%</div>
                    <div className="text-xs text-muted-foreground">Spread</div>
                  </div>
                </div>
                
                <Button className="w-full mt-4 bg-blue-600 hover:bg-blue-700">
                  View Collection
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
      
      {/* Quick Stats */}
      <div className="bg-gray-50 rounded-2xl p-8">
        <h3 className="text-xl font-bold mb-6 text-center">Marketplace at a Glance</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl font-bold text-blue-600 mb-2">{overview.totalTrades}</div>
            <div className="text-sm text-muted-foreground">Total Trades</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-green-600 mb-2">
              {(overview.averageDiscount * 100).toFixed(1)}%
            </div>
            <div className="text-sm text-muted-foreground">Avg Discount</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-purple-600 mb-2">
              {(overview.priceVolatility * 100).toFixed(1)}%
            </div>
            <div className="text-sm text-muted-foreground">Price Volatility</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-orange-600 mb-2">98.5%</div>
            <div className="text-sm text-muted-foreground">Settlement Rate</div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Marketplace Tab - OpenSea Style Browse and Create Listings
const MarketplaceTab = ({ topProjects, hotProjects, showCreateListing, setShowCreateListing }: { 
  topProjects: Array<{id: string, name: string, type: string, yield: number, liquidityScore: number}>,
  hotProjects: Array<{id: string, name: string, type: string, discount: number, daysAgo: number}>,
  showCreateListing: boolean,
  setShowCreateListing: (show: boolean) => void
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProject, setSelectedProject] = useState('');
  const [viewType, setViewType] = useState<'grid' | 'list'>('grid');
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'top' | 'hot'>('all');
  const [showBuyModal, setShowBuyModal] = useState(false);
  const [selectedListing, setSelectedListing] = useState<any>(null);
  const [buyQuantity, setBuyQuantity] = useState(1);
  const [orderType, setOrderType] = useState<'market' | 'limit'>('market');
  const [limitPrice, setLimitPrice] = useState('');
  const [sellQuantity, setSellQuantity] = useState(1);
  const [sellPrice, setSellPrice] = useState('');
  const [sellProject, setSellProject] = useState('');
  const [showSellModal, setShowSellModal] = useState(false);
  const [selectedSellListing, setSelectedSellListing] = useState<any>(null);
  
  // Enhanced filtering with top and hot projects
  const getFilteredListings = () => {
    let filtered = sampleListings.filter(listing => 
      (selectedProject === '' || listing.projectId === selectedProject) &&
      (searchTerm === '' || listing.projectName.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    // Apply special filters
    if (selectedFilter === 'top') {
      // Top projects: High liquidity score, active status, good yield
      filtered = filtered.filter(listing => 
        listing.status === 'ACTIVE' && 
        (listing.metadata.liquidityScore || 0) >= 75 &&
        (listing.metadata.yieldEstimate || 0) >= 0.08
      ).sort((a, b) => (b.metadata.liquidityScore || 0) - (a.metadata.liquidityScore || 0));
    } else if (selectedFilter === 'hot') {
      // Hot projects: Recently listed, high activity, good discount
      const discountListings = filtered.filter(listing => {
        const discount = ((listing.referencePrice - listing.askPrice) / listing.referencePrice) * 100;
        const daysSinceListed = (new Date().getTime() - listing.createdAt.getTime()) / (1000 * 60 * 60 * 24);
        return listing.status === 'ACTIVE' && daysSinceListed <= 7 && discount > 2;
      }).sort((a, b) => {
        const discountA = ((a.referencePrice - a.askPrice) / a.referencePrice) * 100;
        const discountB = ((b.referencePrice - b.askPrice) / b.referencePrice) * 100;
        return discountB - discountA;
      });
      filtered = discountListings;
    }

    return filtered;
  };

  const filteredListings = getFilteredListings();

  // Buy/Sell handlers
  const handleBuyClick = (listing: any) => {
    setSelectedListing(listing);
    setBuyQuantity(1);
    setOrderType('market');
    setLimitPrice('');
    setShowBuyModal(true);
  };

  const handleBuySubmit = () => {
    if (!selectedListing) return;
    
    const totalCost = orderType === 'market' 
      ? selectedListing.askPrice * buyQuantity
      : parseFloat(limitPrice) * buyQuantity;
      
    // Simulate purchase
    alert(`Order Submitted!\n\nProject: ${selectedListing.projectName}\nQuantity: ${buyQuantity} units\nOrder Type: ${orderType.toUpperCase()}\nTotal Cost: $${totalCost.toLocaleString()}\n\nYour order has been placed and will be processed shortly.`);
    
    setShowBuyModal(false);
    setSelectedListing(null);
  };

  const handleSellClick = (listing: any) => {
    // For owned listings, open sell transaction modal
    setSelectedSellListing(listing);
    setSellQuantity(Math.min(listing.quantity, 100)); // Default to selling some units
    setSellPrice(listing.askPrice.toString());
    setShowSellModal(true);
  };

  const handleSellTransaction = () => {
    if (!selectedSellListing) return;
    
    const totalValue = parseFloat(sellPrice) * sellQuantity;
    const currentlyListed = selectedSellListing.quantity;
    const remainingUnits = currentlyListed - sellQuantity;
    
    // Simulate sell transaction
    alert(`Sell Transaction Executed!\n\nProject: ${selectedSellListing.projectName}\nUnits Sold: ${sellQuantity}\nPrice per Unit: $${sellPrice}\nTotal Received: $${totalValue.toLocaleString()}\n\nRemaining Units Listed: ${remainingUnits}\n\nTransaction successful! Funds will be transferred to your account within 2 business days.`);
    
    setShowSellModal(false);
    setSelectedSellListing(null);
  };

  const handleSellSubmit = () => {
    if (!sellProject || !sellPrice || !sellQuantity) return;
    
    const totalValue = parseFloat(sellPrice) * sellQuantity;
    
    // Simulate listing creation
    alert(`Sell Order Created!\n\nProject: ${sellProject}\nQuantity: ${sellQuantity} units\nPrice: $${sellPrice} per unit\nTotal Value: $${totalValue.toLocaleString()}\n\nYour listing has been created and will be available to buyers shortly.`);
    
    setShowCreateListing(false);
    setSellProject('');
    setSellPrice('');
    setSellQuantity(1);
  };

  // Helper function to get max owned units for a project
  const getMaxOwnedUnits = (projectName: string): number => {
    const ownedUnits: { [key: string]: number } = {
      '25 Hardy St Duplex': 150,
      'Melbourne CBD Development': 50,
      'Sydney Debt Fund': 100,
      'Brisbane Residential Portfolio': 25,
      'Perth Mixed Use Development': 75
    };
    return ownedUnits[projectName] || 0;
  };

  // Helper function to get market price for a project
  const getMarketPrice = (projectName: string): number => {
    const marketPrices: { [key: string]: number } = {
      '25 Hardy St Duplex': 167.50,  // Updated to match listing price
      'Melbourne CBD Development': 125.50,
      'Sydney Debt Fund': 98.75,
      'Brisbane Residential Portfolio': 89.25,
      'Perth Mixed Use Development': 143.00
    };
    return marketPrices[projectName] || 125.50;
  };
  
  return (
    <div className="space-y-6">
      {/* OpenSea Style Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">Browse Marketplace</h2>
          <p className="text-muted-foreground">Discover and trade real estate investment opportunities</p>
        </div>
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2 bg-muted p-1 rounded-lg">
            <Button
              variant={viewType === 'grid' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewType('grid')}
              className="px-3"
            >
              <BarChart3 className="h-4 w-4" />
            </Button>
            <Button
              variant={viewType === 'list' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewType('list')}
              className="px-3"
            >
              <FileText className="h-4 w-4" />
            </Button>
          </div>
          <Button onClick={() => setShowCreateListing(true)} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="h-4 w-4 mr-2" />
            Create Listing
          </Button>
        </div>
      </div>
      
      {/* Featured Project Filters */}
      <div className="flex items-center space-x-2 mb-4">
        <Button
          variant={selectedFilter === 'all' ? 'default' : 'outline'}
          onClick={() => setSelectedFilter('all')}
          className="flex items-center space-x-2"
        >
          <BarChart3 className="h-4 w-4" />
          <span>All Projects</span>
        </Button>
        <Button
          variant={selectedFilter === 'top' ? 'default' : 'outline'}
          onClick={() => setSelectedFilter('top')}
          className="flex items-center space-x-2"
        >
          <TrendingUp className="h-4 w-4" />
          <span>Top Projects</span>
          <Badge variant="secondary" className="ml-1 text-xs">
            {sampleListings.filter(l => l.status === 'ACTIVE' && (l.metadata.liquidityScore || 0) >= 75 && (l.metadata.yieldEstimate || 0) >= 0.08).length}
          </Badge>
        </Button>
        <Button
          variant={selectedFilter === 'hot' ? 'default' : 'outline'}
          onClick={() => setSelectedFilter('hot')}
          className="flex items-center space-x-2"
        >
          <Zap className="h-4 w-4" />
          <span>Hot Projects</span>
          <Badge variant="secondary" className="ml-1 text-xs">
            {sampleListings.filter(l => {
              const discount = ((l.referencePrice - l.askPrice) / l.referencePrice) * 100;
              const daysSinceListed = (new Date().getTime() - l.createdAt.getTime()) / (1000 * 60 * 60 * 24);
              return l.status === 'ACTIVE' && daysSinceListed <= 7 && discount > 2;
            }).length}
          </Badge>
        </Button>
      </div>
      
      {/* OpenSea Style Search and Filters */}
      <div className="bg-white border rounded-lg p-4">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search by project name, location, or asset type..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 h-11 border-gray-200"
              />
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" className="h-11">
              <Filter className="h-4 w-4 mr-2" />
              Asset Type
            </Button>
            <Button variant="outline" className="h-11">
              Price Range
            </Button>
            <Button variant="outline" className="h-11">
              Location
            </Button>
            <Button variant="outline" className="h-11">
              Risk Level
            </Button>
          </div>
        </div>
        
        {/* Results Count and Filter Description */}
        <div className="flex items-center justify-between mt-4 pt-4 border-t">
          <div className="flex flex-col">
            <p className="text-sm text-muted-foreground">
              {filteredListings.length} investment opportunities available
              {selectedFilter === 'top' && ' • High liquidity & yield projects'}
              {selectedFilter === 'hot' && ' • Recently listed with attractive pricing'}
            </p>
            {selectedFilter !== 'all' && (
              <p className="text-xs text-blue-600 mt-1">
                {selectedFilter === 'top' && 'Showing projects with 75+ liquidity score and 8%+ yield estimate'}
                {selectedFilter === 'hot' && 'Showing recently listed projects (≤7 days) with 2%+ discount'}
              </p>
            )}
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-muted-foreground">Sort by:</span>
            <select className="text-sm bg-transparent border-0 focus:ring-0">
              <option>Recently Listed</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Yield: High to Low</option>
              <option>Risk: Low to High</option>
              {selectedFilter === 'top' && <option>Liquidity Score</option>}
              {selectedFilter === 'hot' && <option>Best Discount</option>}
            </select>
          </div>
        </div>
      </div>
      
      {/* OpenSea Style Grid/List View */}
      {viewType === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredListings.map((listing) => {
            const priceBand = calculatePriceBand(listing.referencePrice);
            const discountPremium = ((listing.askPrice - listing.referencePrice) / listing.referencePrice) * 100;
            
            return (
              <Card key={listing.id} className="group hover:shadow-lg transition-all duration-300 border-0 shadow-sm overflow-hidden">
                {/* Asset Image Placeholder */}
                <div className="relative h-48 bg-gradient-to-br from-blue-500 to-purple-600 overflow-hidden">
                  <div className="absolute inset-0 bg-black/20" />
                  <div className="absolute top-3 left-3 flex flex-col space-y-2">
                    <Badge className="bg-white/90 text-gray-900 hover:bg-white">
                      {listing.instrumentType}
                    </Badge>
                    
                    {/* Owned Listing Badge */}
                    {listing.metadata.isOwnedListing && (
                      <Badge className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white hover:from-purple-600 hover:to-indigo-600">
                        <Users className="h-3 w-3 mr-1" />
                        MY LISTING
                      </Badge>
                    )}
                    
                    {/* Top Project Badge */}
                    {!listing.metadata.isOwnedListing && listing.status === 'ACTIVE' && (listing.metadata.liquidityScore || 0) >= 75 && (listing.metadata.yieldEstimate || 0) >= 0.08 && (
                      <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white hover:from-yellow-500 hover:to-orange-600">
                        <TrendingUp className="h-3 w-3 mr-1" />
                        TOP
                      </Badge>
                    )}
                    
                    {/* Hot Project Badge */}
                    {!listing.metadata.isOwnedListing && (() => {
                      const discount = ((listing.referencePrice - listing.askPrice) / listing.referencePrice) * 100;
                      const daysSinceListed = (new Date().getTime() - listing.createdAt.getTime()) / (1000 * 60 * 60 * 24);
                      return listing.status === 'ACTIVE' && daysSinceListed <= 7 && discount > 2;
                    })() && (
                      <Badge className="bg-gradient-to-r from-red-500 to-pink-500 text-white hover:from-red-600 hover:to-pink-600">
                        <Zap className="h-3 w-3 mr-1" />
                        HOT
                      </Badge>
                    )}
                  </div>
                  <div className="absolute top-3 right-3">
                    <ListingStatusBadge status={listing.status} />
                  </div>
                  <div className="absolute bottom-3 left-3 text-white">
                    <h3 className="font-semibold text-lg">{listing.projectName}</h3>
                    <p className="text-sm opacity-90">Units: {listing.quantity}</p>
                       <Badge className="bg-gradient-to-r from-green-500 to-green-500 text-white hover:from-red-600 hover:to-pink-600">
                        {listing.metadata.yieldEstimate 
                          ? `${(listing.metadata.yieldEstimate * 100).toFixed(1)}% Yield`
                          : '8.5% Yield'
                        }
                      </Badge>
                  </div>
                  {/* Always show yield - make it more prominent */}
                </div>
                
                <CardContent className="p-4">
                  {/* Price Section */}
                  <div className="mb-4">
                    <div className="flex items-end justify-between mb-2">
                      <div>
                        <p className="text-2xl font-bold text-gray-900">
                          ${listing.askPrice.toFixed(0)}
                        </p>
                        <p className="text-sm text-muted-foreground">per unit</p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-semibold text-blue-600">
                          ${(listing.askPrice * listing.quantity).toLocaleString()}
                        </p>
                        <p className="text-xs text-muted-foreground">Total Value</p>
                      </div>
                    </div>
                    
                    <div className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${
                      discountPremium >= 0 
                        ? 'bg-red-50 text-red-700' 
                        : 'bg-green-50 text-green-700'
                    }`}>
                      {discountPremium >= 0 ? '+' : ''}{discountPremium.toFixed(1)}% vs reference
                    </div>
                  </div>
                  
                  {/* Project Details */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Seller</span>
                      <span className="font-medium">{listing.sellerAlias}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Risk Rating</span>
                      <Badge variant="outline" className="text-xs">
                        {listing.metadata.riskRating}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Liquidity Score</span>
                      <span className="font-medium">{listing.metadata.liquidityScore}/100</span>
                    </div>
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Eye className="h-4 w-4 mr-1" />
                      Details
                    </Button>
                    {listing.metadata.isOwnedListing ? (
                      <Button 
                        size="sm" 
                        className="flex-1 bg-red-600 hover:bg-red-700"
                        onClick={() => handleSellClick(listing)}
                      >
                        <TrendingDown className="h-4 w-4 mr-1" />
                        Sell Now
                      </Button>
                    ) : (
                      <Button 
                        size="sm" 
                        className="flex-1 bg-blue-600 hover:bg-blue-700"
                        onClick={() => handleBuyClick(listing)}
                      >
                        <ShoppingCart className="h-4 w-4 mr-1" />
                        Buy Now
                      </Button>
                    )}
                  </div>
                  
                  {/* Footer Info */}
                  <div className="mt-3 pt-3 border-t text-xs text-muted-foreground">
                    <div className="flex justify-between">
                      <span>Listed {listing.createdAt.toLocaleDateString()}</span>
                      <span>Expires {listing.expiresAt.toLocaleDateString()}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : (
        /* List View - Same as before but cleaner */
        <div className="space-y-4">
          {filteredListings.map((listing) => {
            const priceBand = calculatePriceBand(listing.referencePrice);
            const discountPremium = ((listing.askPrice - listing.referencePrice) / listing.referencePrice) * 100;
            
            return (
              <Card key={listing.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start space-x-4">
                      {/* Asset Thumbnail */}
                      <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex-shrink-0" />
                      
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <h3 className="font-semibold text-lg">{listing.projectName}</h3>
                          <Badge variant="outline">{listing.instrumentType}</Badge>
                          <ListingStatusBadge status={listing.status} />
                          
                          {/* Owned Listing Badge */}
                          {listing.metadata.isOwnedListing && (
                            <Badge className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white">
                              <Users className="h-3 w-3 mr-1" />
                              MY LISTING
                            </Badge>
                          )}
                          
                          {/* Top Project Badge */}
                          {!listing.metadata.isOwnedListing && listing.status === 'ACTIVE' && (listing.metadata.liquidityScore || 0) >= 75 && (listing.metadata.yieldEstimate || 0) >= 0.08 && (
                            <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white">
                              <TrendingUp className="h-3 w-3 mr-1" />
                              TOP
                            </Badge>
                          )}
                          
                          {/* Hot Project Badge */}
                          {!listing.metadata.isOwnedListing && (() => {
                            const discount = ((listing.referencePrice - listing.askPrice) / listing.referencePrice) * 100;
                            const daysSinceListed = (new Date().getTime() - listing.createdAt.getTime()) / (1000 * 60 * 60 * 24);
                            return listing.status === 'ACTIVE' && daysSinceListed <= 7 && discount > 2;
                          })() && (
                            <Badge className="bg-gradient-to-r from-red-500 to-pink-500 text-white">
                              <Zap className="h-3 w-3 mr-1" />
                              HOT
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">
                          Seller: {listing.sellerAlias} • Unit Type: {listing.metadata.unitType}
                        </p>
                        {listing.notes && (
                          <p className="text-sm text-gray-600 italic mb-2">"{listing.notes}"</p>
                        )}
                        
                        <div className="flex items-center space-x-4 text-sm">
                          <div className="flex items-center space-x-1">
                            <span className="text-muted-foreground">Risk:</span>
                            <Badge variant="outline" className="text-xs">
                              {listing.metadata.riskRating}
                            </Badge>
                          </div>
                          {listing.metadata.yieldEstimate && (
                            <div className="flex items-center space-x-1">
                              <span className="text-muted-foreground">Yield:</span>
                              <span className="font-medium text-green-600">
                                {(listing.metadata.yieldEstimate * 100).toFixed(1)}%
                              </span>
                            </div>
                          )}
                          <div className="flex items-center space-x-1">
                            <span className="text-muted-foreground">Liquidity:</span>
                            <span className="font-medium">{listing.metadata.liquidityScore}/100</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-2xl font-bold text-gray-900 mb-1">
                        ${listing.askPrice.toFixed(0)}
                      </div>
                      <div className="text-sm text-muted-foreground mb-1">
                        per unit • {listing.quantity} units
                      </div>
                      <div className="text-lg font-semibold text-blue-600 mb-2">
                        ${(listing.askPrice * listing.quantity).toLocaleString()} total
                      </div>
                      <div className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${
                        discountPremium >= 0 
                          ? 'bg-red-50 text-red-700' 
                          : 'bg-green-50 text-green-700'
                      }`}>
                        {discountPremium >= 0 ? '+' : ''}{discountPremium.toFixed(1)}% vs ref
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-4 gap-4 mb-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Reference Price:</span>
                      <div className="font-medium">${listing.referencePrice.toFixed(2)}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Price Band:</span>
                      <div className="font-medium">
                        ${priceBand.minPrice.toFixed(0)} - ${priceBand.maxPrice.toFixed(0)}
                      </div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Expires:</span>
                      <div className="font-medium">{listing.expiresAt.toLocaleDateString()}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Fees:</span>
                      <div className="font-medium">${listing.fees.total.toLocaleString()}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="text-xs text-muted-foreground">
                      Listed {listing.createdAt.toLocaleDateString()}
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-1" />
                        View Details
                      </Button>
                      {listing.metadata.isOwnedListing ? (
                        <Button 
                          size="sm" 
                          className="bg-red-600 hover:bg-red-700"
                          onClick={() => handleSellClick(listing)}
                        >
                          <TrendingDown className="h-4 w-4 mr-1" />
                          Sell Now
                        </Button>
                      ) : (
                        <Button 
                          size="sm" 
                          className="bg-blue-600 hover:bg-blue-700"
                          onClick={() => handleBuyClick(listing)}
                        >
                          <ShoppingCart className="h-4 w-4 mr-1" />
                          Buy Now
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
      
      {/* Load More / Pagination */}
      <div className="text-center py-8">
        <Button variant="outline" size="lg">
          Load More Listings
        </Button>
      </div>

      {/* Buy Modal */}
      <Dialog open={showBuyModal} onOpenChange={setShowBuyModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Buy Investment Units</DialogTitle>
          </DialogHeader>
          
          {selectedListing && (
            <div className="space-y-4">
              {/* Project Info */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold">{selectedListing.projectName}</h4>
                <p className="text-sm text-gray-600">
                  {selectedListing.instrumentType} • Available: {selectedListing.quantity} units
                </p>
                <p className="text-lg font-bold text-blue-600 mt-1">
                  ${selectedListing.askPrice.toFixed(2)} per unit
                </p>
              </div>

              {/* Order Type */}
              <div>
                <Label htmlFor="orderType">Order Type</Label>
                <Select value={orderType} onValueChange={(value: 'market' | 'limit') => setOrderType(value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="market">Market Order (Buy immediately)</SelectItem>
                    <SelectItem value="limit">Limit Order (Set your price)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Limit Price (if limit order) */}
              {orderType === 'limit' && (
                <div>
                  <Label htmlFor="limitPrice">Limit Price per Unit</Label>
                  <Input
                    id="limitPrice"
                    type="number"
                    step="0.01"
                    placeholder="Enter your price"
                    value={limitPrice}
                    onChange={(e) => setLimitPrice(e.target.value)}
                  />
                </div>
              )}

              {/* Quantity */}
              <div>
                <Label htmlFor="quantity">Quantity</Label>
                <Input
                  id="quantity"
                  type="number"
                  min="1"
                  max={selectedListing.quantity}
                  value={buyQuantity}
                  onChange={(e) => {
                    const value = parseInt(e.target.value) || 1;
                    const maxAvailable = selectedListing.quantity;
                    if (value > maxAvailable) {
                      setBuyQuantity(maxAvailable);
                    } else if (value < 1) {
                      setBuyQuantity(1);
                    } else {
                      setBuyQuantity(value);
                    }
                  }}
                />
                <p className="text-xs text-gray-500 mt-1">
                  Maximum: {selectedListing.quantity} units available
                </p>
                {buyQuantity > selectedListing.quantity && (
                  <p className="text-xs text-red-500 mt-1">
                    ⚠️ Cannot exceed {selectedListing.quantity} available units
                  </p>
                )}
              </div>

              {/* Order Summary */}
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span>Quantity:</span>
                  <span className="font-medium">{buyQuantity} units</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span>Price per unit:</span>
                  <span className="font-medium">
                    ${orderType === 'market' 
                      ? selectedListing.askPrice.toFixed(2) 
                      : (limitPrice || '0.00')
                    }
                  </span>
                </div>
                <div className="flex justify-between items-center text-lg font-bold border-t pt-2">
                  <span>Total Cost:</span>
                  <span className="text-blue-600">
                    ${orderType === 'market' 
                      ? (selectedListing.askPrice * buyQuantity).toLocaleString() 
                      : ((parseFloat(limitPrice) || 0) * buyQuantity).toLocaleString()
                    }
                  </span>
                </div>
              </div>

              {/* Fees Info */}
              <div className="text-xs text-gray-500">
                <p>• Trading fee: 0.5% of transaction value</p>
                <p>• Settlement time: T+2 business days</p>
                <p>• All orders subject to compliance review</p>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowBuyModal(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleBuySubmit}
              disabled={
                (orderType === 'limit' && !limitPrice) || 
                buyQuantity > selectedListing?.quantity ||
                buyQuantity < 1
              }
              className="bg-blue-600 hover:bg-blue-700"
            >
              {orderType === 'market' ? 'Buy Now' : 'Place Limit Order'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Sell Transaction Modal */}
      <Dialog open={showSellModal} onOpenChange={setShowSellModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Sell Investment Units</DialogTitle>
          </DialogHeader>
          
          {selectedSellListing && (
            <div className="space-y-4">
              {/* Project Info */}
              <div className="bg-red-50 p-4 rounded-lg">
                <h4 className="font-semibold">{selectedSellListing.projectName}</h4>
                <p className="text-sm text-gray-600">
                  {selectedSellListing.instrumentType} • Currently Listed: {selectedSellListing.quantity} units
                </p>
                <p className="text-lg font-bold text-red-600 mt-1">
                  ${selectedSellListing.askPrice.toFixed(2)} per unit (current listing price)
                </p>
              </div>

              {/* Sell Price */}
              <div>
                <Label htmlFor="sellPrice">Sell Price per Unit</Label>
                <Input
                  id="sellPrice"
                  type="number"
                  step="0.01"
                  placeholder="Enter sell price"
                  value={sellPrice}
                  onChange={(e) => setSellPrice(e.target.value)}
                />
                <p className="text-xs text-gray-500 mt-1">
                  Current listing price: ${selectedSellListing.askPrice.toFixed(2)} • Market price: ${selectedSellListing.referencePrice.toFixed(2)}
                </p>
              </div>

              {/* Quantity to Sell */}
              <div>
                <Label htmlFor="sellQuantity">Quantity to Sell</Label>
                <Input
                  id="sellQuantity"
                  type="number"
                  min="1"
                  max={selectedSellListing.quantity}
                  value={sellQuantity}
                  onChange={(e) => {
                    const value = parseInt(e.target.value) || 1;
                    const maxListed = selectedSellListing.quantity;
                    if (value > maxListed) {
                      setSellQuantity(maxListed);
                    } else if (value < 1) {
                      setSellQuantity(1);
                    } else {
                      setSellQuantity(value);
                    }
                  }}
                />
                <p className="text-xs text-gray-500 mt-1">
                  Maximum: {selectedSellListing.quantity} units currently listed
                </p>
                {sellQuantity > selectedSellListing.quantity && (
                  <p className="text-xs text-red-500 mt-1">
                    ⚠️ Cannot sell more than {selectedSellListing.quantity} listed units
                  </p>
                )}
              </div>

              {/* Transaction Summary */}
              <div className="bg-red-50 p-4 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span>Units to sell:</span>
                  <span className="font-medium">{sellQuantity} units</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span>Price per unit:</span>
                  <span className="font-medium">${sellPrice || '0.00'}</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span>Gross proceeds:</span>
                  <span className="font-medium">
                    ${((parseFloat(sellPrice) || 0) * sellQuantity).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between items-center mb-2 text-sm text-gray-600">
                  <span>Platform fee (1%):</span>
                  <span>-${(((parseFloat(sellPrice) || 0) * sellQuantity) * 0.01).toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center text-lg font-bold border-t pt-2">
                  <span>Net Proceeds:</span>
                  <span className="text-green-600">
                    ${(((parseFloat(sellPrice) || 0) * sellQuantity) * 0.99).toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Transaction Info */}
              <div className="text-xs text-gray-500">
                <p>• Transaction executes immediately at market price</p>
                <p>• Platform fee: 1.0% of transaction value</p>
                <p>• Settlement time: T+2 business days</p>
                <p>• Remaining units stay listed at current price</p>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowSellModal(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleSellTransaction}
              disabled={
                !sellPrice || 
                !sellQuantity ||
                sellQuantity > (selectedSellListing?.quantity || 0) ||
                sellQuantity < 1
              }
              className="bg-red-600 hover:bg-red-700"
            >
              Execute Sell Order
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Create Listing (Sell) Modal */}
      <Dialog open={showCreateListing} onOpenChange={setShowCreateListing}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Create Sell Listing</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            {/* Project Selection */}
            <div>
              <Label htmlFor="sellProject">Select Project</Label>
              <Select 
                value={sellProject} 
                onValueChange={(value) => {
                  setSellProject(value);
                  // Reset quantity when project changes to ensure it doesn't exceed new project's limits
                  const maxOwned = getMaxOwnedUnits(value);
                  if (sellQuantity > maxOwned) {
                    setSellQuantity(Math.min(sellQuantity, maxOwned) || 1);
                  }
                }}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Choose a project to sell" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="25 Hardy St Duplex">25 Hardy St Duplex (150 units owned)</SelectItem>
                  <SelectItem value="Melbourne CBD Development">Melbourne CBD Development (50 units owned)</SelectItem>
                  <SelectItem value="Sydney Debt Fund">Sydney Debt Fund (100 units owned)</SelectItem>
                  <SelectItem value="Brisbane Residential Portfolio">Brisbane Residential Portfolio (25 units owned)</SelectItem>
                  <SelectItem value="Perth Mixed Use Development">Perth Mixed Use Development (75 units owned)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Sell Price */}
            <div>
              <Label htmlFor="sellPrice">Price per Unit</Label>
              <Input
                id="sellPrice"
                type="number"
                step="0.01"
                placeholder="Enter price per unit"
                value={sellPrice}
                onChange={(e) => setSellPrice(e.target.value)}
              />
              <p className="text-xs text-gray-500 mt-1">
                Market price: ${getMarketPrice(sellProject)} • Suggested range: ${getMarketPrice(sellProject) - 5}.00 - ${getMarketPrice(sellProject) + 5}.00
              </p>
            </div>

            {/* Quantity */}
            <div>
              <Label htmlFor="sellQuantity">Quantity to Sell</Label>
              <Input
                id="sellQuantity"
                type="number"
                min="1"
                value={sellQuantity}
                onChange={(e) => {
                  const value = parseInt(e.target.value) || 1;
                  const maxOwned = getMaxOwnedUnits(sellProject);
                  if (value > maxOwned) {
                    setSellQuantity(maxOwned);
                  } else if (value < 1) {
                    setSellQuantity(1);
                  } else {
                    setSellQuantity(value);
                  }
                }}
              />
              <p className="text-xs text-gray-500 mt-1">
                Available to sell: {getMaxOwnedUnits(sellProject)} units
              </p>
              {sellQuantity > getMaxOwnedUnits(sellProject) && (
                <p className="text-xs text-red-500 mt-1">
                  ⚠️ Cannot exceed {getMaxOwnedUnits(sellProject)} owned units
                </p>
              )}
            </div>

            {/* Listing Summary */}
            <div className="bg-green-50 p-4 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <span>Quantity:</span>
                <span className="font-medium">{sellQuantity} units</span>
              </div>
              <div className="flex justify-between items-center mb-2">
                <span>Price per unit:</span>
                <span className="font-medium">${sellPrice || '0.00'}</span>
              </div>
              <div className="flex justify-between items-center text-lg font-bold border-t pt-2">
                <span>Total Value:</span>
                <span className="text-green-600">
                  ${((parseFloat(sellPrice) || 0) * sellQuantity).toLocaleString()}
                </span>
              </div>
            </div>

            {/* Fees Info */}
            <div className="text-xs text-gray-500">
              <p>• Listing fee: $25 flat fee</p>
              <p>• Success fee: 1.0% of sale value</p>
              <p>• Listing duration: 30 days (auto-renewable)</p>
              <p>• Settlement time: T+2 business days</p>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCreateListing(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleSellSubmit}
              disabled={
                !sellProject || 
                !sellPrice || 
                !sellQuantity ||
                sellQuantity > getMaxOwnedUnits(sellProject) ||
                sellQuantity < 1
              }
              className="bg-green-600 hover:bg-green-700"
            >
              Create Listing
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

// My Positions Tab
const MyPositionsTab = ({ onCreateListing }: { onCreateListing: () => void }) => {
  const { userHoldings } = sampleMarketplaceDashboardData;
  
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">My Holdings</h3>
        <Button onClick={onCreateListing}>
          <Plus className="h-4 w-4 mr-2" />
          Create Listing
        </Button>
      </div>
      
      <div className="grid gap-4">
        {userHoldings.map((holding, index) => {
          const gainLossPercent = (holding.unrealizedGainLoss / (holding.averageCostBasis * holding.totalUnits)) * 100;
          const isGain = holding.unrealizedGainLoss >= 0;
          
          return (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="font-semibold">{holding.projectId}</h4>
                    <p className="text-sm text-muted-foreground">
                      {holding.instrumentType} • {holding.totalUnits} total units
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold">
                      ${holding.currentMarketValue.toLocaleString()}
                    </div>
                    <div className={`text-sm ${isGain ? 'text-green-600' : 'text-red-600'}`}>
                      {isGain ? '+' : ''}${holding.unrealizedGainLoss.toLocaleString()} 
                      ({isGain ? '+' : ''}{gainLossPercent.toFixed(1)}%)
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-4 mb-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Available:</span>
                    <div className="font-medium">{holding.availableUnits} units</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Locked:</span>
                    <div className="font-medium">{holding.lockedUnits} units</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Avg Cost:</span>
                    <div className="font-medium">${holding.averageCostBasis.toFixed(2)}</div>
                  </div>
                </div>
                
                {holding.restrictions.length > 0 && (
                  <div className="mb-4">
                    <p className="text-sm text-muted-foreground mb-2">Restrictions:</p>
                    {holding.restrictions.map((restriction, idx) => (
                      <Badge key={idx} variant="outline" className="mr-2 mb-1">
                        {restriction.type}: {restriction.reason}
                      </Badge>
                    ))}
                  </div>
                )}
                
                <div className="flex space-x-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    disabled={holding.availableUnits === 0}
                  >
                    <Plus className="h-4 w-4 mr-1" />
                    List for Sale
                  </Button>
                  <Button variant="outline" size="sm">
                    <BarChart3 className="h-4 w-4 mr-1" />
                    Performance
                  </Button>
                  <Button variant="outline" size="sm">
                    <FileText className="h-4 w-4 mr-1" />
                    Statements
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

// Offers Tab
const OffersTab = () => {
  // State management for offers
  const [offers, setOffers] = useState(sampleOffers);
  
  // Helper function to get project name from listing ID
  const getProjectNameFromListing = (listingId: string): string => {
    const listingToProject: { [key: string]: string } = {
      'LIST-001': 'Melbourne CBD Development',
      'LIST-002': 'Sydney Debt Fund', 
      'LIST-003': 'Brisbane Residential Portfolio',
      'LIST-004': 'Perth Mixed Use Development',
      'LIST-005': '25 Hardy St Duplex'
    };
    return listingToProject[listingId] || 'Unknown Project';
  };

  // Handle accepting an offer
  const handleAcceptOffer = (offerId: string) => {
    setOffers(prevOffers => 
      prevOffers.map(offer => 
        offer.id === offerId 
          ? { ...offer, status: 'ACCEPTED' as OfferStatus, updatedAt: new Date() }
          : offer
      )
    );
    // Optional: Show success toast notification
    console.log(`Offer ${offerId} has been accepted`);
  };

  // Handle rejecting an offer
  const handleRejectOffer = (offerId: string) => {
    setOffers(prevOffers => 
      prevOffers.map(offer => 
        offer.id === offerId 
          ? { ...offer, status: 'REJECTED' as OfferStatus, updatedAt: new Date() }
          : offer
      )
    );
    // Optional: Show success toast notification
    console.log(`Offer ${offerId} has been rejected`);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Active Offers</h3>
        <div className="flex space-x-2">
          <Badge variant="outline">Pending: {offers.filter(o => o.status === 'PENDING').length}</Badge>
          <Badge variant="outline">Accepted: {offers.filter(o => o.status === 'ACCEPTED').length}</Badge>
        </div>
      </div>
      
      <div className="grid gap-4">
        {offers.map((offer) => {
          const projectName = getProjectNameFromListing(offer.listingId);
          const isHardyStOffer = projectName === '25 Hardy St Duplex';
          
          return (
          <Card key={offer.id} className={isHardyStOffer ? 'border-blue-200 bg-blue-50/30' : ''}>
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <h4 className="font-medium">Offer {offer.id}</h4>
                    <OfferStatusBadge status={offer.status} />
                    {isHardyStOffer && (
                      <Badge className="bg-blue-600 text-white text-xs">
                        MY LISTING
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm font-medium text-gray-900 mb-1">
                    {projectName}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Listing: {offer.listingId} • Round: {offer.negotiationRound}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Buyer: {offer.buyerAlias}
                  </p>
                </div>
                
                <div className="text-right">
                  <div className="text-lg font-bold text-blue-600">
                    ${offer.price.toFixed(2)}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {offer.quantity} units
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Total: ${(offer.price * offer.quantity).toLocaleString()}
                  </div>
                </div>
              </div>
              
              {offer.message && (
                <div className="mb-4 p-3 bg-gray-50 rounded">
                  <p className="text-sm italic">"{offer.message}"</p>
                </div>
              )}
              
              <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Created:</span>
                  <div className="font-medium">{offer.createdAt.toLocaleDateString()}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Expires:</span>
                  <div className="font-medium">{offer.expiresAt.toLocaleDateString()}</div>
                </div>
              </div>
              
              {/* Compliance Checks */}
              <div className="mb-4">
                <p className="text-sm text-muted-foreground mb-2">Compliance Status:</p>
                <div className="flex flex-wrap gap-1">
                  {offer.compliance.kycVerified && (
                    <Badge variant="secondary" className="text-xs">✓ KYC</Badge>
                  )}
                  {offer.compliance.walletActive && (
                    <Badge variant="secondary" className="text-xs">✓ Wallet</Badge>
                  )}
                  {offer.compliance.priceInBand && (
                    <Badge variant="secondary" className="text-xs">✓ Price Band</Badge>
                  )}
                  {offer.compliance.sufficientFunds && (
                    <Badge variant="secondary" className="text-xs">✓ Funds</Badge>
                  )}
                  <Badge variant="outline" className="text-xs">
                    Risk: {offer.compliance.riskScore}/100
                  </Badge>
                </div>
              </div>
              
              <div className="flex justify-between">
                <div className="text-xs text-muted-foreground">
                  Updated: {offer.updatedAt.toLocaleString()}
                </div>
                {offer.status === 'PENDING' && (
                  <div className="flex space-x-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleRejectOffer(offer.id)}
                    >
                      <X className="h-4 w-4 mr-1" />
                      Reject
                    </Button>
                    <Button 
                      size="sm"
                      onClick={() => handleAcceptOffer(offer.id)}
                    >
                      <CheckCircle className="h-4 w-4 mr-1" />
                      Accept
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
          );
        })}
      </div>
    </div>
  );
};

// Trade History Tab
const TradeHistoryTab = () => {
  // Helper function to get project name from project ID
  const getProjectNameFromId = (projectId: string): string => {
    const projectToName: { [key: string]: string } = {
      'PROJ-CBD-001': 'Melbourne CBD Development',
      'PROJ-DEBT-002': 'Sydney Debt Fund',
      'PROJ-RES-003': 'Brisbane Residential Portfolio',
      'PROJ-MIX-004': 'Perth Mixed Use Development',
      'PROJ-HARDY-004': '25 Hardy St Duplex'
    };
    return projectToName[projectId] || projectId;
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Trade History</h3>
        <Button variant="outline">
          <FileText className="h-4 w-4 mr-2" />
          Export Report
        </Button>
      </div>
      
      <div className="grid gap-4">
        {sampleTrades.map((trade) => {
          const projectName = getProjectNameFromId(trade.projectId);
          const isHardyStTrade = projectName === '25 Hardy St Duplex';
          
          return (
          <Card key={trade.id} className={isHardyStTrade ? 'border-blue-200 bg-blue-50/30' : ''}>
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <h4 className="font-medium">Trade {trade.id}</h4>
                    <TradeStatusBadge status={trade.status} />
                    {isHardyStTrade && (
                      <Badge className="bg-blue-600 text-white text-xs">
                        MY LISTING
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {projectName} • {trade.sellerAlias} → {trade.buyerAlias}
                  </p>
                </div>
                
                <div className="text-right">
                  <div className="text-lg font-bold">
                    ${trade.price.toFixed(2)}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {trade.quantity} units
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Total: ${trade.grossAmount.toLocaleString()}
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Gross:</span>
                  <div className="font-medium">${trade.grossAmount.toLocaleString()}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Fees:</span>
                  <div className="font-medium text-red-600">-${trade.fees.total.toLocaleString()}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Tax:</span>
                  <div className="font-medium text-red-600">-${trade.tax.total.toLocaleString()}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Net to Seller:</span>
                  <div className="font-medium text-green-600">${trade.netToSeller.toLocaleString()}</div>
                </div>
              </div>
              
              {trade.settlement && (
                <div className="mb-4 p-3 bg-green-50 rounded">
                  <div className="flex items-center space-x-2 mb-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="font-medium text-green-800">Settlement Complete</span>
                  </div>
                  <div className="text-xs text-green-700 space-y-1">
                    <div>Confirmation: {trade.settlement.confirmationNumber}</div>
                    <div>Settled: {trade.settledAt?.toLocaleString()}</div>
                    <div>Escrow: {trade.settlement.escrowAccount}</div>
                  </div>
                </div>
              )}
              
              <div className="flex justify-between">
                <div className="text-xs text-muted-foreground">
                  Settlement Status: {trade.settlement.auditTrailComplete ? '✓' : '⏳'} Audit • 
                  {trade.settlement.statementsUpdated ? '✓' : '⏳'} Statements • 
                  {trade.settlement.capTableUpdated ? '✓' : '⏳'} Cap Table
                </div>
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm">
                    <FileText className="h-4 w-4 mr-1" />
                    Receipt
                  </Button>
                  <Button variant="outline" size="sm">
                    <ExternalLink className="h-4 w-4 mr-1" />
                    Details
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
          );
        })}
      </div>
    </div>
  );
};

// Analytics Tab
const AnalyticsTab = () => {
  const { overview } = sampleMarketplaceDashboardData;
  
  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Marketplace Analytics</h3>
      
      {/* Market Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Average Discount</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {(overview.averageDiscount * 100).toFixed(1)}%
            </div>
            <Progress value={overview.averageDiscount * 100} className="mt-2" />
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Price Volatility</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {(overview.priceVolatility * 100).toFixed(1)}%
            </div>
            <Progress value={overview.priceVolatility * 100} className="mt-2" />
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Market Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{overview.totalTrades}</div>
            <p className="text-xs text-muted-foreground">total trades completed</p>
          </CardContent>
        </Card>
      </div>
      
      {/* Trading Volume by Project */}
      <Card>
        <CardHeader>
          <CardTitle>Trading Volume by Project (30 days)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {sampleMarketplaceDashboardData.topProjects.map((project) => (
              <div key={project.projectId} className="flex items-center justify-between">
                <div>
                  <div className="font-medium">{project.projectName}</div>
                  <div className="text-sm text-muted-foreground">
                    {project.listingCount} listings
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-medium">${project.volume30d.toLocaleString()}</div>
                  <div className="w-32 bg-gray-200 rounded-full h-2 mt-1">
                    <div 
                      className="bg-blue-600 h-2 rounded-full" 
                      style={{ width: `${(project.volume30d / Math.max(...sampleMarketplaceDashboardData.topProjects.map(p => p.volume30d))) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      
      {/* Market Efficiency Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Liquidity Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span>Overall Liquidity Index:</span>
                <span className="font-bold">{overview.liquidityIndex}/100</span>
              </div>
              <div className="flex justify-between">
                <span>Average Time to Trade:</span>
                <span>{overview.averageTimeToTrade} hours</span>
              </div>
              <div className="flex justify-between">
                <span>Market Depth:</span>
                <span>{overview.activeListings} active listings</span>
              </div>
              <div className="flex justify-between">
                <span>Price Discovery:</span>
                <span className="text-green-600">Efficient</span>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Risk Indicators</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span>Price Volatility:</span>
                <span>{(overview.priceVolatility * 100).toFixed(1)}%</span>
              </div>
              <div className="flex justify-between">
                <span>Settlement Success Rate:</span>
                <span className="text-green-600">98.5%</span>
              </div>
              <div className="flex justify-between">
                <span>Compliance Score:</span>
                <span className="text-green-600">94/100</span>
              </div>
              <div className="flex justify-between">
                <span>Market Risk:</span>
                <span className="text-yellow-600">Medium</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

// Alerts Tab
const AlertsTab = () => {
  const { alerts } = sampleMarketplaceDashboardData;
  
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Marketplace Alerts</h3>
        <Button variant="outline">
          <Shield className="h-4 w-4 mr-2" />
          Alert Settings
        </Button>
      </div>
      
      <div className="grid gap-4">
        {alerts.map((alert) => (
          <Card key={alert.id}>
            <CardContent className="p-4">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-1">
                  {alert.type === 'COMPLIANCE_ISSUE' && <AlertTriangle className="h-5 w-5 text-orange-500" />}
                  {alert.type === 'PRICE_CHANGE' && <TrendingUp className="h-5 w-5 text-blue-500" />}
                  {alert.type === 'NEW_LISTING' && <Building2 className="h-5 w-5 text-green-500" />}
                  {alert.type === 'TRADE_OPPORTUNITY' && <Handshake className="h-5 w-5 text-purple-500" />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <AlertBadge alert={alert} />
                    <span className="font-medium">{alert.projectName}</span>
                  </div>
                  <p className="text-sm text-gray-700 mb-2">{alert.message}</p>
                  {alert.actionRequired && (
                    <p className="text-sm text-blue-600 font-medium">
                      Action Required: {alert.actionRequired}
                    </p>
                  )}
                  <div className="text-xs text-muted-foreground">
                    {alert.createdAt.toLocaleString()}
                  </div>
                </div>
                <div className="flex-shrink-0">
                  <Button variant="ghost" size="sm">
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

// Main Marketplace Dashboard Component
export function MarketplaceDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [showCreateListing, setShowCreateListing] = useState(false);
  const [sellQuantity, setSellQuantity] = useState(1);
  const [sellPrice, setSellPrice] = useState('');
  const [sellProject, setSellProject] = useState('');
  
  // Simplified data for Top/Hot project filters
  const topProjectsSimple = [
    { id: '1', name: 'Melbourne CBD Development', type: 'Commercial', yield: 12.0, liquidityScore: 85 },
    { id: '2', name: 'Sydney Debt Fund', type: 'Debt', yield: 8.5, liquidityScore: 88 },
    { id: '3', name: 'Brisbane Residential Portfolio', type: 'Residential', yield: 9.5, liquidityScore: 78 }
  ];

  const hotProjectsSimple = [
    { id: '1', name: 'Perth Mixed Use Development', type: 'Mixed Use', discount: 12.0, daysAgo: 2 },
    { id: '2', name: 'Adelaide Warehouse Complex', type: 'Industrial', discount: 8.5, daysAgo: 5 },
    { id: '3', name: 'Gold Coast Resort Project', type: 'Hospitality', discount: 15.2, daysAgo: 1 }
  ];
  
  // Helper functions for create listing
  const getMaxOwnedUnits = (projectName: string): number => {
    const ownedUnits: { [key: string]: number } = {
      '25 Hardy St Duplex': 150,
      'Melbourne CBD Development': 50,
      'Sydney Debt Fund': 100,
      'Brisbane Residential Portfolio': 25,
      'Perth Mixed Use Development': 75
    };
    return ownedUnits[projectName] || 0;
  };

  const getMarketPrice = (projectName: string): number => {
    const marketPrices: { [key: string]: number } = {
      '25 Hardy St Duplex': 167.50,
      'Melbourne CBD Development': 125.50,
      'Sydney Debt Fund': 98.75,
      'Brisbane Residential Portfolio': 89.25,
      'Perth Mixed Use Development': 143.00
    };
    return marketPrices[projectName] || 125.50;
  };

  const handleSellSubmit = () => {
    if (!sellProject || !sellPrice || !sellQuantity) return;
    
    const totalValue = parseFloat(sellPrice) * sellQuantity;
    
    // Simulate listing creation
    alert(`Sell Order Created!\n\nProject: ${sellProject}\nQuantity: ${sellQuantity} units\nPrice: $${sellPrice} per unit\nTotal Value: $${totalValue.toLocaleString()}\n\nYour listing has been created and will be available to buyers shortly.`);
    
    setShowCreateListing(false);
    setSellProject('');
    setSellPrice('');
    setSellQuantity(1);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold">Phase 9: Investor Exit Marketplace</h1>
          <p className="text-muted-foreground">
            Secondary market for investor-to-investor transfers via bulletin board style marketplace
          </p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <BarChart3 className="h-4 w-4 mr-2" />
            Export Data
          </Button>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Create Listing
          </Button>
        </div>
      </div>
      
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="marketplace">Marketplace</TabsTrigger>
          <TabsTrigger value="positions">My Positions</TabsTrigger>
          <TabsTrigger value="offers">Offers</TabsTrigger>
          <TabsTrigger value="history">Trade History</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview">
          <OverviewTab topProjects={topProjectsSimple} hotProjects={hotProjectsSimple} />
        </TabsContent>
        
        <TabsContent value="marketplace">
          <MarketplaceTab 
            topProjects={topProjectsSimple} 
            hotProjects={hotProjectsSimple}
            showCreateListing={showCreateListing}
            setShowCreateListing={setShowCreateListing}
          />
        </TabsContent>
        
        <TabsContent value="positions">
          <MyPositionsTab onCreateListing={() => setShowCreateListing(true)} />
        </TabsContent>
        
        <TabsContent value="offers">
          <OffersTab />
        </TabsContent>
        
        <TabsContent value="history">
          <TradeHistoryTab />
        </TabsContent>
        
        <TabsContent value="analytics">
          <AnalyticsTab />
        </TabsContent>
      </Tabs>
      
      {/* Create Listing (Sell) Modal */}
      <Dialog open={showCreateListing} onOpenChange={setShowCreateListing}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Create Sell Listing</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            {/* Project Selection */}
            <div>
              <Label htmlFor="sellProject">Select Project</Label>
              <Select 
                value={sellProject} 
                onValueChange={(value) => {
                  setSellProject(value);
                  // Reset quantity when project changes to ensure it doesn't exceed new project's limits
                  const maxOwned = getMaxOwnedUnits(value);
                  if (sellQuantity > maxOwned) {
                    setSellQuantity(Math.min(sellQuantity, maxOwned) || 1);
                  }
                }}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Choose a project to sell" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="25 Hardy St Duplex">25 Hardy St Duplex (150 units owned)</SelectItem>
                  <SelectItem value="Melbourne CBD Development">Melbourne CBD Development (50 units owned)</SelectItem>
                  <SelectItem value="Sydney Debt Fund">Sydney Debt Fund (100 units owned)</SelectItem>
                  <SelectItem value="Brisbane Residential Portfolio">Brisbane Residential Portfolio (25 units owned)</SelectItem>
                  <SelectItem value="Perth Mixed Use Development">Perth Mixed Use Development (75 units owned)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Sell Price */}
            <div>
              <Label htmlFor="sellPrice">Price per Unit</Label>
              <Input
                id="sellPrice"
                type="number"
                step="0.01"
                placeholder="Enter price per unit"
                value={sellPrice}
                onChange={(e) => setSellPrice(e.target.value)}
              />
              <p className="text-xs text-gray-500 mt-1">
                Market price: ${getMarketPrice(sellProject)} • Suggested range: ${getMarketPrice(sellProject) - 5}.00 - ${getMarketPrice(sellProject) + 5}.00
              </p>
            </div>

            {/* Quantity */}
            <div>
              <Label htmlFor="sellQuantity">Quantity to Sell</Label>
              <Input
                id="sellQuantity"
                type="number"
                min="1"
                value={sellQuantity}
                onChange={(e) => {
                  const value = parseInt(e.target.value) || 1;
                  const maxOwned = getMaxOwnedUnits(sellProject);
                  if (value > maxOwned) {
                    setSellQuantity(maxOwned);
                  } else if (value < 1) {
                    setSellQuantity(1);
                  } else {
                    setSellQuantity(value);
                  }
                }}
              />
              <p className="text-xs text-gray-500 mt-1">
                Available to sell: {getMaxOwnedUnits(sellProject)} units
              </p>
              {sellQuantity > getMaxOwnedUnits(sellProject) && (
                <p className="text-xs text-red-500 mt-1">
                  ⚠️ Cannot exceed {getMaxOwnedUnits(sellProject)} owned units
                </p>
              )}
            </div>

            {/* Listing Summary */}
            <div className="bg-green-50 p-4 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <span>Quantity:</span>
                <span className="font-medium">{sellQuantity} units</span>
              </div>
              <div className="flex justify-between items-center mb-2">
                <span>Price per unit:</span>
                <span className="font-medium">${sellPrice || '0.00'}</span>
              </div>
              <div className="flex justify-between items-center text-lg font-bold border-t pt-2">
                <span>Total Value:</span>
                <span className="text-green-600">
                  ${((parseFloat(sellPrice) || 0) * sellQuantity).toLocaleString()}
                </span>
              </div>
            </div>

            {/* Fees Info */}
            <div className="text-xs text-gray-500">
              <p>• Listing fee: $25 flat fee</p>
              <p>• Success fee: 1.0% of sale value</p>
              <p>• Listing duration: 30 days (auto-renewable)</p>
              <p>• Settlement time: T+2 business days</p>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCreateListing(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleSellSubmit}
              disabled={
                !sellProject || 
                !sellPrice || 
                !sellQuantity ||
                sellQuantity > getMaxOwnedUnits(sellProject) ||
                sellQuantity < 1
              }
              className="bg-green-600 hover:bg-green-700"
            >
              Create Listing
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default MarketplaceDashboard;