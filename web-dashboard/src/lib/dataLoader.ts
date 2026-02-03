import Papa from 'papaparse'
import { SalesData, DashboardMetrics, CustomerMetric, ProductLineMetric, TerritoryMetric, MonthlyMetric } from '@/types'

export async function loadSalesData(): Promise<SalesData[]> {
  const response = await fetch('/sales_data_sample.csv')
  const csvText = await response.text()
  
  return new Promise((resolve, reject) => {
    Papa.parse(csvText, {
      header: true,
      dynamicTyping: true,
      skipEmptyLines: true,
      complete: (results) => {
        resolve(results.data as SalesData[])
      },
      error: (error: Error) => {
        reject(error)
      }
    })
  })
}

export function calculateMetrics(data: SalesData[]): DashboardMetrics {
  // Total Sales
  const totalSales = data.reduce((sum, row) => sum + (row.SALES || 0), 0)
  
  // Total Orders (unique order numbers)
  const uniqueOrders = new Set(data.map(row => row.ORDERNUMBER))
  const totalOrders = uniqueOrders.size
  
  // Total Customers
  const uniqueCustomers = new Set(data.map(row => row.CUSTOMERNAME))
  const totalCustomers = uniqueCustomers.size
  
  // Average Order Value
  const avgOrderValue = Math.round(totalSales / totalOrders)
  
  // YoY Growth (2004 vs 2003)
  const sales2003 = data.filter(row => row.YEAR_ID === 2003).reduce((sum, row) => sum + row.SALES, 0)
  const sales2004 = data.filter(row => row.YEAR_ID === 2004).reduce((sum, row) => sum + row.SALES, 0)
  const yoyGrowth = sales2003 > 0 ? ((sales2004 - sales2003) / sales2003) * 100 : 0
  
  // Top Customers
  const customerMap = new Map<string, { sales: number; orders: Set<number> }>()
  data.forEach(row => {
    const existing = customerMap.get(row.CUSTOMERNAME) || { sales: 0, orders: new Set() }
    existing.sales += row.SALES
    existing.orders.add(row.ORDERNUMBER)
    customerMap.set(row.CUSTOMERNAME, existing)
  })
  
  const topCustomers: CustomerMetric[] = Array.from(customerMap.entries())
    .map(([name, data]) => ({
      name,
      sales: data.sales,
      orders: data.orders.size
    }))
    .sort((a, b) => b.sales - a.sales)
    .slice(0, 10)
  
  // Product Line Breakdown
  const productLineMap = new Map<string, { sales: number; quantity: number }>()
  data.forEach(row => {
    const existing = productLineMap.get(row.PRODUCTLINE) || { sales: 0, quantity: 0 }
    existing.sales += row.SALES
    existing.quantity += row.QUANTITYORDERED
    productLineMap.set(row.PRODUCTLINE, existing)
  })
  
  const productLineBreakdown: ProductLineMetric[] = Array.from(productLineMap.entries())
    .map(([productLine, data]) => ({
      productLine,
      sales: data.sales,
      quantity: data.quantity
    }))
    .sort((a, b) => b.sales - a.sales)
  
  // Territory Breakdown
  const territoryMap = new Map<string, number>()
  data.forEach(row => {
    const existing = territoryMap.get(row.TERRITORY) || 0
    territoryMap.set(row.TERRITORY, existing + row.SALES)
  })
  
  const territoryBreakdown: TerritoryMetric[] = Array.from(territoryMap.entries())
    .map(([territory, sales]) => ({
      territory,
      sales,
      percentage: (sales / totalSales) * 100
    }))
    .sort((a, b) => b.sales - a.sales)
  
  // Monthly Trend
  const monthlyMap = new Map<string, { sales: number; year: number; month: number }>()
  data.forEach(row => {
    const key = `${row.YEAR_ID}-${row.MONTH_ID.toString().padStart(2, '0')}`
    const existing = monthlyMap.get(key) || { sales: 0, year: row.YEAR_ID, month: row.MONTH_ID }
    existing.sales += row.SALES
    monthlyMap.set(key, existing)
  })
  
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const monthlyTrend: MonthlyMetric[] = Array.from(monthlyMap.entries())
    .map(([key, data]) => ({
      month: `${monthNames[data.month - 1]} ${data.year}`,
      sales: data.sales,
      year: data.year
    }))
    .sort((a, b) => {
      const [aMonth, aYear] = a.month.split(' ')
      const [bMonth, bYear] = b.month.split(' ')
      if (aYear !== bYear) return parseInt(aYear) - parseInt(bYear)
      return monthNames.indexOf(aMonth) - monthNames.indexOf(bMonth)
    })
  
  return {
    totalSales,
    totalOrders,
    totalCustomers,
    avgOrderValue,
    yoyGrowth,
    topCustomers,
    productLineBreakdown,
    territoryBreakdown,
    monthlyTrend
  }
}
