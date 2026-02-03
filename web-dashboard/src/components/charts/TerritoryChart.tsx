'use client'

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts'
import { SalesData } from '@/types'
import { useMemo } from 'react'

interface TerritoryChartProps {
  data: SalesData[]
}

const COLORS = ['#0078D4', '#107C10', '#D83B01', '#8764B8']

export default function TerritoryChart({ data }: TerritoryChartProps) {
  const chartData = useMemo(() => {
    const territoryMap = new Map<string, number>()
    
    data.forEach(row => {
      const existing = territoryMap.get(row.TERRITORY) || 0
      territoryMap.set(row.TERRITORY, existing + row.SALES)
    })
    
    return Array.from(territoryMap.entries())
      .map(([name, value]) => ({
        name,
        value: Math.round(value),
      }))
      .sort((a, b) => b.value - a.value)
  }, [data])

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={chartData}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
          outerRadius={100}
          fill="#8884d8"
          dataKey="value"
        >
          {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip formatter={(value: number) => `$${value.toLocaleString()}`} />
      </PieChart>
    </ResponsiveContainer>
  )
}
