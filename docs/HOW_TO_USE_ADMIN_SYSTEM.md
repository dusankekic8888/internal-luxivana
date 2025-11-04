# 🚀 Luxivana Admin System - Usage Guide

## Quick Start

### **Accessing the Admin System**

1. Navigate to `/admin` in your application
2. Ensure you're logged in with `luxivana_admin` role
3. The dashboard will load with 10 main tabs

## 📊 **Tab-by-Tab Usage Guide**

### **1. Overview Tab**

**Purpose**: System-wide analytics and key metrics

**What you'll see**:

- Total users, active projects, pending approvals
- Revenue metrics and compliance scores
- Critical alerts requiring immediate attention

**Actions you can take**:

- Monitor platform health at a glance
- Identify urgent issues (overdue milestones, compliance alerts)
- Track growth metrics and user activity

---

### **2. Vetting Tab**

**Purpose**: Approve new projects and developers

**Workflow**:

1. **Review Submissions**: New project applications appear here
2. **Check Compliance**: ASIC compliance checks, financial verification
3. **Risk Assessment**: Review financial, legal, operational risks
4. **Make Decision**: Approve, reject, or request changes

**Key Actions**:

```typescript
// Approve a project
handleApproveProjectVetting("project-id", "Meets all compliance requirements");

// Reject a project
handleRejectProjectVetting(
  "project-id",
  "Insufficient financial documentation"
);
```

---

### **3. KYC/AML Tab**

**Purpose**: Verify user identities and compliance

**User Types**:

- **Basic**: Under $10,000 investment
- **Enhanced**: $10,000 - $500,000 investment
- **Institutional**: Over $500,000 investment

**Actions**:

1. **Review Documents**: Passport, driver's license, proof of address
2. **Risk Assessment**: Check against sanctions lists
3. **Approve/Reject**: Make compliance decisions
4. **Flag for AML**: Report suspicious activities

---

### **4. Milestones Tab** (Basic)

**Purpose**: Traditional milestone approval and fund release

**Workflow**:

1. Developer submits milestone completion
2. Review deliverables and documentation
3. Approve milestone and release funds
4. Track payment history

---

### **5. Timeline Tab** (Enhanced) ⭐ **NEW**

**Purpose**: Handle project extensions and timeline management

**Key Features**:

#### **Extension Requests**

When developers need more time/money:

1. **Developer Submits Request**:

   - Reason for extension
   - Additional time needed (days)
   - Additional funding required
   - New interest rate (if applicable)

2. **Automatic Impact Analysis**:

   - Shows affected investors
   - Calculates total investment impact
   - Displays new completion date

3. **Admin Review**:

   ```typescript
   // Approve extension
   handleApproveExtension(
     "extension-id",
     true,
     "Approved due to weather delays"
   );

   // Reject extension
   handleApproveExtension("extension-id", false, "Insufficient justification");
   ```

#### **Overdue Milestones**

- Red alerts for overdue items
- Escalation options
- Forced extension capabilities
- Investor notification triggers

---

### **6. Trading Tab** ⭐ **NEW**

**Purpose**: Manage secondary market trading and order freezes

#### **Order Freeze Management**

**When to use**:

- Project has compliance issues
- Major milestone delays
- Market volatility concerns
- Legal requirements

**How to freeze orders**:

1. **Click "Create Freeze"**
2. **Select Project**: Choose from active projects
3. **Choose Freeze Type**:

   - `All Orders`: Complete trading halt
   - `Sell Orders`: Block token sales only
   - `Buy Orders`: Block new purchases
   - `New Investments`: Prevent new investors

4. **Set Duration**: 1 hour to 2 weeks
5. **Provide Reason**: Investor-visible explanation
6. **Execute**: Immediate freeze activation

**Managing Active Freezes**:

```typescript
// Extend a freeze
handleExtendFreeze("freeze-id", 24, "Investigation ongoing");

// Cancel a freeze early
handleCancelFreeze("freeze-id", "Issue resolved");
```

**Impact Monitoring**:

- See affected order count in real-time
- Track total frozen value
- Monitor investor impact

---

### **7. Contracts Tab**

**Purpose**: Manage legal document templates and generation

**Features**:

- Create contract templates with variables
- Generate project-specific contracts
- Track contract status and approvals
- Version control for legal documents

---

### **8. Compliance Tab**

**Purpose**: Regulatory reporting and monitoring

**Reports Available**:

- ASIC compliance status
- AUSTRAC transaction reports
- Investor protection metrics
- Audit trail exports

---

### **9. Users Tab**

**Purpose**: User account management and administration

**Actions**:

- View user details and KYC status
- Suspend/activate accounts
- Send notifications
- Export user data for compliance

---

### **10. Settings Tab**

**Purpose**: System configuration and parameters

**Configurable Items**:

- Platform fees and rates
- Compliance thresholds
- Email templates
- System notifications

---

## 🎯 **Common Use Cases**

### **Scenario 1: Project Goes Over Timeline**

**Problem**: Developer needs 30 more days and $50,000 additional funding

**Solution**:

