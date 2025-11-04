"use client"

import React, { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Shield, 
  Users, 
  Settings, 
  BarChart3, 
  FileCheck,
  DollarSign,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  Star,
  Database,
  Lock,
  Wrench,
  Phone,
  Mail,
  Award,
  Activity,
  Building2,
  Zap,
  Globe,
  Search,
  Filter,
  Download,
  Upload,
  Edit,
  Eye,
  MessageSquare,
  Calculator,
  Target,
  UserCheck,
  Bell,
  Key,
  Monitor,
  Calendar,
  Briefcase,
  PieChart,
  Server,
  Cpu,
  HardDrive,
  NetworkIcon as Network,
  Smartphone,
  Laptop
} from 'lucide-react'

interface AdminFlowProps {}

const AdminFlow: React.FC<AdminFlowProps> = () => {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    adminProfile: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      employeeId: '',
      department: '',
      position: '',
      startDate: '',
      supervisor: '',
      securityClearance: ''
    },
    systemAccess: {
      accessLevel: '',
      permissions: [] as string[],
      systemRoles: [] as string[],
      dataAccess: [] as string[],
      approvalLimits: '',
      auditRequirements: true
    },
    platformSetup: {
      dashboardConfig: [] as string[],
      reportingFrequency: '',
      notificationSettings: [] as string[],
      integrationAccess: [] as string[],
      backupSchedule: '',
      maintenanceWindows: ''
    },
    userManagement: {
      userCreationRights: false,
      roleAssignmentRights: false,
      permissionModificationRights: false,
      accountSuspensionRights: false,
      bulkOperationsRights: false,
      auditLogAccess: true
    },
    compliance: {
      regulatoryFrameworks: [] as string[],
      auditSchedule: '',
      complianceReporting: [] as string[],
      riskManagement: [] as string[],
      documentationAccess: true,
      externalReporting: true
    }
  })

  const steps = [
    { id: 1, title: 'Admin Profile Setup', icon: Shield, description: 'Administrator account configuration' },
    { id: 2, title: 'System Access & Permissions', icon: Lock, description: 'Security clearance and role assignment' },
    { id: 3, title: 'Platform Configuration', icon: Settings, description: 'System setup and customization' },
    { id: 4, title: 'User Management Setup', icon: Users, description: 'User administration capabilities' },
    { id: 5, title: 'Compliance Framework', icon: FileCheck, description: 'Regulatory and audit configuration' },
    { id: 6, title: 'Analytics & Reporting', icon: BarChart3, description: 'Data insights and report generation' },
    { id: 7, title: 'System Monitoring', icon: Monitor, description: 'Platform health and performance' },
    { id: 8, title: 'Admin Dashboard', icon: Activity, description: 'Central command and control center' }
  ]

  // Sample data for demonstration
  const sampleAdmin = {
    name: "Alexandra Chen",
    role: "Platform Administrator",
    department: "Technology Operations",
    employeeId: "ADM-2024-001",
    clearance: "Level 3 - Full System Access",
    experience: "8 years",
    certifications: ["CISSP", "CISA", "AWS Solutions Architect"],
    lastLogin: "2025-10-08 09:15 AM",
    activeUsers: 2847,
    systemUptime: "99.97%"
  }

  const sampleSystemMetrics = {
    totalUsers: 2847,
    activeUsers: 1924,
    totalProjects: 156,
    totalInvestments: "$342.5M",
    systemUptime: "99.97%",
    avgResponseTime: "1.2s",
    dataStorage: "2.4TB",
    backupStatus: "Completed"
  }

  const sampleUserActivities = [
    {
      id: 1,
      user: "John Smith (Developer)",
      action: "Created new project",
      timestamp: "2025-10-08 10:30 AM",
      status: "Success",
      ipAddress: "203.45.67.89"
    },
    {
      id: 2,
      user: "Sarah Wilson (Investor)",
      action: "Completed KYC verification",
      timestamp: "2025-10-08 10:15 AM",
      status: "Success",
      ipAddress: "192.168.1.45"
    },
    {
      id: 3,
      user: "Mike Johnson (Property Manager)",
      action: "Updated property portfolio",
      timestamp: "2025-10-08 09:45 AM",
      status: "Success",
      ipAddress: "10.0.1.33"
    },
    {
      id: 4,
      user: "Unknown User",
      action: "Failed login attempt",
      timestamp: "2025-10-08 09:30 AM",
      status: "Failed",
      ipAddress: "185.220.101.45"
    }
  ]

  const sampleSystemAlerts = [
    {
      id: 1,
      type: "Security",
      message: "Multiple failed login attempts detected",
      severity: "High",
      timestamp: "2025-10-08 09:30 AM",
      status: "Investigating"
    },
    {
      id: 2,
      type: "Performance",
      message: "Database query response time elevated",
      severity: "Medium",
      timestamp: "2025-10-08 08:45 AM",
      status: "Monitoring"
    },
    {
      id: 3,
      type: "Compliance",
      message: "Monthly audit report due in 3 days",
      severity: "Low",
      timestamp: "2025-10-08 08:00 AM",
      status: "Pending"
    }
  ]

  const sampleComplianceMetrics = {
    auditCompliance: "98.5%",
    dataRetention: "Compliant",
    privacyCompliance: "100%",
    securityScore: "A+",
    lastAudit: "2025-09-15",
    nextAudit: "2025-12-15"
  }

  const handleInputChange = (section: string, field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section as keyof typeof prev],
        [field]: value
      }
    }))
  }

  const handleNext = () => {
    if (currentStep < 8) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Administrator Profile
                </CardTitle>
                <CardDescription>
                  Set up your administrator account and organizational details
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">First Name</Label>
                    <Input
                      id="firstName"
                      placeholder="Alexandra"
                      value={formData.adminProfile.firstName}
                      onChange={(e) => handleInputChange('adminProfile', 'firstName', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      placeholder="Chen"
                      value={formData.adminProfile.lastName}
                      onChange={(e) => handleInputChange('adminProfile', 'lastName', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Corporate Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="alexandra.chen@company.com"
                      value={formData.adminProfile.email}
                      onChange={(e) => handleInputChange('adminProfile', 'email', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="employeeId">Employee ID</Label>
                    <Input
                      id="employeeId"
                      placeholder="ADM-2024-001"
                      value={formData.adminProfile.employeeId}
                      onChange={(e) => handleInputChange('adminProfile', 'employeeId', e.target.value)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Briefcase className="h-5 w-5" />
                  Organizational Information
                </CardTitle>
                <CardDescription>
                  Department and role assignment within the organization
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="department">Department</Label>
                    <Select onValueChange={(value) => handleInputChange('adminProfile', 'department', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select department" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="technology">Technology Operations</SelectItem>
                        <SelectItem value="security">Information Security</SelectItem>
                        <SelectItem value="compliance">Compliance & Risk</SelectItem>
                        <SelectItem value="operations">Business Operations</SelectItem>
                        <SelectItem value="finance">Finance & Accounting</SelectItem>
                        <SelectItem value="legal">Legal & Regulatory</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="position">Position</Label>
                    <Select onValueChange={(value) => handleInputChange('adminProfile', 'position', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select position" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="platform-admin">Platform Administrator</SelectItem>
                        <SelectItem value="system-admin">System Administrator</SelectItem>
                        <SelectItem value="security-admin">Security Administrator</SelectItem>
                        <SelectItem value="compliance-admin">Compliance Administrator</SelectItem>
                        <SelectItem value="super-admin">Super Administrator</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="supervisor">Reporting Manager</Label>
                    <Input
                      id="supervisor"
                      placeholder="Director of Technology"
                      value={formData.adminProfile.supervisor}
                      onChange={(e) => handleInputChange('adminProfile', 'supervisor', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="startDate">Start Date</Label>
                    <Input
                      id="startDate"
                      type="date"
                      value={formData.adminProfile.startDate}
                      onChange={(e) => handleInputChange('adminProfile', 'startDate', e.target.value)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Sample Admin Profile: Alexandra Chen</CardTitle>
                <CardDescription>Platform Administrator - Technology Operations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">{sampleAdmin.experience}</div>
                    <div className="text-sm text-gray-600">Experience</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">{sampleAdmin.activeUsers}</div>
                    <div className="text-sm text-gray-600">Active Users</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">{sampleAdmin.systemUptime}</div>
                    <div className="text-sm text-gray-600">System Uptime</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600">3</div>
                    <div className="text-sm text-gray-600">Certifications</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )

      case 2:
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lock className="h-5 w-5" />
                  Security Clearance & Access Level
                </CardTitle>
                <CardDescription>
                  Define administrator security clearance and system access levels
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="securityClearance">Security Clearance Level</Label>
                    <Select onValueChange={(value) => handleInputChange('adminProfile', 'securityClearance', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select clearance level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="level-1">Level 1 - Basic Access</SelectItem>
                        <SelectItem value="level-2">Level 2 - Elevated Access</SelectItem>
                        <SelectItem value="level-3">Level 3 - Full System Access</SelectItem>
                        <SelectItem value="level-4">Level 4 - Super Administrator</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="accessLevel">Primary Access Level</Label>
                    <Select onValueChange={(value) => handleInputChange('systemAccess', 'accessLevel', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select access level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="read-only">Read Only</SelectItem>
                        <SelectItem value="read-write">Read/Write</SelectItem>
                        <SelectItem value="admin">Administrator</SelectItem>
                        <SelectItem value="super-admin">Super Administrator</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Key className="h-5 w-5" />
                  System Permissions
                </CardTitle>
                <CardDescription>
                  Configure specific system permissions and capabilities
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label className="text-base font-medium">Core System Access</Label>
                    <div className="space-y-2 mt-2">
                      {[
                        'User Management',
                        'System Configuration',
                        'Database Administration',
                        'Security Settings',
                        'Audit Logs',
                        'Backup Management'
                      ].map((permission) => (
                        <div key={permission} className="flex items-center space-x-2">
                          <Checkbox id={permission} defaultChecked />
                          <Label htmlFor={permission} className="text-sm">{permission}</Label>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <Label className="text-base font-medium">Data Access Rights</Label>
                    <div className="space-y-2 mt-2">
                      {[
                        'User Personal Data',
                        'Financial Records',
                        'Transaction History',
                        'Investment Data',
                        'Property Information',
                        'Compliance Reports'
                      ].map((dataAccess) => (
                        <div key={dataAccess} className="flex items-center space-x-2">
                          <Checkbox id={dataAccess} defaultChecked />
                          <Label htmlFor={dataAccess} className="text-sm">{dataAccess}</Label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Approval Limits & Restrictions
                </CardTitle>
                <CardDescription>
                  Set financial approval limits and operational restrictions
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="approvalLimits">Financial Approval Limit</Label>
                    <Select onValueChange={(value) => handleInputChange('systemAccess', 'approvalLimits', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select approval limit" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="10k">Up to $10,000</SelectItem>
                        <SelectItem value="50k">Up to $50,000</SelectItem>
                        <SelectItem value="100k">Up to $100,000</SelectItem>
                        <SelectItem value="500k">Up to $500,000</SelectItem>
                        <SelectItem value="unlimited">Unlimited</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="auditRequirements"
                      checked={formData.systemAccess.auditRequirements}
                      onCheckedChange={(checked) => handleInputChange('systemAccess', 'auditRequirements', checked)}
                    />
                    <Label htmlFor="auditRequirements">Require audit trail for all actions</Label>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )

      case 3:
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Dashboard Configuration
                </CardTitle>
                <CardDescription>
                  Customize your administrative dashboard and interface
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {[
                    'User Analytics',
                    'System Performance',
                    'Security Monitoring',
                    'Financial Overview',
                    'Compliance Status',
                    'Audit Logs',
                    'Backup Status',
                    'Integration Health',
                    'Alert Center'
                  ].map((widget) => (
                    <div key={widget} className="flex items-center space-x-2">
                      <Checkbox id={widget} defaultChecked />
                      <Label htmlFor={widget} className="text-sm">{widget}</Label>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Notification Settings
                </CardTitle>
                <CardDescription>
                  Configure alert and notification preferences
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="reportingFrequency">Reporting Frequency</Label>
                    <Select onValueChange={(value) => handleInputChange('platformSetup', 'reportingFrequency', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select frequency" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="real-time">Real-time</SelectItem>
                        <SelectItem value="hourly">Hourly</SelectItem>
                        <SelectItem value="daily">Daily</SelectItem>
                        <SelectItem value="weekly">Weekly</SelectItem>
                        <SelectItem value="monthly">Monthly</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label className="text-base font-medium">Alert Types</Label>
                    <div className="space-y-2 mt-2">
                      {[
                        'Security Incidents',
                        'System Performance',
                        'User Registration',
                        'Failed Login Attempts',
                        'Compliance Violations'
                      ].map((alert) => (
                        <div key={alert} className="flex items-center space-x-2">
                          <Checkbox id={alert} defaultChecked />
                          <Label htmlFor={alert} className="text-sm">{alert}</Label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5" />
                  System Integration Access
                </CardTitle>
                <CardDescription>
                  Configure access to external systems and APIs
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { name: 'AWS Console', description: 'Cloud infrastructure management', access: true },
                    { name: 'Database Admin', description: 'Direct database access', access: true },
                    { name: 'Monitoring Tools', description: 'System performance monitoring', access: true },
                    { name: 'Security SIEM', description: 'Security information and event management', access: true },
                    { name: 'Backup Systems', description: 'Data backup and recovery', access: true },
                    { name: 'API Gateway', description: 'API management and monitoring', access: false }
                  ].map((integration) => (
                    <div key={integration.name} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <div className="font-medium">{integration.name}</div>
                        <div className="text-sm text-gray-600">{integration.description}</div>
                      </div>
                      <Button 
                        variant={integration.access ? "secondary" : "default"}
                        size="sm"
                      >
                        {integration.access ? 'Enabled' : 'Enable'}
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )

      case 4:
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  User Administration Rights
                </CardTitle>
                <CardDescription>
                  Configure user management capabilities and permissions
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label className="text-base font-medium">User Management Actions</Label>
                    <div className="space-y-3 mt-2">
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="userCreation"
                          checked={formData.userManagement.userCreationRights}
                          onCheckedChange={(checked) => handleInputChange('userManagement', 'userCreationRights', checked)}
                        />
                        <Label htmlFor="userCreation">Create new user accounts</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="roleAssignment"
                          checked={formData.userManagement.roleAssignmentRights}
                          onCheckedChange={(checked) => handleInputChange('userManagement', 'roleAssignmentRights', checked)}
                        />
                        <Label htmlFor="roleAssignment">Assign and modify user roles</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="permissionModification"
                          checked={formData.userManagement.permissionModificationRights}
                          onCheckedChange={(checked) => handleInputChange('userManagement', 'permissionModificationRights', checked)}
                        />
                        <Label htmlFor="permissionModification">Modify user permissions</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="accountSuspension"
                          checked={formData.userManagement.accountSuspensionRights}
                          onCheckedChange={(checked) => handleInputChange('userManagement', 'accountSuspensionRights', checked)}
                        />
                        <Label htmlFor="accountSuspension">Suspend/activate accounts</Label>
                      </div>
                    </div>
                  </div>
                  <div>
                    <Label className="text-base font-medium">Bulk Operations</Label>
                    <div className="space-y-3 mt-2">
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="bulkOperations"
                          checked={formData.userManagement.bulkOperationsRights}
                          onCheckedChange={(checked) => handleInputChange('userManagement', 'bulkOperationsRights', checked)}
                        />
                        <Label htmlFor="bulkOperations">Bulk user operations</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="auditLogAccess"
                          checked={formData.userManagement.auditLogAccess}
                          onCheckedChange={(checked) => handleInputChange('userManagement', 'auditLogAccess', checked)}
                        />
                        <Label htmlFor="auditLogAccess">Access user audit logs</Label>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <UserCheck className="h-5 w-5" />
                  Current User Overview
                </CardTitle>
                <CardDescription>
                  Platform user statistics and demographics
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">{sampleSystemMetrics.totalUsers}</div>
                    <div className="text-sm text-gray-600">Total Users</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">{sampleSystemMetrics.activeUsers}</div>
                    <div className="text-sm text-gray-600">Active Users</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">847</div>
                    <div className="text-sm text-gray-600">Investors</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600">156</div>
                    <div className="text-sm text-gray-600">Developers</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  Recent User Activities
                </CardTitle>
                <CardDescription>
                  Monitor user actions and system usage
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {sampleUserActivities.map((activity) => (
                    <div key={activity.id} className="flex items-center justify-between p-3 border rounded">
                      <div className="flex-1">
                        <div className="font-medium text-sm">{activity.action}</div>
                        <div className="text-xs text-gray-600">{activity.user} • {activity.timestamp}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={activity.status === 'Success' ? 'default' : 'destructive'}>
                          {activity.status}
                        </Badge>
                        <span className="text-xs text-gray-500">{activity.ipAddress}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )

      case 5:
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileCheck className="h-5 w-5" />
                  Regulatory Compliance Framework
                </CardTitle>
                <CardDescription>
                  Configure compliance monitoring and regulatory adherence
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {[
                    'ASIC Compliance',
                    'AUSTRAC Requirements',
                    'Privacy Act 1988',
                    'Corporations Act 2001',
                    'Real Estate Regulations',
                    'Financial Services Regulations',
                    'Data Protection Standards',
                    'Anti-Money Laundering',
                    'Consumer Protection Laws'
                  ].map((framework) => (
                    <div key={framework} className="flex items-center space-x-2">
                      <Checkbox id={framework} defaultChecked />
                      <Label htmlFor={framework} className="text-sm">{framework}</Label>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Audit & Reporting Schedule
                </CardTitle>
                <CardDescription>
                  Set up automated compliance reporting and audit schedules
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="auditSchedule">Audit Frequency</Label>
                    <Select onValueChange={(value) => handleInputChange('compliance', 'auditSchedule', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select frequency" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="monthly">Monthly</SelectItem>
                        <SelectItem value="quarterly">Quarterly</SelectItem>
                        <SelectItem value="bi-annual">Bi-annual</SelectItem>
                        <SelectItem value="annual">Annual</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label className="text-base font-medium">Compliance Reports</Label>
                    <div className="space-y-2 mt-2">
                      {[
                        'Financial Transactions',
                        'User KYC Status',
                        'Data Security',
                        'Privacy Compliance',
                        'Regulatory Changes'
                      ].map((report) => (
                        <div key={report} className="flex items-center space-x-2">
                          <Checkbox id={report} defaultChecked />
                          <Label htmlFor={report} className="text-sm">{report}</Label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Current Compliance Status
                </CardTitle>
                <CardDescription>
                  Overview of platform compliance metrics
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">{sampleComplianceMetrics.auditCompliance}</div>
                    <div className="text-sm text-gray-600">Audit Compliance</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">{sampleComplianceMetrics.privacyCompliance}</div>
                    <div className="text-sm text-gray-600">Privacy Compliance</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">{sampleComplianceMetrics.securityScore}</div>
                    <div className="text-sm text-gray-600">Security Score</div>
                  </div>
                </div>
                <div className="mt-4 p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center gap-2 text-green-800">
                    <CheckCircle className="h-4 w-4" />
                    <span className="text-sm font-medium">All compliance requirements currently met</span>
                  </div>
                  <div className="text-sm text-green-600 mt-1">
                    Last audit: {sampleComplianceMetrics.lastAudit} • Next audit: {sampleComplianceMetrics.nextAudit}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )

      case 6:
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Analytics Dashboard Configuration
                </CardTitle>
                <CardDescription>
                  Set up data analytics and business intelligence reporting
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="metrics" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="metrics">Key Metrics</TabsTrigger>
                    <TabsTrigger value="reports">Report Types</TabsTrigger>
                    <TabsTrigger value="visualization">Visualization</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="metrics" className="space-y-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <Card>
                        <CardContent className="p-4 text-center">
                          <Users className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                          <div className="text-2xl font-bold">{sampleSystemMetrics.totalUsers}</div>
                          <div className="text-sm text-gray-600">Total Users</div>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardContent className="p-4 text-center">
                          <Building2 className="h-8 w-8 text-green-500 mx-auto mb-2" />
                          <div className="text-2xl font-bold">{sampleSystemMetrics.totalProjects}</div>
                          <div className="text-sm text-gray-600">Active Projects</div>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardContent className="p-4 text-center">
                          <DollarSign className="h-8 w-8 text-purple-500 mx-auto mb-2" />
                          <div className="text-2xl font-bold">{sampleSystemMetrics.totalInvestments}</div>
                          <div className="text-sm text-gray-600">Total Investments</div>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardContent className="p-4 text-center">
                          <TrendingUp className="h-8 w-8 text-orange-500 mx-auto mb-2" />
                          <div className="text-2xl font-bold">{sampleSystemMetrics.systemUptime}</div>
                          <div className="text-sm text-gray-600">System Uptime</div>
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="reports" className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-base font-medium">Operational Reports</Label>
                        <div className="space-y-2 mt-2">
                          {[
                            'User Activity Summary',
                            'System Performance',
                            'Security Incident Reports',
                            'Backup Status Reports',
                            'Integration Health'
                          ].map((report) => (
                            <div key={report} className="flex items-center space-x-2">
                              <Checkbox id={report} defaultChecked />
                              <Label htmlFor={report} className="text-sm">{report}</Label>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <Label className="text-base font-medium">Business Reports</Label>
                        <div className="space-y-2 mt-2">
                          {[
                            'Financial Performance',
                            'Investment Analytics',
                            'User Growth Metrics',
                            'Project Progress',
                            'Revenue Analytics'
                          ].map((report) => (
                            <div key={report} className="flex items-center space-x-2">
                              <Checkbox id={report} defaultChecked />
                              <Label htmlFor={report} className="text-sm">{report}</Label>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="visualization" className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Card>
                        <CardHeader className="pb-3">
                          <CardTitle className="text-lg">Chart Types</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                          {[
                            'Line Charts - Trend Analysis',
                            'Bar Charts - Comparison Data',
                            'Pie Charts - Distribution',
                            'Heat Maps - Activity Patterns',
                            'Gauges - Performance Metrics'
                          ].map((chart) => (
                            <div key={chart} className="flex items-center space-x-2">
                              <Checkbox id={chart} defaultChecked />
                              <Label htmlFor={chart} className="text-sm">{chart}</Label>
                            </div>
                          ))}
                        </CardContent>
                      </Card>
                      <Card>
                        <CardHeader className="pb-3">
                          <CardTitle className="text-lg">Export Options</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                          <Button variant="outline" className="w-full justify-start">
                            <Download className="h-4 w-4 mr-2" />
                            Export to PDF
                          </Button>
                          <Button variant="outline" className="w-full justify-start">
                            <Download className="h-4 w-4 mr-2" />
                            Export to Excel
                          </Button>
                          <Button variant="outline" className="w-full justify-start">
                            <Download className="h-4 w-4 mr-2" />
                            Export to CSV
                          </Button>
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        )

      case 7:
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Monitor className="h-5 w-5" />
                  System Health Monitoring
                </CardTitle>
                <CardDescription>
                  Real-time platform monitoring and performance tracking
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center">
                        <Server className="h-8 w-8 text-green-500" />
                        <div className="ml-4">
                          <p className="text-sm font-medium text-gray-600">Server Status</p>
                          <p className="text-2xl font-bold text-green-600">Online</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center">
                        <Cpu className="h-8 w-8 text-blue-500" />
                        <div className="ml-4">
                          <p className="text-sm font-medium text-gray-600">CPU Usage</p>
                          <p className="text-2xl font-bold">24.3%</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center">
                        <HardDrive className="h-8 w-8 text-purple-500" />
                        <div className="ml-4">
                          <p className="text-sm font-medium text-gray-600">Storage Used</p>
                          <p className="text-2xl font-bold">{sampleSystemMetrics.dataStorage}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center">
                        <Network className="h-8 w-8 text-orange-500" />
                        <div className="ml-4">
                          <p className="text-sm font-medium text-gray-600">Response Time</p>
                          <p className="text-2xl font-bold">{sampleSystemMetrics.avgResponseTime}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5" />
                  System Alerts & Incidents
                </CardTitle>
                <CardDescription>
                  Active alerts and system incidents requiring attention
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {sampleSystemAlerts.map((alert) => (
                    <div key={alert.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <AlertTriangle className={`h-4 w-4 ${
                            alert.severity === 'High' ? 'text-red-500' :
                            alert.severity === 'Medium' ? 'text-yellow-500' : 'text-blue-500'
                          }`} />
                          <span className="font-medium text-sm">{alert.message}</span>
                        </div>
                        <div className="text-xs text-gray-600 mt-1">
                          {alert.type} • {alert.timestamp}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={
                          alert.severity === 'High' ? 'destructive' :
                          alert.severity === 'Medium' ? 'default' : 'secondary'
                        }>
                          {alert.severity}
                        </Badge>
                        <Badge variant="outline">{alert.status}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-5 w-5" />
                  Backup & Recovery Status
                </CardTitle>
                <CardDescription>
                  Data backup status and disaster recovery readiness
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <CheckCircle className="h-8 w-8 text-green-500 mx-auto mb-2" />
                    <div className="font-medium text-green-800">Last Backup</div>
                    <div className="text-sm text-green-600">2 hours ago</div>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <Database className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                    <div className="font-medium text-blue-800">Backup Size</div>
                    <div className="text-sm text-blue-600">847 GB</div>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <Clock className="h-8 w-8 text-purple-500 mx-auto mb-2" />
                    <div className="font-medium text-purple-800">Retention</div>
                    <div className="text-sm text-purple-600">90 days</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )

      case 8:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <Users className="h-8 w-8 text-blue-500" />
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Total Users</p>
                      <p className="text-2xl font-bold">{sampleSystemMetrics.totalUsers}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <Activity className="h-8 w-8 text-green-500" />
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">System Uptime</p>
                      <p className="text-2xl font-bold">{sampleSystemMetrics.systemUptime}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <DollarSign className="h-8 w-8 text-purple-500" />
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Total Value</p>
                      <p className="text-2xl font-bold">{sampleSystemMetrics.totalInvestments}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <Shield className="h-8 w-8 text-orange-500" />
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Security Score</p>
                      <p className="text-2xl font-bold">A+</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="h-5 w-5" />
                    Recent System Activities
                  </CardTitle>
                  <CardDescription>
                    Latest platform activities and user actions
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {sampleUserActivities.slice(0, 3).map((activity) => (
                      <div key={activity.id} className="flex items-center justify-between p-3 border rounded">
                        <div className="flex-1">
                          <div className="font-medium text-sm">{activity.action}</div>
                          <div className="text-xs text-gray-600">{activity.user}</div>
                        </div>
                        <div className="text-xs text-gray-500">{activity.timestamp}</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5" />
                    Active Alerts
                  </CardTitle>
                  <CardDescription>
                    System alerts requiring attention
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {sampleSystemAlerts.map((alert) => (
                      <div key={alert.id} className="flex items-center justify-between p-3 border rounded">
                        <div className="flex-1">
                          <div className="font-medium text-sm">{alert.type}</div>
                          <div className="text-xs text-gray-600">{alert.message}</div>
                        </div>
                        <Badge variant={
                          alert.severity === 'High' ? 'destructive' :
                          alert.severity === 'Medium' ? 'default' : 'secondary'
                        }>
                          {alert.severity}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Platform Performance Overview
                </CardTitle>
                <CardDescription>
                  Comprehensive system metrics and performance indicators
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                  <div className="text-center">
                    <div className="text-lg font-bold text-green-600">{sampleSystemMetrics.activeUsers}</div>
                    <div className="text-sm text-gray-600">Active Users</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-blue-600">{sampleSystemMetrics.totalProjects}</div>
                    <div className="text-sm text-gray-600">Projects</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-purple-600">{sampleSystemMetrics.avgResponseTime}</div>
                    <div className="text-sm text-gray-600">Avg Response</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-orange-600">{sampleSystemMetrics.dataStorage}</div>
                    <div className="text-sm text-gray-600">Data Storage</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-red-600">3</div>
                    <div className="text-sm text-gray-600">Active Alerts</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-cyan-600">{sampleSystemMetrics.backupStatus}</div>
                    <div className="text-sm text-gray-600">Last Backup</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex items-center justify-center p-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
              <div className="text-center">
                <Shield className="h-16 w-16 text-blue-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Admin Journey Complete!
                </h3>
                <p className="text-gray-600 mb-4">
                  Your administrative dashboard is fully configured and operational. You now have complete platform oversight and control.
                </p>
                <div className="flex gap-2 justify-center">
                  <Button>
                    <Users className="h-4 w-4 mr-2" />
                    Manage Users
                  </Button>
                  <Button variant="outline">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    View Analytics
                  </Button>
                  <Button variant="outline">
                    <Settings className="h-4 w-4 mr-2" />
                    System Settings
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Admin Journey: End-to-End Flow
          </h1>
          <p className="text-xl text-gray-600 mb-6">
            Complete administrative experience from account setup to platform management
          </p>
          <div className="flex justify-center">
            <Progress value={(currentStep / 8) * 100} className="w-96" />
          </div>
          <p className="text-sm text-gray-500 mt-2">
            Step {currentStep} of 8: {steps[currentStep - 1]?.title}
          </p>
        </div>

        {/* Steps Navigation */}
        <div className="mb-8">
          <div className="flex flex-wrap justify-center gap-2 md:gap-4">
            {steps.map((step) => (
              <div
                key={step.id}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all ${
                  currentStep === step.id
                    ? 'bg-blue-600 text-white shadow-lg'
                    : currentStep > step.id
                    ? 'bg-green-100 text-green-800'
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                <step.icon className="h-4 w-4" />
                <span className="text-sm font-medium hidden sm:inline">
                  {step.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="max-w-6xl mx-auto">
          {renderStepContent()}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between max-w-6xl mx-auto mt-8">
          <Button
            onClick={handlePrevious}
            disabled={currentStep === 1}
            variant="outline"
          >
            Previous
          </Button>
          <Button
            onClick={handleNext}
            disabled={currentStep === 8}
            className="bg-blue-600 hover:bg-blue-700"
          >
            {currentStep === 8 ? 'Complete' : 'Next'}
          </Button>
        </div>
      </div>
    </div>
  )
}

export default AdminFlow