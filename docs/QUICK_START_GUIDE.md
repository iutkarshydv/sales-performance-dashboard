# Quick Start Guide

**Get your Sales Performance Dashboard project up and running in 30 minutes!**

---

## 🎯 What You'll Accomplish

In this quick start, you'll:
1. Understand the project structure
2. Set up your environment
3. Create a simple prototype dashboard
4. Know exactly what to do next

**Time Required**: 30 minutes

---

## 📋 Before You Begin

### Prerequisites Checklist
- [ ] Power BI Desktop installed ([Download](https://powerbi.microsoft.com/desktop/))
- [ ] Power BI Pro license (or trial)
- [ ] Access to this repository
- [ ] Basic understanding of Power BI

---

## 🚀 Step 1: Understand the Project (5 minutes)

### What is this project?
A comprehensive Power BI sales dashboard that provides real-time insights into:
- Revenue and sales performance
- Geographic and product analysis
- Team performance tracking
- Profitability metrics

### Project Documents Overview

```
📚 Start Here (in order):
1. README.md                    ← You are here!
2. PROJECT_CHARTER.md          ← Why we're building this
3. REQUIREMENTS.md             ← What we're building
4. DATA_REQUIREMENTS.md        ← How data is structured
5. DESIGN_SPECIFICATIONS.md    ← What it looks like
6. IMPLEMENTATION_PLAN.md      ← How to build it
7. TESTING_QA_PLAN.md          ← How to test it
```

### Quick Read (2 minutes each):
1. **[README.md](../README.md)** - High-level overview
2. **[PROJECT_CHARTER.md](01_PROJECT_CHARTER.md)** - Section 1 & 2 only
3. **[PROJECT_CHECKLIST.md](../PROJECT_CHECKLIST.md)** - Skim the phases

---

## 🛠️ Step 2: Set Up Your Environment (10 minutes)

### A. Install Power BI Desktop
```
1. Download from: https://powerbi.microsoft.com/desktop/
2. Install with default settings
3. Launch Power BI Desktop
4. Sign in with your Microsoft account
```

### B. Create Your Workspace Structure

Create these folders on your computer:

```
C:\Projects\sales-dashboard\
├── pbix-files\          ← Your .pbix files
├── data\                ← Sample data files
├── exports\             ← Exported reports
└── documentation\       ← Save important docs here
```

### C. Get Sample Data

**Option 1: Use Your Own Data**
- Export sample from your sales database
- Need: Orders, Products, Customers tables

**Option 2: Use Sample Data** (for learning)
- Power BI Desktop → Get Data → Sample Data
- Use "Sales & Marketing" sample

**Option 3: Generate Sample Data**
- Use Excel to create simple tables
- See [03_DATA_REQUIREMENTS.md](03_DATA_REQUIREMENTS.md) for schema

---

## 💻 Step 3: Create Your First Dashboard (15 minutes)

### A. Start a New Power BI File

1. Open Power BI Desktop
2. File → New
3. Save As: `SalesPerformance_v0.1.pbix`

### B. Load Sample Data

**If using built-in sample:**
```
1. Home → Get Data → Power BI Datasets
2. Select "Sales & Marketing Sample"
3. Click Connect
```

**If using your own data:**
```
1. Home → Get Data → SQL Server (or Excel)
2. Enter connection details
3. Select tables: Orders, Products, Customers
4. Click Load
```

### C. Create Your First Visual

**KPI Card - Total Sales**
1. Click "Card" visual from Visualizations pane
2. Drag `SalesAmount` field to the visual
3. Format → Display units → Thousands
4. Resize and position in top-left

**Bar Chart - Sales by Region**
1. Click "Clustered bar chart" visual
2. Y-axis: Region
3. X-axis: SalesAmount
4. Sort descending
5. Position next to your card

**Line Chart - Sales Trend**
1. Click "Line chart" visual
2. X-axis: Date
3. Y-axis: SalesAmount
4. Full width at bottom

### D. Add a Simple Filter

1. Insert → Slicer
2. Field: Date or Region
3. Position at top of page
4. Test filtering

🎉 **Congratulations!** You've created your first sales dashboard!

---

## 📖 Step 4: Learn Your Next Steps

### Immediate Next Steps (Today)

1. **Read the Project Charter** (30 min)
   - [01_PROJECT_CHARTER.md](01_PROJECT_CHARTER.md)
   - Focus on: Scope, Objectives, Success Criteria

2. **Review Requirements** (45 min)
   - [02_REQUIREMENTS.md](02_REQUIREMENTS.md)
   - Focus on: Dashboard KPIs (Section 4)

3. **Start Planning** (15 min)
   - Open [PROJECT_CHECKLIST.md](../PROJECT_CHECKLIST.md)
   - Check off what you've completed
   - Plan your next week

### This Week

**Day 1-2: Planning**
- [ ] Schedule kickoff meeting
- [ ] Identify stakeholders
- [ ] Gather current reports
- [ ] Document pain points

**Day 3-4: Data Discovery**
- [ ] List all data sources
- [ ] Request database access
- [ ] Get sample data extracts
- [ ] Document data schemas

**Day 5: Design**
- [ ] Review design specifications
- [ ] Sketch wireframes
- [ ] Get stakeholder input

### Next Week

Follow the [Implementation Plan](05_IMPLEMENTATION_PLAN.md):
- Week 1-2: Requirements & Planning
- Week 3-4: Data Preparation
- Week 5-6: Dashboard Design
- Week 7-8: Development
- Week 9: Testing
- Week 10: Deployment

---

## 📚 Key Documents Quick Reference

| When You Need... | Read This Document |
|------------------|-------------------|
| Project overview | [README.md](../README.md) |
| Why we're doing this | [Project Charter](01_PROJECT_CHARTER.md) |
| What features to build | [Requirements](02_REQUIREMENTS.md) |
| How to structure data | [Data Requirements](03_DATA_REQUIREMENTS.md) |
| What it should look like | [Design Specs](04_DESIGN_SPECIFICATIONS.md) |
| How to build it step-by-step | [Implementation Plan](05_IMPLEMENTATION_PLAN.md) |
| How to test it | [Testing Plan](06_TESTING_QA_PLAN.md) |
| DAX formulas | [DAX Library](DAX_MEASURES_LIBRARY.md) |
| Track your progress | [Project Checklist](../PROJECT_CHECKLIST.md) |

---

## 🎓 Learning Resources

### Essential Power BI Skills

**If you're new to Power BI, learn these first:**
1. **Data Modeling** (⭐ Critical)
   - Star schema design
   - Relationships
   - Calculated columns vs measures

2. **DAX Basics** (⭐ Critical)
   - SUM, AVERAGE, COUNT
   - CALCULATE function
   - Time intelligence

3. **Visualizations** (⭐ Important)
   - Choosing right chart types
   - Formatting
   - Interactions

4. **Power Query** (⭐ Important)
   - Data transformation
   - Merge/append queries
   - Data cleaning

### Recommended Tutorials

**Free Resources:**
- [Microsoft Learn - Power BI](https://docs.microsoft.com/learn/powerplatform/power-bi)
- [Guy in a Cube YouTube](https://www.youtube.com/channel/UCFp1vaKzpfvoGai0vE5VJ0w)
- [SQLBI YouTube](https://www.youtube.com/c/SQLBI)

**Time Investment:**
- Beginner: 20 hours of learning
- Intermediate: Already know basics, focus on DAX
- Advanced: Review design patterns and optimization

---

## 💡 Pro Tips for Success

### 1. Start Small
Don't try to build everything at once. Start with:
- 1-2 pages
- 3-5 key metrics
- Basic filtering

Then expand.

### 2. Use Sample Data First
Before connecting to production:
- Build with small sample dataset
- Test all features
- Get feedback
- Then scale up

### 3. Involve Users Early
- Show prototypes early and often
- Get feedback on layout and metrics
- Iterate based on user input

### 4. Document as You Go
- Comment your DAX
- Document data sources
- Keep a decisions log

### 5. Version Control
Save versions regularly:
```
SalesPerformance_v0.1.pbix  ← Initial prototype
SalesPerformance_v0.2.pbix  ← Added filters
SalesPerformance_v0.3.pbix  ← Added more pages
SalesPerformance_v1.0.pbix  ← Production ready
```

---

## ⚠️ Common Pitfalls to Avoid

| ❌ Don't | ✅ Do |
|---------|------|
| Skip data modeling | Spend time on proper star schema |
| Use lots of calculated columns | Use measures (DAX) instead |
| Make every visual fancy | Keep it simple and functional |
| Add too many filters | Limit to 3-5 key filters per page |
| Ignore performance | Test with real data volumes |
| Build in isolation | Get user feedback early |
| Skip testing | Follow the testing plan |

---

## 🆘 Getting Help

### When You're Stuck

1. **Check the Documentation**
   - Search the relevant doc file
   - Use Ctrl+F to find keywords

2. **Review Examples**
   - Look at DAX Measures Library
   - Check Design Specifications for layouts

3. **Community Resources**
   - [Power BI Community](https://community.powerbi.com/)
   - [Stack Overflow - Power BI](https://stackoverflow.com/questions/tagged/powerbi)
   - [Reddit - r/PowerBI](https://reddit.com/r/PowerBI)

4. **Ask Your Team**
   - Project Manager
   - BI Developer Lead
   - Other team members

---

## ✅ Quick Start Checklist

Before moving on, make sure you've:

- [ ] Read the README overview
- [ ] Installed Power BI Desktop
- [ ] Created workspace folder structure
- [ ] Built a simple prototype dashboard
- [ ] Understand the project documentation structure
- [ ] Know what to do next (read Project Charter)
- [ ] Bookmarked this repository
- [ ] Scheduled time to dive deeper this week

---

## 🎯 Your Action Plan for Today

**Next 30 Minutes:**
1. Open [PROJECT_CHECKLIST.md](../PROJECT_CHECKLIST.md)
2. Mark what you've completed
3. Schedule your next work sessions

**Next Week:**
1. Read all documentation (4-5 hours)
2. Meet with stakeholders (2-3 hours)
3. Set up data access (varies)
4. Start data modeling (3-4 hours)

---

## 🚀 Ready to Begin?

You now have everything you need to start building your Sales Performance Dashboard!

**Start with**: [Project Charter →](01_PROJECT_CHARTER.md)

---

## 📞 Questions?

If you need clarification on any part of this guide:
- Review the relevant detailed documentation
- Consult with your project team
- Refer to the Implementation Plan for step-by-step guidance

**Good luck with your project!** 🎉

---

*Last Updated: January 25, 2026*
