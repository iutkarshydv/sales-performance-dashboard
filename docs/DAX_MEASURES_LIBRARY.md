# Sample DAX Measures Library

This file contains all DAX measures organized by category for easy copy-paste into your Power BI model.

---

## 📊 Basic Sales Measures

### Total Sales
```DAX
Total Sales = SUM(FactSales[SalesAmount])
```

### Total Units Sold
```DAX
Total Units Sold = SUM(FactSales[QuantitySold])
```

### Total Orders
```DAX
Total Orders = DISTINCTCOUNT(FactSales[OrderID])
```

### Average Order Value
```DAX
Average Order Value = 
DIVIDE(
    [Total Sales],
    [Total Orders],
    0
)
```

### Average Unit Price
```DAX
Average Unit Price = 
DIVIDE(
    [Total Sales],
    [Total Units Sold],
    0
)
```

---

## 💰 Profitability Measures

### Total Cost
```DAX
Total Cost = SUM(FactSales[CostAmount])
```

### Total Profit
```DAX
Total Profit = [Total Sales] - [Total Cost]
```

### Profit Margin %
```DAX
Profit Margin % = 
DIVIDE(
    [Total Profit],
    [Total Sales],
    0
)
```

### Average Discount %
```DAX
Average Discount % = AVERAGE(FactSales[DiscountPercent])
```

### Total Discount Amount
```DAX
Total Discount Amount = 
SUMX(
    FactSales,
    FactSales[QuantitySold] * FactSales[UnitPrice] * FactSales[DiscountPercent] / 100
)
```

---

## 📅 Time Intelligence Measures

### Year-to-Date (YTD)
```DAX
YTD Sales = 
TOTALYTD(
    [Total Sales],
    DimDate[Date]
)
```

### Quarter-to-Date (QTD)
```DAX
QTD Sales = 
TOTALQTD(
    [Total Sales],
    DimDate[Date]
)
```

### Month-to-Date (MTD)
```DAX
MTD Sales = 
TOTALMTD(
    [Total Sales],
    DimDate[Date]
)
```

### Previous Year Sales
```DAX
Total Sales LY = 
CALCULATE(
    [Total Sales],
    SAMEPERIODLASTYEAR(DimDate[Date])
)
```

### Previous Month Sales
```DAX
Total Sales PM = 
CALCULATE(
    [Total Sales],
    PREVIOUSMONTH(DimDate[Date])
)
```

### Previous Quarter Sales
```DAX
Total Sales PQ = 
CALCULATE(
    [Total Sales],
    PREVIOUSQUARTER(DimDate[Date])
)
```

---

## 📈 Growth & Variance Measures

### Year-over-Year Growth %
```DAX
YoY Growth % = 
VAR CurrentYear = [Total Sales]
VAR LastYear = [Total Sales LY]
RETURN
DIVIDE(
    CurrentYear - LastYear,
    LastYear,
    0
)
```

### Month-over-Month Growth %
```DAX
MoM Growth % = 
VAR CurrentMonth = [Total Sales]
VAR PreviousMonth = [Total Sales PM]
RETURN
DIVIDE(
    CurrentMonth - PreviousMonth,
    PreviousMonth,
    0
)
```

### Quarter-over-Quarter Growth %
```DAX
QoQ Growth % = 
VAR CurrentQuarter = [Total Sales]
VAR PreviousQuarter = [Total Sales PQ]
RETURN
DIVIDE(
    CurrentQuarter - PreviousQuarter,
    PreviousQuarter,
    0
)
```

### Variance to Last Year
```DAX
Variance to LY = [Total Sales] - [Total Sales LY]
```

---

## 🎯 Target & Performance Measures

### Total Target
```DAX
Total Target = SUM(DimTarget[TargetAmount])
```

### Target Achievement %
```DAX
Achievement % = 
DIVIDE(
    [Total Sales],
    [Total Target],
    0
)
```

### Remaining to Target
```DAX
Remaining to Target = [Total Target] - [Total Sales]
```

### Achievement Status
```DAX
Achievement Status = 
VAR Achievement = [Achievement %]
RETURN
SWITCH(
    TRUE(),
    Achievement >= 1.0, "✓ On Track",
    Achievement >= 0.85, "⚠ At Risk",
    "✗ Behind"
)
```

