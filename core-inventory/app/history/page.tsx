"use client"

import React from 'react'
import { Search, Filter, History, ChevronRight, Package, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

const mockHistory = [
  { id: 'TRN-001', date: '2026-03-14 10:30', product: 'OIL PAINT SET', from: 'Main Store', to: 'Production Rack', qty: 50, type: 'TRANSFER' },
  { id: 'REC-002', date: '2026-03-14 09:15', product: 'Steel Rods', from: 'Vendor', to: 'Main Warehouse', qty: 100, type: 'RECEIPT' },
  { id: 'DEL-003', date: '2026-03-13 16:45', product: 'Office Chair', from: 'Main Warehouse', to: 'Customer', qty: 10, type: 'DELIVERY' },
  { id: 'ADJ-004', date: '2026-03-13 14:20', product: 'Steel Rods', from: '-', to: 'Main Warehouse', qty: -3, type: 'ADJUSTMENT' },
]

export default function HistoryPage() {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <Package className="size-4" />
          <span>Stock</span>
          <ChevronRight className="size-3" />
          <span className="font-medium text-slate-900 font-mono italic">Stock Ledger</span>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Filter Bar */}
        <div className="p-4 border-b border-slate-100 flex items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search Ledger (SKU, Doc ID)..." 
              className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            />
          </div>
          <button className="px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 border border-slate-200 rounded-md flex items-center gap-2">
            <Filter size={16} /> Advanced Filters
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-[11px] font-bold uppercase tracking-wider">
                <th className="px-6 py-3">Timestamp / ID</th>
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Movement (From → To)</th>
                <th className="px-4 py-3">Quantity</th>
                <th className="px-4 py-3">Type</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 italic">
              {mockHistory.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50 transition-colors not-italic font-sans">
                  <td className="px-6 py-4">
                    <div className="text-xs font-bold text-slate-900 font-mono tracking-tighter">{item.id}</div>
                    <div className="text-[10px] text-slate-400">{item.date}</div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="text-sm font-medium text-slate-900 underline decoration-slate-200 underline-offset-4 cursor-pointer hover:text-indigo-600">
                      {item.product}
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
                      <span className="bg-slate-100 px-2 py-0.5 rounded italic">{item.from}</span>
                      <ArrowRight size={12} className="text-slate-300" />
                      <span className="bg-indigo-50 text-indigo-700 font-bold px-2 py-0.5 rounded">{item.to}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <span className={cn(
                      "text-sm font-black",
                      item.qty > 0 ? "text-emerald-600" : "text-rose-600"
                    )}>
                      {item.qty > 0 ? `+${item.qty}` : item.qty}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <span className={cn(
                      "inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-tighter",
                      item.type === 'RECEIPT' ? "bg-emerald-50 text-emerald-700" :
                      item.type === 'DELIVERY' ? "bg-rose-50 text-rose-700" :
                      item.type === 'TRANSFER' ? "bg-indigo-50 text-indigo-700" :
                      "bg-amber-50 text-amber-700"
                    )}>
                      {item.type}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