1. Go to **Timeline Tab**
2. Find the overdue milestone
3. Click **"Request Extension"**
4. Fill in the extension form:
   ```
   Reason: "Weather delays caused foundation issues"
   Additional Time: 30 days
   Additional Funding: $50,000
   New Interest Rate: 8.5%
   ```
5. Review impact analysis (shows affected investors)
6. Approve or reject the extension
7. System automatically notifies all affected investors

### **Scenario 2: Need to Freeze Trading**

**Problem**: Compliance issue discovered, need to halt trading for investigation

**Solution**:

1. Go to **Trading Tab**
2. Click **"Create Freeze"**
3. Configure freeze:
   ```
   Project: Select affected project
   Type: All Orders
   Reason: "Compliance investigation in progress"
   Duration: 7 days
   ```
4. All trading stops immediately
5. Investors receive notification
6. Monitor freeze status in real-time

### **Scenario 3: Investor Wants to Cash Out**

**Problem**: Investor needs to withdraw $100,000

**Note**: This happens on the user side, but admin can monitor:

1. User goes to their wallet
2. Selects "Cash Out"
3. Chooses amount and method (bank transfer)
4. System calculates fees automatically
5. Admin can see transaction in user management

### **Scenario 4: Developer Requests Milestone Extension**

**Problem**: Construction delayed due to permit issues

**Solution**:

1. **Timeline Tab** → Find milestone
2. Click **"Request Extension"** for the milestone
3. System calculates investor impact automatically
4. Review and approve/reject
5. If approved, timeline updates and investors are notified

---

## 🔧 **Development Integration**

### **Adding Real API Calls**

Replace the mock data with real API calls:

```typescript
// In admin-dashboard.tsx, replace mock data with:
useEffect(() => {
  const fetchAdminData = async () => {
    try {
      const [users, analytics, projects] = await Promise.all([
        fetch("/api/admin/users").then((r) => r.json()),
        fetch("/api/admin/analytics").then((r) => r.json()),
        fetch("/api/admin/projects").then((r) => r.json()),
      ]);

      setUsers(users);
      setAnalytics(analytics);
      setProjects(projects);
    } catch (error) {
      console.error("Failed to fetch admin data:", error);
    }
  };

  fetchAdminData();
}, []);
```

### **Real-time Updates**

Add WebSocket connections for live updates:

```typescript
// Add to admin-dashboard.tsx
useEffect(() => {
  const ws = new WebSocket("ws://localhost:3000/admin-updates");

  ws.onmessage = (event) => {
    const update = JSON.parse(event.data);

    switch (update.type) {
      case "milestone_submitted":
        // Refresh milestones
        break;
      case "kyc_uploaded":
        // Refresh KYC records
        break;
      case "order_placed":
        // Update trading data
        break;
    }
  };

  return () => ws.close();
}, []);
```

### **Role-Based Access Control**

Implement granular permissions:

```typescript
// Add to auth-context.tsx
const hasPermission = (action: string) => {
  const permissions = {
    luxivana_admin: ["*"], // All permissions
    compliance_officer: ["kyc.*", "compliance.*"],
    project_manager: ["milestones.*", "projects.*"],
  };

  return permissions[user.role]?.some(
    (p) => p === "*" || action.startsWith(p.replace("*", ""))
  );
};
```

---

## 📱 **Mobile Considerations**

The admin system is responsive, but for mobile use:

1. **Prioritize Critical Actions**: Focus on approvals and urgent issues
2. **Simplified Views**: Use tabs effectively on smaller screens
3. **Push Notifications**: Alert admins of urgent items
4. **Offline Capability**: Cache critical data for offline review

---

## 🚨 **Best Practices**

### **Security**

- Always verify user role before admin actions
- Log all administrative actions for audit
- Use HTTPS for all admin communications
- Implement session timeouts for admin users

### **Performance**

- Paginate large data sets (users, transactions)
- Use React.memo for expensive components
- Implement virtual scrolling for long lists
- Cache frequently accessed data

### **User Experience**

- Provide clear feedback for all actions
- Show loading states during operations
- Include helpful tooltips and documentation
- Implement keyboard shortcuts for power users

---

## 🆘 **Troubleshooting**

### **Common Issues**

1. **"Access Denied" Error**

   - Check user role is `luxivana_admin`
   - Verify authentication token is valid

2. **Data Not Loading**

   - Check API endpoints are available
   - Verify network connectivity
   - Look for CORS issues in browser console

3. **Actions Not Working**
   - Check browser console for JavaScript errors
   - Verify all required props are passed to components
   - Test with mock data first

### **Getting Help**

1. **Console Logs**: Check browser developer tools
2. **Network Tab**: Verify API calls are successful
3. **React DevTools**: Inspect component state and props
4. **Documentation**: Refer to `/docs/ADMIN_SYSTEM_COMPLETE.md`

---

## 🎉 **You're Ready!**

The admin system provides powerful tools for managing your property investment platform. Start with the Overview tab to get familiar with the interface, then explore each section based on your immediate needs.

**Most Common Starting Points**:

- **New Projects**: Vetting Tab
- **User Issues**: KYC/AML Tab
- **Timeline Problems**: Timeline Tab
- **Trading Issues**: Trading Tab

The system is designed to handle the complexity of Australian financial regulations while providing an intuitive interface for daily operations.