### Achievement Status Color
```DAX
Achievement Color = 
VAR Achievement = [Achievement %]
RETURN
SWITCH(
    TRUE(),
    Achievement >= 1.0, "Green",
    Achievement >= 0.85, "Amber",
    "Red"
)
```

### Run Rate (Projected)
```DAX
Run Rate = 
VAR DaysInPeriod = COUNTROWS(FILTER(ALL(DimDate), DimDate[Year] = YEAR(TODAY())))
VAR DaysElapsed = COUNTROWS(FILTER(ALL(DimDate), DimDate[Date] <= TODAY() && DimDate[Year] = YEAR(TODAY())))
VAR CurrentSales = [Total Sales]
RETURN
DIVIDE(CurrentSales, DaysElapsed, 0) * DaysInPeriod
```

---

## 👥 Customer Measures

### Total Customers
```DAX
Total Customers = DISTINCTCOUNT(FactSales[CustomerKey])
```

### New Customers
```DAX
New Customers = 
CALCULATE(
    [Total Customers],
    FILTER(
        DimCustomer,
        DimCustomer[CustomerSince] >= MIN(DimDate[Date]) &&
        DimCustomer[CustomerSince] <= MAX(DimDate[Date])
    )
)
```

### Average Customer Value
```DAX
Average Customer Value = 
DIVIDE(
    [Total Sales],
    [Total Customers],
    0
)
```

### Customer Retention Rate
```DAX
Customer Retention Rate = 
VAR CustomersLastPeriod = 
    CALCULATE(
        [Total Customers],
        DATEADD(DimDate[Date], -1, MONTH)
    )
VAR ReturningCustomers = 
    CALCULATE(
        DISTINCTCOUNT(FactSales[CustomerKey]),
        FILTER(
            VALUES(FactSales[CustomerKey]),
            CALCULATE(
                COUNTROWS(FactSales),
                DATEADD(DimDate[Date], -1, MONTH)
            ) > 0
        )
    )
RETURN
DIVIDE(ReturningCustomers, CustomersLastPeriod, 0)
```

---

## 📦 Product Measures

### Total Products Sold
```DAX
Total Products Sold = DISTINCTCOUNT(FactSales[ProductKey])
```

### Average Products per Order
```DAX
Average Products per Order = 
DIVIDE(
    COUNTROWS(FactSales),
    [Total Orders],
    0
)
```

### Product Revenue Contribution %
```DAX
Product Revenue % = 
DIVIDE(
    [Total Sales],
    CALCULATE([Total Sales], ALL(DimProduct)),
    0
)
```

---

## 🗺️ Geographic Measures

### Total Regions
```DAX
Total Regions = DISTINCTCOUNT(DimGeography[Region])
```

### Region Revenue Contribution %
```DAX
Region Revenue % = 
DIVIDE(
    [Total Sales],
    CALCULATE([Total Sales], ALL(DimGeography[Region])),
    0
)
```

---

## 👨‍💼 Sales Team Measures

### Total Sales Reps
```DAX
Total Sales Reps = DISTINCTCOUNT(FactSales[SalesRepKey])
```

### Average Revenue per Rep
```DAX
Average Revenue per Rep = 
DIVIDE(
    [Total Sales],
    [Total Sales Reps],
    0
)
```

### Reps Meeting Target
```DAX
Reps Meeting Target = 
CALCULATE(
    [Total Sales Reps],
    FILTER(
        VALUES(DimSalesRep[SalesRepKey]),
        [Achievement %] >= 1
    )
)
```

### Top Performer
```DAX
Top Performer = 
VAR TopRevenue = 
    MAXX(
        ALL(DimSalesRep),
        [Total Sales]
    )
RETURN
CALCULATE(
    MAX(DimSalesRep[SalesRepName]),
    [Total Sales] = TopRevenue
)
```

### Sales Rep Rank
```DAX
Sales Rep Rank = 
RANKX(
    ALL(DimSalesRep[SalesRepName]),
    [Total Sales],
    ,
    DESC,
    DENSE
)
```

---

## 📊 Moving Averages & Trends

### 3-Month Moving Average
```DAX
3M Moving Average = 
AVERAGEX(
    DATESINPERIOD(
        DimDate[Date],
        LASTDATE(DimDate[Date]),
        -3,
        MONTH
    ),
    [Total Sales]
)
```

