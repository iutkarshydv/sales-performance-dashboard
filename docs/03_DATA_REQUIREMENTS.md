# Data Requirements & Data Dictionary

**Project:** Sales Performance Dashboard  
**Version:** 1.0  
**Date:** January 25, 2026  

---

## Table of Contents
1. [Data Architecture Overview](#1-data-architecture-overview)
2. [Data Sources](#2-data-sources)
3. [Data Model Design](#3-data-model-design)
4. [Data Dictionary](#4-data-dictionary)
5. [Data Quality Requirements](#5-data-quality-requirements)
6. [Data Transformation Rules](#6-data-transformation-rules)
7. [Data Refresh Strategy](#7-data-refresh-strategy)

---

## 1. Data Architecture Overview

### Architecture Pattern
The dashboard will use a **Star Schema** design pattern optimized for Power BI:
- **Fact Tables**: Store transactional/measurable data
- **Dimension Tables**: Store descriptive attributes
- **Date Dimension**: Separate date table for time intelligence

### Data Flow
```
Source Systems → Data Extraction → Data Transformation → Power BI Model → Dashboard
     ↓                 ↓                    ↓                   ↓              ↓
  SQL Server      Power Query ETL      Cleaning/Shaping    Data Model    Visualizations
  Excel Files                          Calculations         DAX Measures
  CRM API                              Validation
```

---

## 2. Data Sources

### DS-001: Sales Transaction Database
- **System**: SQL Server (Primary)
- **Connection Type**: DirectQuery or Import (to be determined based on size)
- **Refresh Frequency**: Daily at 6:00 AM
- **Owner**: IT Department
- **Access Required**: Read-only access to sales schema

**Tables Needed**:
- `Sales.Orders`
- `Sales.OrderDetails`
- `Sales.Customers`
- `Sales.Products`
- `Sales.SalesReps`

### DS-002: Product Master Data
- **System**: Excel file / Product Database
- **Connection Type**: Import
- **Refresh Frequency**: Weekly or on-demand
- **Owner**: Product Management
- **Location**: SharePoint or shared drive

**File Structure**: Product catalog with categories, costs, and attributes

### DS-003: Sales Targets
- **System**: Excel spreadsheet
- **Connection Type**: Import
- **Refresh Frequency**: Monthly
- **Owner**: Sales Operations
- **Location**: SharePoint

**File Structure**: Targets by period, sales rep, region, and product

### DS-004: Geographic Reference Data
- **System**: Static Excel file or database
- **Connection Type**: Import
- **Refresh Frequency**: Quarterly or as needed
- **Owner**: Sales Operations

**File Structure**: Region, country, state, city mappings with coordinates

### DS-005: Calendar/Date Dimension
- **System**: Generated in Power BI
- **Connection Type**: Calculated table
- **Refresh Frequency**: Automatic
- **Owner**: BI Developer

**Structure**: Date table with fiscal calendar, holidays, working days

---

## 3. Data Model Design

### Fact Tables

#### FactSales (Main Fact Table)
**Grain**: One row per order line item

| Column Name | Data Type | Description | Source |
|------------|-----------|-------------|--------|
| OrderID | Integer | Unique order identifier (PK) | Orders table |
| OrderLineID | Integer | Unique line item identifier (PK) | OrderDetails table |
| OrderDate | Date | Date of order | Orders table |
| CustomerKey | Integer | Foreign key to Customer dimension | Orders table |
| ProductKey | Integer | Foreign key to Product dimension | OrderDetails table |
| SalesRepKey | Integer | Foreign key to SalesRep dimension | Orders table |
| QuantitySold | Integer | Number of units sold | OrderDetails table |
| UnitPrice | Decimal(10,2) | Price per unit | OrderDetails table |
| DiscountPercent | Decimal(5,2) | Discount applied (%) | OrderDetails table |
| SalesAmount | Decimal(12,2) | Total sales amount (calculated) | Calculated |
| CostAmount | Decimal(12,2) | Total cost | OrderDetails table |
| ProfitAmount | Decimal(12,2) | Profit (calculated) | Calculated |

### Dimension Tables

#### DimDate
**Grain**: One row per date

| Column Name | Data Type | Description | Notes |
|------------|-----------|-------------|-------|
| DateKey | Integer | Date key (YYYYMMDD format) | Primary Key |
| Date | Date | Actual date | |
| Year | Integer | Calendar year | 2024, 2025, 2026 |
| Quarter | Integer | Calendar quarter (1-4) | |
| QuarterName | String | Quarter label | Q1 2026 |
| Month | Integer | Month number (1-12) | |
| MonthName | String | Month name | January |
| MonthShort | String | Month abbreviation | Jan |
| WeekOfYear | Integer | ISO week number | 1-53 |
| DayOfWeek | Integer | Day of week (1=Monday) | |
| DayName | String | Day name | Monday |
| IsWeekend | Boolean | Weekend indicator | TRUE/FALSE |
| IsHoliday | Boolean | Holiday indicator | TRUE/FALSE |
| FiscalYear | Integer | Fiscal year | If different from calendar |
| FiscalQuarter | Integer | Fiscal quarter | |

#### DimCustomer
**Grain**: One row per customer

| Column Name | Data Type | Description | Source |
|------------|-----------|-------------|--------|
| CustomerKey | Integer | Unique customer ID | PK |
| CustomerID | String | Business customer ID | Customers table |
| CustomerName | String | Customer full name | Customers table |
| CustomerSegment | String | B2B, B2C, Enterprise | Customers table |
| Industry | String | Customer industry | Customers table |
| CompanySize | String | Small, Medium, Large | Customers table |
| CustomerSince | Date | First purchase date | Calculated |
| City | String | Customer city | Customers table |
| State | String | Customer state/province | Customers table |
| Country | String | Customer country | Customers table |
| Region | String | Sales region | Geography mapping |
| PostalCode | String | ZIP/Postal code | Customers table |
| IsActive | Boolean | Active customer flag | Calculated |

#### DimProduct
**Grain**: One row per product

| Column Name | Data Type | Description | Source |
|------------|-----------|-------------|--------|
| ProductKey | Integer | Unique product ID | PK |
| ProductID | String | Business product ID | Products table |
| ProductName | String | Product name | Products table |
| ProductCategory | String | Main category | Products table |
| ProductSubcategory | String | Sub-category | Products table |
| ProductLine | String | Product line/family | Products table |
| Brand | String | Brand name | Products table |
| UnitCost | Decimal(10,2) | Standard cost per unit | Products table |
| ListPrice | Decimal(10,2) | Standard list price | Products table |
| IsActive | Boolean | Active product flag | Products table |
| LaunchDate | Date | Product launch date | Products table |

#### DimSalesRep
**Grain**: One row per sales representative

| Column Name | Data Type | Description | Source |
|------------|-----------|-------------|--------|
| SalesRepKey | Integer | Unique sales rep ID | PK |
| EmployeeID | String | Employee identifier | SalesReps table |
| SalesRepName | String | Full name | SalesReps table |
| SalesRepEmail | String | Email address | SalesReps table |
| Title | String | Job title | SalesReps table |
| Team | String | Team assignment | SalesReps table |
| Manager | String | Direct manager | SalesReps table |
| Region | String | Assigned region | SalesReps table |
| HireDate | Date | Date hired | SalesReps table |
| IsActive | Boolean | Active employee flag | SalesReps table |

#### DimGeography
**Grain**: One row per geographic location

| Column Name | Data Type | Description | Source |
|------------|-----------|-------------|--------|
| GeographyKey | Integer | Unique geography ID | PK |
| City | String | City name | |
| State | String | State/Province | |
| StateCode | String | State abbreviation | |
| Country | String | Country name | |
| CountryCode | String | ISO country code | |
| Region | String | Sales region | |
| Territory | String | Sales territory | |
| Latitude | Decimal(9,6) | Latitude coordinate | For mapping |
| Longitude | Decimal(9,6) | Longitude coordinate | For mapping |

#### DimTarget
**Grain**: One row per target assignment (rep/product/period)

| Column Name | Data Type | Description | Source |
|------------|-----------|-------------|--------|
| TargetKey | Integer | Unique target ID | PK |
| SalesRepKey | Integer | FK to Sales Rep | Targets file |
| ProductKey | Integer | FK to Product (optional) | Targets file |
| Region | String | Region (if applicable) | Targets file |
| Year | Integer | Target year | Targets file |
| Month | Integer | Target month | Targets file |
| Quarter | Integer | Target quarter | Targets file |
| TargetType | String | Revenue, Units, Deals | Targets file |
| TargetAmount | Decimal(12,2) | Target value | Targets file |

---

## 4. Data Dictionary

### Calculated Fields & DAX Measures

#### Revenue Measures

**Total Sales**
```DAX
Total Sales = SUM(FactSales[SalesAmount])
```
Description: Sum of all sales amounts

**Total Sales LY (Last Year)**
```DAX
Total Sales LY = 
CALCULATE(
    [Total Sales],
    SAMEPERIODLASTYEAR(DimDate[Date])
)
```
Description: Sales for the same period last year

**Sales Growth %**
```DAX
Sales Growth % = 
DIVIDE(
    [Total Sales] - [Total Sales LY],
    [Total Sales LY],
    0
)
```
Description: Year-over-year growth percentage

**YTD Sales**
```DAX
YTD Sales = 
TOTALYTD(
    [Total Sales],
    DimDate[Date]
)
```
Description: Year-to-date sales total

#### Volume Measures

**Total Units Sold**
```DAX
Total Units Sold = SUM(FactSales[QuantitySold])
```

**Total Orders**
```DAX
Total Orders = DISTINCTCOUNT(FactSales[OrderID])
```

**Average Order Value**
```DAX
Average Order Value = 
DIVIDE(
    [Total Sales],
    [Total Orders],
    0
)
```

#### Profitability Measures

**Total Cost**
```DAX
Total Cost = SUM(FactSales[CostAmount])
```

**Total Profit**
```DAX
Total Profit = SUM(FactSales[ProfitAmount])
```
Alternatively: `[Total Sales] - [Total Cost]`

**Profit Margin %**
```DAX
Profit Margin % = 
DIVIDE(
    [Total Profit],
    [Total Sales],
    0
)
```

**Average Discount %**
```DAX
Average Discount % = 
AVERAGE(FactSales[DiscountPercent])
```

#### Target & Performance Measures

**Total Target**
```DAX
Total Target = SUM(DimTarget[TargetAmount])
```

**Achievement %**
```DAX
Achievement % = 
DIVIDE(
    [Total Sales],
    [Total Target],
    0
)
```

**Remaining to Target**
```DAX
Remaining to Target = [Total Target] - [Total Sales]
```

**Achievement Status**
```DAX
Achievement Status = 
SWITCH(
    TRUE(),
    [Achievement %] >= 1.0, "On Track",
    [Achievement %] >= 0.85, "At Risk",
    "Behind"
)
```

#### Customer Measures

**Total Customers**
```DAX
Total Customers = DISTINCTCOUNT(FactSales[CustomerKey])
```

**New Customers**
```DAX
New Customers = 
CALCULATE(
    DISTINCTCOUNT(FactSales[CustomerKey]),
    FILTER(
        DimCustomer,
        DimCustomer[CustomerSince] >= [Period Start Date]
    )
)
```

**Average Customer Value**
```DAX
Average Customer Value = 
DIVIDE(
    [Total Sales],
    [Total Customers],
    0
)
```

#### Time Intelligence Measures

**MTD Sales (Month to Date)**
```DAX
MTD Sales = 
TOTALMTD(
    [Total Sales],
    DimDate[Date]
)
```

**QTD Sales (Quarter to Date)**
```DAX
QTD Sales = 
TOTALQTD(
    [Total Sales],
    DimDate[Date]
)
```

**Previous Month Sales**
```DAX
Previous Month Sales = 
CALCULATE(
    [Total Sales],
    PREVIOUSMONTH(DimDate[Date])
)
```

**MoM Growth % (Month over Month)**
```DAX
MoM Growth % = 
DIVIDE(
    [Total Sales] - [Previous Month Sales],
    [Previous Month Sales],
    0
)
```

---

## 5. Data Quality Requirements

### DQ-001: Completeness
- **Requirement**: No more than 1% of records should have missing critical fields
- **Critical Fields**: OrderDate, CustomerKey, ProductKey, SalesAmount, Quantity
- **Validation**: Data profiling report generated during ETL
- **Action**: Flag and investigate missing data; exclude from calculations if necessary

### DQ-002: Accuracy
- **Requirement**: Sales amounts must reconcile with source system within 0.5%
- **Validation Method**: 
  - Daily reconciliation report
  - Compare Total Sales in dashboard vs. source system
- **Action**: Investigate and resolve discrepancies immediately

### DQ-003: Consistency
- **Requirement**: Data formats and values consistent across all tables
- **Examples**:
  - Date formats standardized
  - Currency values in same currency
  - Product/Customer IDs match across tables
- **Validation**: Referential integrity checks

### DQ-004: Timeliness
- **Requirement**: Data must be no more than 24 hours old
- **Measure**: Last refresh timestamp displayed on dashboard
- **Action**: Alert if refresh fails or data is stale

### DQ-005: Uniqueness
- **Requirement**: No duplicate records in dimension tables
- **Validation**: Check for duplicate keys in Customer, Product, SalesRep tables
- **Action**: Deduplicate using business rules

### DQ-006: Validity
- **Requirement**: Data values within expected ranges
- **Checks**:
  - Sales Amount >= 0
  - Quantity > 0
  - Discount % between 0 and 100
  - Dates not in future (except for targets)
- **Action**: Flag invalid records for review

---

## 6. Data Transformation Rules

### TR-001: Data Cleansing
1. **Null Handling**:
   - Replace NULL in CustomerSegment with "Unknown"
   - Replace NULL in Discount% with 0
   - Remove records with NULL OrderDate or SalesAmount

2. **Data Type Conversions**:
   - Ensure all dates are Date type
   - Ensure all amounts are Decimal
   - Trim whitespace from text fields

3. **Standardization**:
   - Convert all text to proper case (Customer Names)
   - Standardize country names (US vs USA → United States)
   - Standardize state abbreviations

### TR-002: Calculated Columns

**In FactSales**:
```
SalesAmount = QuantitySold * UnitPrice * (1 - DiscountPercent/100)
ProfitAmount = SalesAmount - CostAmount
```

**In DimDate**:
```
IsWeekend = IF(DayOfWeek IN {6, 7}, TRUE, FALSE)
QuarterName = "Q" & Quarter & " " & Year
```

**In DimCustomer**:
```
IsActive = IF(DaysSinceLastPurchase <= 365, TRUE, FALSE)
```

### TR-003: Data Enrichment
1. **Geography Assignment**:
   - Join Customer City/State to DimGeography to get Region and coordinates
   
2. **Product Hierarchy**:
   - Ensure all products have Category → Subcategory → Product hierarchy

3. **Sales Territory Assignment**:
   - Assign customers to sales territories based on geography

### TR-004: Historical Data Handling
- **Slowly Changing Dimensions (SCD)**: Use Type 1 (overwrite) for most dimensions
- **Product Price Changes**: Store historical prices in separate table if needed
- **Sales Rep Changes**: Use current assignment; historical tracking in Phase 2

---

## 7. Data Refresh Strategy

### Refresh Schedule

| Data Source | Frequency | Time | Method | Priority |
|-------------|-----------|------|--------|----------|
| Sales Transactions | Daily | 6:00 AM | Incremental | Critical |
| Customer Data | Daily | 6:30 AM | Full refresh | High |
| Product Data | Weekly | Sunday 2:00 AM | Full refresh | Medium |
| Sales Targets | Monthly | 1st of month | Full refresh | High |
| Geographic Data | On-demand | As needed | Manual | Low |

### Incremental Refresh Configuration

**For FactSales (if data volume is large)**:
- Archive data older than 2 years
- Keep last 2 years in model for analysis
- Incremental refresh: Load only last 7 days daily
- Full refresh: Once per month for data integrity

**Benefits**:
- Faster daily refreshes
- Reduced memory footprint
- Maintain historical data in archive

### Refresh Monitoring

**Success Criteria**:
- Refresh completes within 30 minutes
- Success rate > 99%
- Data accuracy validated after refresh

**Failure Handling**:
- Email notification to BI team
- Dashboard shows "Data refresh pending" message
- Automated retry after 1 hour
- Escalation if fails 3 times

**Refresh Log**:
- Timestamp of last successful refresh displayed on dashboard
- Detailed logs stored in monitoring system
- Weekly refresh success report

---

## 8. Data Governance

### Data Ownership
- **Data Steward**: [Name/Role]
- **Technical Owner**: BI Developer
- **Business Owner**: Sales Director

### Data Security & Privacy
- **Row-Level Security (RLS)**: 
  - Sales Reps see only their own data
  - Regional Managers see their region's data
  - Directors see all data
  
- **PII Protection**:
  - Customer email addresses masked for most users
  - Full customer details only for authorized users

- **Audit Trail**:
  - Log all data access (via Power BI audit logs)
  - Monitor data exports

### Documentation Maintenance
- Update data dictionary when schema changes
- Version control for all documentation
- Review and update quarterly

---

## 9. Sample Data Requirements

### For Development & Testing

**Minimum Dataset**:
- 2+ years of sales history
- 1000+ customers
- 200+ products
- 20+ sales representatives
- Coverage across all regions

**Test Scenarios Data**:
- Edge cases (very high/low values)
- Missing data scenarios
- New customers with no history
- Inactive products
- Sales reps who left/joined mid-period

---

## 10. Data Source Connection Strings

### SQL Server (Example)
```
Server: sql-server.company.com
Database: SalesDB
Authentication: Windows Authentication / SQL Login
```

### Excel Files (SharePoint)
```
https://company.sharepoint.com/sites/SalesOps/Shared Documents/Data/
```

### File Naming Conventions
- Product Master: `ProductMaster_YYYYMM.xlsx`
- Sales Targets: `SalesTargets_YYYYMM.xlsx`
- Geographic Data: `GeographicReference_v1.xlsx`

---

**Document Version Control**

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | Jan 25, 2026 | BI Team | Initial data requirements |

