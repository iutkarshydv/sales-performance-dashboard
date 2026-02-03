'use client'

import { SalesData } from '@/types'
import { useMemo } from 'react'

interface TopCustomersTableProps {
  data: SalesData[]
}

export default function TopCustomersTable({ data }: TopCustomersTableProps) {
  const topCustomers = useMemo(() => {
    const customerMap = new Map<string, { sales: number; orders: Set<number> }>()
    
    data.forEach(row => {
      const existing = customerMap.get(row.CUSTOMERNAME) || { sales: 0, orders: new Set() }
      existing.sales += row.SALES
      existing.orders.add(row.ORDERNUMBER)
      customerMap.set(row.CUSTOMERNAME, existing)
    })
    
    return Array.from(customerMap.entries())
      .map(([name, data]) => ({
        name,
        sales: data.sales,
        orders: data.orders.size
      }))
      .sort((a, b) => b.sales - a.sales)
      .slice(0, 10)
  }, [data])

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Rank
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Customer
            </th>
            <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
              Sales
            </th>
            <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
              Orders
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {topCustomers.map((customer, index) => (
            <tr key={customer.name} className="hover:bg-gray-50">
              <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">
                {index + 1}
              </td>
              <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                {customer.name}
              </td>
              <td className="px-4 py-3 whitespace-nowrap text-sm text-right text-gray-900">
                ${customer.sales.toLocaleString()}
              </td>
              <td className="px-4 py-3 whitespace-nowrap text-sm text-right text-gray-900">
                {customer.orders}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