### 12-Month Moving Average
```DAX
12M Moving Average = 
AVERAGEX(
    DATESINPERIOD(
        DimDate[Date],
        LASTDATE(DimDate[Date]),
        -12,
        MONTH
    ),
    [Total Sales]
)
```

---

## 🔢 Statistical Measures

### Sales Standard Deviation
```DAX
Sales Std Dev = 
STDEV.P([Total Sales])
```

### Sales Variance
```DAX
Sales Variance = 
VAR.P([Total Sales])
```

### Median Sales
```DAX
Median Sales = 
MEDIAN(FactSales[SalesAmount])
```

---

## 🚦 Conditional Formatting Measures

### Sales Trend Indicator
```DAX
Sales Trend = 
VAR CurrentSales = [Total Sales]
VAR PreviousSales = [Total Sales PM]
RETURN
SWITCH(
    TRUE(),
    CurrentSales > PreviousSales * 1.1, "↑↑ Strong Growth",
    CurrentSales > PreviousSales, "↑ Growth",
    CurrentSales = PreviousSales, "→ Flat",
    CurrentSales > PreviousSales * 0.9, "↓ Decline",
    "↓↓ Strong Decline"
)
```

### Performance Rating
```DAX
Performance Rating = 
VAR Achievement = [Achievement %]
RETURN
SWITCH(
    TRUE(),
    Achievement >= 1.2, "⭐⭐⭐⭐⭐ Exceptional",
    Achievement >= 1.0, "⭐⭐⭐⭐ Excellent",
    Achievement >= 0.90, "⭐⭐⭐ Good",
    Achievement >= 0.75, "⭐⭐ Fair",
    "⭐ Needs Improvement"
)
```

---

## 📋 Text & Label Measures

### Sales Summary Text
```DAX
Sales Summary = 
"Total Sales: " & FORMAT([Total Sales], "$#,##0") & 
" | Orders: " & FORMAT([Total Orders], "#,##0") & 
" | AOV: " & FORMAT([Average Order Value], "$#,##0")
```

### Last Refresh Time
```DAX
Last Refresh = 
"Last Updated: " & FORMAT(NOW(), "MM/DD/YYYY hh:mm AM/PM")
```

### Period Label
```DAX
Period Label = 
VAR MinDate = MIN(DimDate[Date])
VAR MaxDate = MAX(DimDate[Date])
RETURN
FORMAT(MinDate, "MMM DD, YYYY") & " - " & FORMAT(MaxDate, "MMM DD, YYYY")
```

---

## 🎨 Utility Measures

### Selected Date Range
```DAX
Selected Date Range = 
IF(
    ISFILTERED(DimDate[Date]),
    "Custom Range",
    "All Time"
)
```

### Has Data
```DAX
Has Data = 
IF(
    ISBLANK([Total Sales]),
    "No Data",
    "Has Data"
)
```

### Data Quality Check
```DAX
Data Quality = 
VAR TotalRows = COUNTROWS(FactSales)
VAR NullSales = CALCULATE(COUNTROWS(FactSales), ISBLANK(FactSales[SalesAmount]))
VAR QualityRate = 1 - DIVIDE(NullSales, TotalRows, 0)
RETURN
FORMAT(QualityRate, "0.00%")
```

---

## 📌 Tips for Using DAX Measures

1. **Organize Measures**: Create Display Folders in Power BI
   - Right-click measure → Properties → Display Folder

2. **Format Measures**: Set appropriate formatting
   - Currency: `$#,##0.00`
   - Percentage: `0.00%`
   - Whole Number: `#,##0`

3. **Add Descriptions**: Document what each measure does
   - Right-click measure → Properties → Description

4. **Test Measures**: Validate with known values before deploying

5. **Optimize Performance**: Use variables (VAR) to avoid recalculation

6. **Use Comments**: Add comments in complex DAX
   ```DAX
   // This calculates year-over-year growth
   ```

---

## 🔍 Troubleshooting Common DAX Issues

| Issue | Solution |
|-------|----------|
| `BLANK()` results | Use `DIVIDE()` with default value instead of `/` |
| Wrong context | Check if you need `CALCULATE()` to modify filter context |
| Slow performance | Use variables to store intermediate calculations |
| Wrong aggregation | Ensure relationships are set up correctly |
| Time intelligence not working | Verify date table is marked as date table |

---

**Remember**: Copy these measures into your Power BI model and adjust table/column names to match your data model!
