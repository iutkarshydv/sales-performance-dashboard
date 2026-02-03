'use client'

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { SalesData } from '@/types'
import { useMemo } from 'react'

interface SalesTrendChartProps {
  data: SalesData[]
}

export default function SalesTrendChart({ data }: SalesTrendChartProps) {
  const chartData = useMemo(() => {
    const monthlyMap = new Map<string, { sales: number; year: number; month: number }>()
    
    data.forEach(row => {
      const key = `${row.YEAR_ID}-${row.MONTH_ID.toString().padStart(2, '0')}`
      const existing = monthlyMap.get(key) || { sales: 0, year: row.YEAR_ID, month: row.MONTH_ID }
      existing.sales += row.SALES
      monthlyMap.set(key, existing)
    })
    
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    return Array.from(monthlyMap.entries())
      .map(([key, data]) => ({
        name: `${monthNames[data.month - 1]} '${data.year.toString().slice(2)}`,
        sales: Math.round(data.sales),
      }))
      .sort((a, b) => a.name.localeCompare(b.name))
  }, [data])

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
        <XAxis dataKey="name" tick={{ fontSize: 12 }} />
        <YAxis tick={{ fontSize: 12 }} tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`} />
        <Tooltip 
          formatter={(value: number) => [`$${value.toLocaleString()}`, 'Sales']}
          contentStyle={{ backgroundColor: 'white', border: '1px solid #ccc', borderRadius: '4px' }}
        />
        <Line type="monotone" dataKey="sales" stroke="#0078D4" strokeWidth={2} dot={{ r: 4 }} />
      </LineChart>
    </ResponsiveContainer>
  )
}
