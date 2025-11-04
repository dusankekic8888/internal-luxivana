"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  Building2, 
  DollarSign, 
  TrendingUp, 
  Clock, 
  AlertTriangle,
  CheckCircle,
  Users,
  FileText,
  Calendar,
  BarChart3,
  Download,
  Eye,
  Send,
  XCircle
} from 'lucide-react';
import { 
  sampleExitDashboardData,
  sampleClosingStatements,
  sampleSettlementBatches,
  sampleFinalStatements,
  calculateIRR,
  calculateMultiple
} from '@/lib/phase8-sample-data';
import type { 
  ExitRequest, 
  ExitStatus, 
  ExitType,
  ClosingStatement,
  SettlementBatch,
  FinalStatement,
  ExitAlert
} from '@/lib/phase8-types';

// Status badge component
const StatusBadge = ({ status }: { status: ExitStatus }) => {
  const variants = {
    'REQUESTED': 'bg-blue-100 text-blue-800',
    'UNDER_REVIEW': 'bg-yellow-100 text-yellow-800',
    'APPROVED': 'bg-green-100 text-green-800',
    'REJECTED': 'bg-red-100 text-red-800',
    'EXECUTED': 'bg-purple-100 text-purple-800',
    'CLOSED': 'bg-gray-100 text-gray-800'
  };
  
  return (
    <Badge className={variants[status]}>
      {status.replace('_', ' ')}
    </Badge>
  );
};

// Exit type badge component
const ExitTypeBadge = ({ type }: { type: ExitType }) => {
  const variants = {
    'SALE': 'bg-emerald-100 text-emerald-800',
    'REFI': 'bg-blue-100 text-blue-800',
    'BUYBACK': 'bg-orange-100 text-orange-800',
    'PARTIAL': 'bg-purple-100 text-purple-800'
  };
  
  return (
    <Badge className={variants[type]}>
      {type}
    </Badge>
  );
};

// Alert severity badge
const AlertBadge = ({ alert }: { alert: ExitAlert }) => {
  const variants = {
    'INFO': 'bg-blue-100 text-blue-800',
    'WARNING': 'bg-yellow-100 text-yellow-800',
    'ERROR': 'bg-red-100 text-red-800'
  };
  
  return (
    <Badge className={variants[alert.severity]}>
      {alert.severity}
    </Badge>
  );
};

