'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { SalesData } from '@/types'
import { useMemo } from 'react'

interface ProductLineChartProps {
  data: SalesData[]
}

export default function ProductLineChart({ data }: ProductLineChartProps) {
  const chartData = useMemo(() => {
    const productMap = new Map<string, number>()
    
    data.forEach(row => {
      const existing = productMap.get(row.PRODUCTLINE) || 0
      productMap.set(row.PRODUCTLINE, existing + row.SALES)
    })
    
    return Array.from(productMap.entries())
      .map(([productLine, sales]) => ({
        name: productLine,
        sales: Math.round(sales),
      }))
      .sort((a, b) => b.sales - a.sales)
  }, [data])

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
        <XAxis dataKey="name" tick={{ fontSize: 11 }} angle={-45} textAnchor="end" height={100} />
        <YAxis tick={{ fontSize: 12 }} tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`} />
        <Tooltip 
          formatter={(value: number) => [`$${value.toLocaleString()}`, 'Sales']}
          contentStyle={{ backgroundColor: 'white', border: '1px solid #ccc', borderRadius: '4px' }}
        />
        <Bar dataKey="sales" fill="#0078D4" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}
