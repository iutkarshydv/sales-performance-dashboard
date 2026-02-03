export interface SalesData {
  ORDERNUMBER: number
  QUANTITYORDERED: number
  PRICEEACH: number
  ORDERLINENUMBER: number
  SALES: number
  ORDERDATE: string
  STATUS: string
  QTR_ID: number
  MONTH_ID: number
  YEAR_ID: number
  PRODUCTLINE: string
  MSRP: number
  PRODUCTCODE: string
  CUSTOMERNAME: string
  PHONE: string
  ADDRESSLINE1: string
  ADDRESSLINE2?: string
  CITY: string
  STATE?: string
  POSTALCODE?: string
  COUNTRY: string
  TERRITORY: string
  CONTACTLASTNAME: string
  CONTACTFIRSTNAME: string
  DEALSIZE: string
}

export interface DashboardMetrics {
  totalSales: number
  totalOrders: number
  totalCustomers: number
  avgOrderValue: number
  yoyGrowth: number
  topCustomers: CustomerMetric[]
  productLineBreakdown: ProductLineMetric[]
  territoryBreakdown: TerritoryMetric[]
  monthlyTrend: MonthlyMetric[]
}

export interface CustomerMetric {
  name: string
  sales: number
  orders: number
}

export interface ProductLineMetric {
  productLine: string
  sales: number
  quantity: number
}

export interface TerritoryMetric {
  territory: string
  sales: number
  percentage: number
}

export interface MonthlyMetric {
  month: string
  sales: number
  year: number
}
