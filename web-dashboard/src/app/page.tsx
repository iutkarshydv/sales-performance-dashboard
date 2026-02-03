'use client'

import { useEffect, useState } from 'react'
import Papa from 'papaparse'
import { loadSalesData, calculateMetrics } from '@/lib/dataLoader'
import { SalesData, DashboardMetrics } from '@/types'
import KPICard from '@/components/KPICard'
import SalesTrendChart from '@/components/charts/SalesTrendChart'
import ProductLineChart from '@/components/charts/ProductLineChart'
import TerritoryChart from '@/components/charts/TerritoryChart'
import TopCustomersTable from '@/components/TopCustomersTable'
import { TrendingUp, DollarSign, ShoppingCart, Users, Percent } from 'lucide-react'

export default function Home() {
  const [data, setData] = useState<SalesData[]>([])
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadSalesData()
      .then(salesData => {
        setData(salesData)
        const calculatedMetrics = calculateMetrics(salesData)
        setMetrics(calculatedMetrics)
        setLoading(false)
      })
      .catch(error => {
        console.error('Error loading data:', error)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard data...</p>
        </div>
      </div>
    )
  }

  if (!metrics) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-red-600">Error loading data. Please refresh the page.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Sales Performance Dashboard</h1>
        <p className="text-gray-600">Real-time insights from {metrics.totalOrders.toLocaleString()} transactions</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        <KPICard
          title="Total Revenue"
          value={`$${(metrics.totalSales / 1000000).toFixed(2)}M`}
          icon={<DollarSign className="w-6 h-6" />}
          trend={metrics.yoyGrowth > 0 ? 'up' : 'down'}
          trendValue={`${metrics.yoyGrowth.toFixed(1)}%`}
        />
        <KPICard
          title="Total Orders"
          value={metrics.totalOrders.toLocaleString()}
          icon={<ShoppingCart className="w-6 h-6" />}
        />
        <KPICard
          title="Avg Order Value"
          value={`$${metrics.avgOrderValue.toLocaleString()}`}
          icon={<TrendingUp className="w-6 h-6" />}
        />
        <KPICard
          title="Customers"
          value={metrics.totalCustomers.toLocaleString()}
          icon={<Users className="w-6 h-6" />}
        />
        <KPICard
          title="YoY Growth"
          value={`${metrics.yoyGrowth.toFixed(1)}%`}
          icon={<Percent className="w-6 h-6" />}
          trend={metrics.yoyGrowth > 0 ? 'up' : 'down'}
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Sales Trend Over Time</h2>
          <SalesTrendChart data={data} />
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Sales by Product Line</h2>
          <ProductLineChart data={data} />
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Sales by Territory</h2>
          <TerritoryChart data={data} />
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Top 10 Customers</h2>
          <TopCustomersTable data={data} />
        </div>
      </div>
    </div>
  )
}