// Overview Tab
const OverviewTab = () => {
  const { analytics, activeExits, recentClosings } = sampleExitDashboardData;
  
  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Exits</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analytics.totalExits}</div>
            <p className="text-xs text-muted-foreground">
              {Object.values(analytics.exitsByStatus).filter(v => v > 0).length} active
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Volume</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${(analytics.totalVolume / 1000000).toFixed(1)}M
            </div>
            <p className="text-xs text-muted-foreground">
              AUD total exit value
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average IRR</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {(analytics.averageIRR * 100).toFixed(1)}%
            </div>
            <p className="text-xs text-muted-foreground">
              {(analytics.performanceMetrics.projectedVsActualReturns * 100).toFixed(1)}% vs projected
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">On-Time Rate</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {(analytics.performanceMetrics.onTimeClosingRate * 100).toFixed(0)}%
            </div>
            <p className="text-xs text-muted-foreground">
              Avg {analytics.averageTimeToClose} days to close
            </p>
          </CardContent>
        </Card>
      </div>
      
      {/* Exit Types Distribution */}
      <Card>
        <CardHeader>
          <CardTitle>Exit Types Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Object.entries(analytics.exitsByType).map(([type, count]) => (
              <div key={type} className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <ExitTypeBadge type={type as ExitType} />
                  <span className="text-sm">{type}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full" 
                      style={{ width: `${(count / analytics.totalExits) * 100}%` }}
                    />
                  </div>
                  <span className="text-sm font-medium">{count}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      
      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Active Exits ({activeExits.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activeExits.slice(0, 3).map((exit) => (
                <div key={exit.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <div className="font-medium">{exit.id}</div>
                    <div className="text-sm text-muted-foreground">
                      {exit.type} • Due {exit.timeline.proposedClosingDate.toLocaleDateString()}
                    </div>
                  </div>
                  <StatusBadge status={exit.status} />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Recent Closings ({recentClosings.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentClosings.slice(0, 3).map((exit) => (
                <div key={exit.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <div className="font-medium">{exit.id}</div>
                    <div className="text-sm text-muted-foreground">
                      {exit.type} • Closed {exit.timeline.actualClosingDate?.toLocaleDateString()}
                    </div>
                  </div>
                  <StatusBadge status={exit.status} />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

// Exit Requests Tab
const ExitRequestsTab = () => {
  const { activeExits, recentClosings } = sampleExitDashboardData;
  const allExits = [...activeExits, ...recentClosings];
  
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Exit Requests Management</h3>
        <Button>
          <FileText className="h-4 w-4 mr-2" />
          New Exit Request
        </Button>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>All Exit Requests</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {allExits.map((exit) => (
              <div key={exit.id} className="border rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <h4 className="font-medium">{exit.id}</h4>
                      <ExitTypeBadge type={exit.type} />
                      <StatusBadge status={exit.status} />
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Project: {exit.projectId} • Developer: {exit.developerId}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Submitted: {exit.submittedAt.toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <FileText className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="font-medium">Timeline:</span>
                    <div className="mt-1">
                      <div>Proposed: {exit.timeline.proposedClosingDate.toLocaleDateString()}</div>
                      {exit.timeline.actualClosingDate && (
                        <div>Actual: {exit.timeline.actualClosingDate.toLocaleDateString()}</div>
                      )}
                    </div>
                  </div>
                  <div>
                    <span className="font-medium">Documents:</span>
                    <div className="mt-1">
                      {exit.documents.length} uploaded
                      {exit.documents.filter(d => d.approved).length > 0 && (
                        <span className="text-green-600 ml-1">
                          ({exit.documents.filter(d => d.approved).length} approved)
                        </span>
                      )}
                    </div>
                  </div>
                  <div>
                    <span className="font-medium">RFIs:</span>
                    <div className="mt-1">
                      {exit.rfis.length} total
                      {exit.rfis.filter(r => r.status === 'OPEN').length > 0 && (
                        <span className="text-orange-600 ml-1">
                          ({exit.rfis.filter(r => r.status === 'OPEN').length} open)
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                
                {exit.notes && (
                  <div className="mt-3 p-2 bg-gray-50 rounded text-sm">
                    <span className="font-medium">Notes:</span> {exit.notes}
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

// Closing Statements Tab
const ClosingStatementsTab = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Closing Statements</h3>
        <Button>
          <FileText className="h-4 w-4 mr-2" />
          Generate Statement
        </Button>
      </div>
      
      <div className="grid gap-6">
        {sampleClosingStatements.map((statement) => (
          <Card key={statement.id}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle>{statement.id} v{statement.version}</CardTitle>
                  <p className="text-muted-foreground">Project: {statement.projectId}</p>
                </div>
                <div className="flex items-center space-x-2">
                  {statement.approved && (
                    <Badge className="bg-green-100 text-green-800">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Approved
                    </Badge>
                  )}
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Financial Summary */}
                <div>
                  <h4 className="font-medium mb-3">Financial Summary</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Gross Proceeds:</span>
                      <span className="font-mono">
                        ${statement.components.grossProceeds.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Total Costs:</span>
                      <span className="font-mono text-red-600">
                        -${statement.components.totalCosts.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Luxivana Payback:</span>
                      <span className="font-mono text-red-600">
                        -${statement.components.luxivanaPayback.total.toLocaleString()}
                      </span>
                    </div>
                    <hr />
                    <div className="flex justify-between font-medium">
                      <span>Net Distributable:</span>
                      <span className="font-mono text-green-600">
                        ${statement.netDistributableProceeds.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
                
                {/* Investor Allocations */}
                <div>
                  <h4 className="font-medium mb-3">Investor Allocations</h4>
                  <div className="space-y-3">
                    {statement.allocations.map((allocation) => (
                      <div key={allocation.investorId} className="border rounded p-3">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <div className="font-medium text-sm">{allocation.investorName}</div>
                            <div className="text-xs text-muted-foreground">
                              {allocation.investorType} • ${allocation.originalInvestment.toLocaleString()} invested
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-medium">
                              ${allocation.netDistribution.toLocaleString()}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {(allocation.finalIRR * 100).toFixed(1)}% IRR
                            </div>
                          </div>
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {allocation.finalMultiple.toFixed(2)}x multiple
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              {statement.notes && (
                <div className="mt-4 p-3 bg-blue-50 rounded">
                  <span className="font-medium text-sm">Notes:</span>
                  <p className="text-sm mt-1">{statement.notes}</p>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

// Settlement Batches Tab
const SettlementBatchesTab = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Settlement Batches</h3>
        <Button>
          <Send className="h-4 w-4 mr-2" />
          Execute Settlement
        </Button>
      </div>
      
      <div className="grid gap-6">
        {sampleSettlementBatches.map((batch) => (
          <Card key={batch.id}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle>{batch.id}</CardTitle>
                  <p className="text-muted-foreground">
                    {batch.type} • Project: {batch.projectId}
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge className={
                    batch.status === 'COMPLETED' ? 'bg-green-100 text-green-800' :
                    batch.status === 'FAILED' ? 'bg-red-100 text-red-800' :
                    'bg-yellow-100 text-yellow-800'
                  }>
                    {batch.status}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {/* Batch Summary */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <div>
                  <div className="text-sm text-muted-foreground">Gross Amount</div>
                  <div className="font-mono">
                    ${batch.totalGross.toLocaleString()} {batch.currency}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Total Fees</div>
                  <div className="font-mono text-red-600">
                    ${batch.totalFees.toLocaleString()} {batch.currency}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Tax Withheld</div>
                  <div className="font-mono text-red-600">
                    ${batch.totalTax.toLocaleString()} {batch.currency}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Net Amount</div>
                  <div className="font-mono text-green-600">
                    ${batch.totalNet.toLocaleString()} {batch.currency}
                  </div>
                </div>
              </div>
              
              {/* Settlement Items */}
              <div>
                <h4 className="font-medium mb-3">Settlement Items ({batch.items.length})</h4>
                <div className="space-y-2">
                  {batch.items.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-3 border rounded">
                      <div>
                        <div className="font-medium text-sm">{item.recipientName}</div>
                        <div className="text-xs text-muted-foreground">
                          {item.recipientType} • {item.memo}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-mono text-sm">
                          ${item.amountNet.toLocaleString()} {batch.currency}
                        </div>
                        <div className="flex items-center space-x-1">
                          <Badge className={
                            item.status === 'PAID' ? 'bg-green-100 text-green-800' :
                            item.status === 'FAILED' ? 'bg-red-100 text-red-800' :
                            'bg-yellow-100 text-yellow-800'
                          }>
                            {item.status}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {batch.notes && (
                <div className="mt-4 p-3 bg-gray-50 rounded">
                  <span className="font-medium text-sm">Notes:</span>
                  <p className="text-sm mt-1">{batch.notes}</p>
                </div>
              )}
              
              <div className="mt-4 text-xs text-muted-foreground">
                Created: {batch.createdAt.toLocaleString()} | 
                {batch.executedAt && ` Executed: ${batch.executedAt.toLocaleString()}`}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

// Final Statements Tab
const FinalStatementsTab = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Final Investment Statements</h3>
        <Button>
          <FileText className="h-4 w-4 mr-2" />
          Generate Statements
        </Button>
      </div>
      
      <div className="grid gap-6">
        {sampleFinalStatements.map((statement) => (
          <Card key={statement.id}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle>Final Statement - {statement.investorId}</CardTitle>
                  <p className="text-muted-foreground">
                    Project: {statement.projectId} • Period: {statement.periodStart.toLocaleDateString()} - {statement.periodEnd.toLocaleDateString()}
                  </p>
                </div>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Download PDF
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Investment Summary */}
                <div>
                  <h4 className="font-medium mb-3">Investment Summary</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Original Commitment:</span>
                      <span className="font-mono">
                        ${statement.investmentSummary.originalCommitment.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Total Funded:</span>
                      <span className="font-mono">
                        ${statement.investmentSummary.totalFunded.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Average Ownership:</span>
                      <span className="font-mono">
                        {statement.investmentSummary.averageOwnership.toFixed(1)}%
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Investment Period:</span>
                      <span className="font-mono">
                        {Math.round(statement.investmentSummary.investmentPeriod / 30)} months
                      </span>
                    </div>
                  </div>
                </div>
                
                {/* Return Summary */}
                <div>
                  <h4 className="font-medium mb-3">Return Summary</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Total Distributions:</span>
                      <span className="font-mono text-green-600">
                        ${statement.returnSummary.totalDistributions.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Capital Returned:</span>
                      <span className="font-mono">
                        ${statement.returnSummary.capitalReturned.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Income Distributions:</span>
                      <span className="font-mono">
                        ${statement.returnSummary.incomeDistributions.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Gross IRR:</span>
                      <span className="font-mono font-medium">
                        {(statement.returnSummary.grossIRR * 100).toFixed(1)}%
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Total Multiple:</span>
                      <span className="font-mono font-medium">
                        {statement.returnSummary.totalMultiple.toFixed(2)}x
                      </span>
                    </div>
                  </div>
                </div>
                
                {/* Performance Metrics */}
                <div>
                  <h4 className="font-medium mb-3">Performance Metrics</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Risk-Adjusted Return:</span>
                      <span className="font-mono">
                        {(statement.performanceMetrics.riskAdjustedReturn * 100).toFixed(1)}%
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Volatility:</span>
                      <span className="font-mono">
                        {(statement.performanceMetrics.volatility * 100).toFixed(1)}%
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sharpe Ratio:</span>
                      <span className="font-mono">
                        {statement.performanceMetrics.sharpeRatio.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Time to Breakeven:</span>
                      <span className="font-mono">
                        {Math.round(statement.performanceMetrics.timeToBreakeven / 30)} months
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Distribution History */}
              <div className="mt-6">
                <h4 className="font-medium mb-3">Distribution History</h4>
                <div className="space-y-2">
                  {statement.distributionHistory.map((dist, index) => (
                    <div key={index} className="flex items-center justify-between p-2 border rounded">
                      <div>
                        <div className="text-sm font-medium">{dist.description}</div>
                        <div className="text-xs text-muted-foreground">
                          {dist.date.toLocaleDateString()} • {dist.type}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-mono">
                          ${dist.amount.toLocaleString()}
                        </div>
                        <div className="text-xs text-muted-foreground font-mono">
                          ${dist.cumulativeTotal.toLocaleString()} total
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Tax Information */}
              <div className="mt-6 p-3 bg-yellow-50 rounded">
                <h4 className="font-medium mb-2">Tax Information (Year {statement.taxInformation.taxYear})</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex justify-between">
                    <span>Taxable Income:</span>
                    <span className="font-mono">
                      ${statement.taxInformation.taxableIncome.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Capital Gains:</span>
                    <span className="font-mono">
                      ${statement.taxInformation.capitalGains.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>K-1 Generated:</span>
                    <span>{statement.taxInformation.k1Generated ? 'Yes' : 'No'}</span>
                  </div>
                </div>
              </div>
              
              {/* Documents */}
              <div className="mt-4">
                <h4 className="font-medium mb-2">Related Documents</h4>
                <div className="flex flex-wrap gap-2">
                  {statement.documents.map((doc) => (
                    <Button key={doc.id} variant="outline" size="sm">
                      <Download className="h-3 w-3 mr-1" />
                      {doc.name}
                    </Button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

// Analytics Tab
const AnalyticsTab = () => {
  const { analytics } = sampleExitDashboardData;
  
  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Exit Analytics & Performance</h3>
      
      {/* Performance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Average Multiple</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analytics.averageMultiple.toFixed(2)}x</div>
            <Progress value={analytics.averageMultiple * 50} className="mt-2" />
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Performance vs Projected</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              +{(analytics.performanceMetrics.projectedVsActualReturns * 100).toFixed(1)}%
            </div>
            <Progress value={60} className="mt-2" />
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Repeat Investor Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {(analytics.performanceMetrics.repeatInvestorRate * 100).toFixed(0)}%
            </div>
            <Progress value={analytics.performanceMetrics.repeatInvestorRate * 100} className="mt-2" />
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Satisfaction Score</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {analytics.performanceMetrics.investorSatisfactionScore?.toFixed(1)}/5.0
            </div>
            <Progress value={(analytics.performanceMetrics.investorSatisfactionScore || 0) * 20} className="mt-2" />
          </CardContent>
        </Card>
      </div>
      
      {/* Status Distribution */}
      <Card>
        <CardHeader>
          <CardTitle>Exit Status Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Object.entries(analytics.exitsByStatus).map(([status, count]) => (
              <div key={status} className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <StatusBadge status={status as ExitStatus} />
                  <span className="text-sm">{status.replace('_', ' ')}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-purple-600 h-2 rounded-full" 
                      style={{ width: `${(count / analytics.totalExits) * 100}%` }}
                    />
                  </div>
                  <span className="text-sm font-medium w-8 text-right">{count}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      
      {/* Cost Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Average Closing Costs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="text-center">
                <div className="text-3xl font-bold">
                  {(analytics.performanceMetrics.averageClosingCosts * 100).toFixed(1)}%
                </div>
                <div className="text-sm text-muted-foreground">of gross proceeds</div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Brokerage & Marketing:</span>
                  <span>2.0%</span>
                </div>
                <div className="flex justify-between">
                  <span>Legal & Professional:</span>
                  <span>0.8%</span>
                </div>
                <div className="flex justify-between">
                  <span>Taxes & Transfer Fees:</span>
                  <span>1.0%</span>
                </div>
                <div className="flex justify-between">
                  <span>Other Costs:</span>
                  <span>0.7%</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Timeline Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="text-center">
                <div className="text-3xl font-bold">
                  {analytics.averageTimeToClose}
                </div>
                <div className="text-sm text-muted-foreground">days average to close</div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>On-Time Closings:</span>
                  <span className="text-green-600">
                    {(analytics.performanceMetrics.onTimeClosingRate * 100).toFixed(0)}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Early Closings:</span>
                  <span className="text-blue-600">12%</span>
                </div>
                <div className="flex justify-between">
                  <span>Delayed Closings:</span>
                  <span className="text-orange-600">
                    {(100 - analytics.performanceMetrics.onTimeClosingRate * 100).toFixed(0)}%
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

// Alerts & Timeline Tab
const AlertsTimelineTab = () => {
  const { alerts, timeline } = sampleExitDashboardData;
  
  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Alerts & Timeline</h3>
      
      {/* Active Alerts */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <AlertTriangle className="h-5 w-5 text-orange-500" />
            <span>Active Alerts ({alerts.length})</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {alerts.map((alert) => (
              <div key={alert.id} className="border rounded-lg p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <AlertBadge alert={alert} />
                      <span className="font-medium">{alert.projectName}</span>
                    </div>
                    <p className="text-sm">{alert.message}</p>
                    {alert.actionRequired && (
                      <p className="text-sm text-blue-600 mt-1">
                        <strong>Action Required:</strong> {alert.actionRequired}
                      </p>
                    )}
                  </div>
                  <div className="text-right text-sm text-muted-foreground">
                    {alert.createdAt.toLocaleDateString()}
                  </div>
                </div>
                {alert.assignedTo && (
                  <div className="text-xs text-muted-foreground">
                    Assigned to: {alert.assignedTo}
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      
      {/* Timeline */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calendar className="h-5 w-5 text-blue-500" />
            <span>Upcoming Milestones</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {timeline.map((item) => (
              <div key={item.id} className="border rounded-lg p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <Badge className={
                        item.status === 'ON_TRACK' ? 'bg-green-100 text-green-800' :
                        item.status === 'AT_RISK' ? 'bg-yellow-100 text-yellow-800' :
                        item.status === 'DELAYED' ? 'bg-red-100 text-red-800' :
                        'bg-gray-100 text-gray-800'
                      }>
                        {item.status.replace('_', ' ')}
                      </Badge>
                      <Badge className={
                        item.priority === 'CRITICAL' ? 'bg-red-100 text-red-800' :
                        item.priority === 'HIGH' ? 'bg-orange-100 text-orange-800' :
                        item.priority === 'MEDIUM' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-gray-100 text-gray-800'
                      }>
                        {item.priority}
                      </Badge>
                    </div>
                    <h4 className="font-medium">{item.milestone}</h4>
                    <p className="text-sm text-muted-foreground">{item.projectName}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium">
                      {item.dueDate.toLocaleDateString()}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Due in {Math.ceil((item.dueDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days
                    </div>
                  </div>
                </div>
                <div className="text-xs text-muted-foreground">
                  Owner: {item.owner}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

// Main Exit Dashboard Component
export function ExitDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  
  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold">Phase 8: Developer Exit Management</h1>
          <p className="text-muted-foreground">
            End-of-investment lifecycle: property exits, closing calculations, and final distributions
          </p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <BarChart3 className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button>
            <Building2 className="h-4 w-4 mr-2" />
            New Exit Request
          </Button>
        </div>
      </div>
      
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="requests">Exit Requests</TabsTrigger>
          <TabsTrigger value="statements">Closing Statements</TabsTrigger>
          <TabsTrigger value="settlements">Settlements</TabsTrigger>
          <TabsTrigger value="final-statements">Final Statements</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview">
          <OverviewTab />
        </TabsContent>
        
        <TabsContent value="requests">
          <ExitRequestsTab />
        </TabsContent>
        
        <TabsContent value="statements">
          <ClosingStatementsTab />
        </TabsContent>
        
        <TabsContent value="settlements">
          <SettlementBatchesTab />
        </TabsContent>
        
        <TabsContent value="final-statements">
          <FinalStatementsTab />
        </TabsContent>
        
        <TabsContent value="analytics">
          <AnalyticsTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default ExitDashboard;