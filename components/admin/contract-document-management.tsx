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
import { 
  FileText,
  Plus,
  Edit,
  Download,
  Eye,
  CheckCircle,
  Clock,
  Users,
  Scale,
  Shield,
  AlertTriangle,
  Copy
} from "lucide-react"
import { ContractTemplate, GeneratedContract, ContractVariable } from "@/lib/admin-types"

interface ContractDocumentManagementProps {
  templates: ContractTemplate[]
  generatedContracts: GeneratedContract[]
  onCreateTemplate: (template: Partial<ContractTemplate>) => void
  onUpdateTemplate: (templateId: string, updates: Partial<ContractTemplate>) => void
  onGenerateContract: (templateId: string, projectId: string, variables: Record<string, any>) => void
  onApproveContract: (contractId: string) => void
}

export function ContractDocumentManagement({
  templates,
  generatedContracts,
  onCreateTemplate,
  onUpdateTemplate,
  onGenerateContract,
  onApproveContract
}: ContractDocumentManagementProps) {
  const [selectedTemplate, setSelectedTemplate] = useState<ContractTemplate | null>(null)
  const [selectedContract, setSelectedContract] = useState<GeneratedContract | null>(null)
  const [isCreatingTemplate, setIsCreatingTemplate] = useState(false)
  const [newTemplate, setNewTemplate] = useState<Partial<ContractTemplate>>({
    name: "",
    type: "investment_agreement",
    content: "",
    variables: [],
    regulatoryCompliance: []
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-green-100 text-green-800"
      case "signed": return "bg-green-100 text-green-800"
      case "executed": return "bg-purple-100 text-purple-800"
      case "draft": return "bg-gray-100 text-gray-800"
      case "pending_signature": return "bg-yellow-100 text-yellow-800"
      case "deprecated": return "bg-red-100 text-red-800"
      case "terminated": return "bg-red-100 text-red-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getContractTypeIcon = (type: string) => {
    switch (type) {
      case "investment_agreement": return <Scale className="h-4 w-4" />
      case "development_agreement": return <FileText className="h-4 w-4" />
      case "disclosure_statement": return <Eye className="h-4 w-4" />
      case "compliance_certificate": return <Shield className="h-4 w-4" />
      default: return <FileText className="h-4 w-4" />
    }
  }

  const activeTemplates = templates.filter(t => t.status === "active")
  const draftTemplates = templates.filter(t => t.status === "draft")
  const pendingContracts = generatedContracts.filter(c => c.status === "pending_signature")
  const signedContracts = generatedContracts.filter(c => c.status === "signed" || c.status === "executed")

  const handleCreateTemplate = () => {
    onCreateTemplate({
      ...newTemplate,
      version: "1.0",
      status: "draft",
      approvedAt: new Date(),
      approvedBy: "admin" // This would come from auth context
    })
    setNewTemplate({
      name: "",
      type: "investment_agreement",
      content: "",
      variables: [],
      regulatoryCompliance: []
    })
    setIsCreatingTemplate(false)
  }

  const addVariable = () => {
    setNewTemplate(prev => ({
      ...prev,
      variables: [
        ...(prev.variables || []),
        {
          name: "",
          type: "text",
          required: true,
          description: "",
          defaultValue: ""
        }
      ]
    }))
  }

  const updateVariable = (index: number, field: keyof ContractVariable, value: any) => {
    setNewTemplate(prev => ({
      ...prev,
      variables: prev.variables?.map((variable, i) => 
        i === index ? { ...variable, [field]: value } : variable
      ) || []
    }))
  }

  const removeVariable = (index: number) => {
    setNewTemplate(prev => ({
      ...prev,
      variables: prev.variables?.filter((_, i) => i !== index) || []
    }))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Contract & Document Management</h3>
          <p className="text-sm text-muted-foreground">
            Standardized contracts, disclosures, and compliance documentation
          </p>
        </div>
        <div className="flex gap-2">
          <Dialog open={isCreatingTemplate} onOpenChange={setIsCreatingTemplate}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-1" />
                New Template
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Create Contract Template</DialogTitle>
                <DialogDescription>
                  Create a standardized contract template with variables and compliance requirements
                </DialogDescription>
              </DialogHeader>
              
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="template-name">Template Name</Label>
                    <Input
                      id="template-name"
                      value={newTemplate.name}
                      onChange={(e) => setNewTemplate(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="e.g., Standard Investment Agreement"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="template-type">Template Type</Label>
                    <Select 
                      value={newTemplate.type} 
                      onValueChange={(value) => setNewTemplate(prev => ({ ...prev, type: value as any }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="investment_agreement">Investment Agreement</SelectItem>
                        <SelectItem value="development_agreement">Development Agreement</SelectItem>
                        <SelectItem value="disclosure_statement">Disclosure Statement</SelectItem>
                        <SelectItem value="compliance_certificate">Compliance Certificate</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="template-content">Contract Content</Label>
                  <Textarea
                    id="template-content"
                    value={newTemplate.content}
                    onChange={(e) => setNewTemplate(prev => ({ ...prev, content: e.target.value }))}
                    placeholder="Enter the contract template content with {{variable_name}} placeholders..."
                    className="min-h-[200px] font-mono text-sm"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label>Template Variables</Label>
                    <Button type="button" variant="outline" size="sm" onClick={addVariable}>
                      <Plus className="h-4 w-4 mr-1" />
                      Add Variable
                    </Button>
                  </div>
                  <div className="space-y-2 max-h-40 overflow-y-auto">
                    {newTemplate.variables?.map((variable, index) => (
                      <div key={index} className="grid grid-cols-5 gap-2 p-2 border rounded">
                        <Input
                          placeholder="Variable name"
                          value={variable.name}
                          onChange={(e) => updateVariable(index, "name", e.target.value)}
                        />
                        <Select 
                          value={variable.type} 
                          onValueChange={(value) => updateVariable(index, "type", value)}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="text">Text</SelectItem>
                            <SelectItem value="number">Number</SelectItem>
                            <SelectItem value="date">Date</SelectItem>
                            <SelectItem value="currency">Currency</SelectItem>
                            <SelectItem value="boolean">Boolean</SelectItem>
                          </SelectContent>
                        </Select>
                        <Input
                          placeholder="Description"
                          value={variable.description}
                          onChange={(e) => updateVariable(index, "description", e.target.value)}
                        />
                        <Input
                          placeholder="Default value"
                          value={variable.defaultValue}
                          onChange={(e) => updateVariable(index, "defaultValue", e.target.value)}
                        />
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => removeVariable(index)}
                        >
                          Remove
                        </Button>
                      </div>
                    )) || []}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="compliance">Regulatory Compliance</Label>
                  <Textarea
                    id="compliance"
                    value={newTemplate.regulatoryCompliance?.join(", ")}
                    onChange={(e) => setNewTemplate(prev => ({ 
                      ...prev, 
                      regulatoryCompliance: e.target.value.split(",").map(s => s.trim()).filter(Boolean)
                    }))}
                    placeholder="Enter applicable regulations (comma-separated): e.g., ASIC Corporations Act 2001, AUSTRAC AML/CTF Act"
                  />
                </div>
              </div>
              
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsCreatingTemplate(false)}>
                  Cancel
                </Button>
                <Button onClick={handleCreateTemplate} disabled={!newTemplate.name || !newTemplate.content}>
                  Create Template
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Active Templates</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{activeTemplates.length}</div>
            <p className="text-xs text-muted-foreground">Ready for use</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Generated Contracts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{generatedContracts.length}</div>
            <p className="text-xs text-muted-foreground">Total contracts</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Pending Signatures</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{pendingContracts.length}</div>
            <p className="text-xs text-muted-foreground">Awaiting signatures</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Signed Contracts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">{signedContracts.length}</div>
            <p className="text-xs text-muted-foreground">Fully executed</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="templates" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="templates">Templates ({activeTemplates.length})</TabsTrigger>
          <TabsTrigger value="contracts">Generated Contracts ({generatedContracts.length})</TabsTrigger>
          <TabsTrigger value="pending">Pending Signatures ({pendingContracts.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="templates" className="space-y-4">
          {activeTemplates.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center text-muted-foreground">
                No active contract templates
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {activeTemplates.map((template) => (
                <Card key={template.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {getContractTypeIcon(template.type)}
                        <div>
                          <CardTitle className="text-lg">{template.name}</CardTitle>
                          <CardDescription>
                            Version: {template.version} • 
                            Type: {template.type.replace("_", " ").toUpperCase()} •
                            Updated: {template.approvedAt.toLocaleDateString()}
                          </CardDescription>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={getStatusColor(template.status)}>
                          {template.status}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>{template.variables.length} variables</span>
                      <span>{template.regulatoryCompliance.length} compliance requirements</span>
                    </div>
                    
                    {template.regulatoryCompliance.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {template.regulatoryCompliance.slice(0, 3).map((regulation, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {regulation}
                          </Badge>
                        ))}
                        {template.regulatoryCompliance.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{template.regulatoryCompliance.length - 3} more
                          </Badge>
                        )}
                      </div>
                    )}

                    <div className="flex gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm" onClick={() => setSelectedTemplate(template)}>
                            <Eye className="h-4 w-4 mr-1" />
                            View Details
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle>{template.name}</DialogTitle>
                            <DialogDescription>
                              Template details and content preview
                            </DialogDescription>
                          </DialogHeader>
                          
                          <Tabs defaultValue="content" className="w-full">
                            <TabsList>
                              <TabsTrigger value="content">Content</TabsTrigger>
                              <TabsTrigger value="variables">Variables</TabsTrigger>
                              <TabsTrigger value="compliance">Compliance</TabsTrigger>
                            </TabsList>
                            
                            <TabsContent value="content">
                              <div className="bg-muted/50 p-4 rounded font-mono text-sm max-h-96 overflow-y-auto">
                                {template.content}
                              </div>
                            </TabsContent>
                            
                            <TabsContent value="variables">
                              <div className="space-y-2">
                                {template.variables.map((variable, index) => (
                                  <div key={index} className="p-3 border rounded">
                                    <div className="flex items-center justify-between mb-1">
                                      <span className="font-medium">{variable.name}</span>
                                      <div className="flex gap-2">
                                        <Badge variant="outline">{variable.type}</Badge>
                                        {variable.required && <Badge variant="secondary">Required</Badge>}
                                      </div>
                                    </div>
                                    <p className="text-sm text-muted-foreground">{variable.description}</p>
                                    {variable.defaultValue && (
                                      <p className="text-xs text-muted-foreground mt-1">
                                        Default: {variable.defaultValue}
                                      </p>
                                    )}
                                  </div>
                                ))}
                              </div>
                            </TabsContent>
                            
                            <TabsContent value="compliance">
                              <div className="space-y-2">
                                {template.regulatoryCompliance.map((regulation, index) => (
                                  <div key={index} className="p-3 border rounded flex items-center gap-2">
                                    <Shield className="h-4 w-4 text-green-600" />
                                    <span>{regulation}</span>
                                  </div>
                                ))}
                              </div>
                            </TabsContent>
                          </Tabs>
                          
                          <DialogFooter>
                            <Button variant="outline" onClick={() => setSelectedTemplate(null)}>
                              Close
                            </Button>
                            <Button>
                              <Copy className="h-4 w-4 mr-1" />
                              Duplicate Template
                            </Button>
                            <Button>
                              <Edit className="h-4 w-4 mr-1" />
                              Edit Template
                            </Button>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>

                      <Button variant="default" size="sm">
                        <FileText className="h-4 w-4 mr-1" />
                        Generate Contract
                      </Button>
                      
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4 mr-1" />
                        Edit
                      </Button>
                      
                      <Button variant="outline" size="sm">
                        <Copy className="h-4 w-4 mr-1" />
                        Duplicate
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="contracts" className="space-y-4">
          {generatedContracts.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center text-muted-foreground">
                No contracts generated yet
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {generatedContracts.map((contract) => (
                <Card key={contract.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-lg">Contract #{contract.id}</CardTitle>
                        <CardDescription>
                          Project: {contract.projectId} • 
                          Generated: {contract.generatedAt.toLocaleDateString()} •
                          Parties: {contract.parties.length}
                        </CardDescription>
                      </div>
                      <Badge className={getStatusColor(contract.status)}>
                        {contract.status.replace("_", " ")}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>
                          <Users className="h-4 w-4 inline mr-1" />
                          {contract.signatures.length}/{contract.parties.length} signed
                        </span>
                        {contract.signedAt && (
                          <span>Signed: {contract.signedAt.toLocaleDateString()}</span>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-1" />
                          View Contract
                        </Button>
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4 mr-1" />
                          Download PDF
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="pending" className="space-y-4">
          <div className="text-center py-8 text-muted-foreground">
            Pending signature contracts management
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}