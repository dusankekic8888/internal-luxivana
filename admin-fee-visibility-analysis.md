# 📍 Where Can Users See the Administrative Fee?

## 🎯 **Current State Analysis**

Based on my investigation, here are the **specific pages** where users can view the **Administrative Fee**:

---

## 📊 **1. Project Completion Dashboard** ✅

**URL**: `http://localhost:3000/project-completion/hardy-st-duplex`

**Location**: Financial Breakdown section
**File**: `/components/project-completion/project-completion-summary.tsx`

```typescript
<div className="flex justify-between items-center text-sm">
  <span>Administrative Fee</span>
  <span>-{formatCurrency(data.project.adminFee)}</span>  // Shows $87,500
</div>
```

**What Users See**:
- ✅ **Administrative Fee**: -$87,500
- ✅ Part of complete financial breakdown
- ✅ Shows deduction from final sale price

---

## 📋 **2. Investment Detail Pages** ✅

**URL**: Various investment detail pages
**File**: `/components/investments/investment-detail.tsx`

```typescript
{investment.profitSharingStructure && (
  <div>
    <span>Luxivana Fee</span>
    <span>{investment.profitSharingStructure.luxivanaFee}%</span>  // Shows 5%
  </div>
)}
```

**What Users See**:
- ✅ **Luxivana Fee**: 5%
- ✅ Part of profit sharing breakdown
- ✅ Shows percentage before project completion

---

## 🚫 **3. Project Creation Wizard** ❌

**URL**: Project creation flow (Step 5: Investment)
**File**: `/components/projects/project-creation-with-milestones.tsx`

**Current State**: 
- ❌ **NO profit sharing structure displayed**
- ❌ **NO administrative fee mentioned**
- ✅ Only shows: Total Investment, Target IRR, Return Type, Terms

**Missing Content**:
- Profit sharing percentages (Developer/Investor/Luxivana)
- Administrative fee disclosure
- Fee structure explanation

---

## 📚 **4. Investment Terms Documentation** ✅

**Location**: Investment sample data
**File**: `/lib/phase3-sample-data.ts`

```typescript
profitSharingStructure: {
  developerShare: 15,    // Developer gets 15%
  investorShare: 80,     // Investors get 80%  
  luxivanaFee: 5         // Administrative Fee = 5%
}
```

**What Developers See**:
- ✅ **Fee structure** in code/data
- ✅ **Percentages** clearly defined
- ❌ **NOT visible to end users**

---

## 🎯 **Where Users CANNOT Currently See Admin Fee**

### **❌ Missing from Project Creation**
The **Step 5: Investment Structure** in project creation shows:
- Total Investment ✅
- Target IRR ✅  
- Return Terms ✅
- Investment Type ✅
- **Missing**: Profit sharing structure with admin fee ❌

### **❌ Missing from Investment Browser**
- No clear fee structure display
- No upfront administrative fee disclosure
- No profit sharing breakdown

---

## ✅ **RECOMMENDATION: Add Fee Disclosure**

### **1. Enhance Project Creation (Step 5)**

Add profit sharing section to `/components/projects/project-creation-with-milestones.tsx`:

```tsx
{/* Profit Sharing Structure */}
<div className="border rounded-lg p-4 bg-yellow-50">
  <h4 className="font-medium mb-3">Fee Structure</h4>
  <div className="grid grid-cols-3 gap-4 text-sm">
    <div className="text-center">
      <div className="text-lg font-bold text-green-600">80%</div>
      <div className="text-gray-600">Investors</div>
    </div>
    <div className="text-center">
      <div className="text-lg font-bold text-blue-600">15%</div>
      <div className="text-gray-600">Developer</div>
    </div>
    <div className="text-center">
      <div className="text-lg font-bold text-orange-600">5%</div>
      <div className="text-gray-600">Admin Fee</div>
    </div>
  </div>
  <p className="text-xs text-gray-500 mt-2">
    Administrative fee covers platform costs, legal processing, and completion management
  </p>
</div>
```

### **2. Add Fee Calculator**

Show estimated fees based on investment amount:

```tsx
{/* Fee Calculator */}
<div className="bg-gray-50 p-4 rounded-lg">
  <h5 className="font-medium mb-2">Estimated Fees (on {formatCurrency(formData.totalInvestment)})</h5>
  <div className="space-y-1 text-sm">
    <div className="flex justify-between">
      <span>Administrative Fee (5%)</span>
      <span className="font-medium">{formatCurrency(formData.totalInvestment * 0.05)}</span>
    </div>
    <div className="flex justify-between">
      <span>Developer Fee (15%)</span>
      <span className="font-medium">{formatCurrency(formData.totalInvestment * 0.15)}</span>
    </div>
    <div className="flex justify-between font-medium border-t pt-1">
      <span>Net to Investors (80%)</span>
      <span className="text-green-600">{formatCurrency(formData.totalInvestment * 0.80)}</span>
    </div>
  </div>
</div>
```

---

## 📋 **Summary: Current Visibility**

| Location | Admin Fee Visible | Format | User Type |
|----------|------------------|---------|-----------|
| **Project Completion** | ✅ Yes | Dollar amount ($87,500) | All users |
| **Investment Details** | ✅ Yes | Percentage (5%) | Investors |
| **Project Creation** | ❌ No | Missing | Developers |
| **Investment Browser** | ❌ No | Missing | Investors |
| **Sample Data** | ✅ Yes | Code structure | Developers |

## 🎯 **Action Items**

1. **Add fee disclosure** to Project Creation Step 5
2. **Add profit sharing** visualization in investment wizard  
3. **Include fee calculator** based on investment amounts
4. **Add fee explanation** tooltip or modal
5. **Show fee structure** in investment browsing

This would ensure **transparent fee disclosure** throughout the user journey! 💡