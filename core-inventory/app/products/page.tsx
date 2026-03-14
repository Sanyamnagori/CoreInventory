"use client"

import React from 'react'
import { MoreHorizontal, Plus, Search, Filter, MessageSquare, Heart } from 'lucide-react'
import { cn } from '@/lib/utils'

const mockProducts = [
  { id: 'OIL PAINT SET', name: 'OIL PAINT SET', status: 'Enabled', shortName: 'OIL PAINT SET', updatedAt: '2 d' },
  { id: 'AC2345678', name: 'AC2345678', status: 'Enabled', shortName: 'AC2345678', updatedAt: '2 d' },
  { id: 'solar pannel 520 wat... QC2', name: 'solar pannel 520 watt QC2', status: 'Enabled', shortName: 'solar pannel 520 wat...', updatedAt: '1 w' },
  { id: 'solar pannel 520 wat... QC1', name: 'solar pannel 520 watt QC1', status: 'Enabled', shortName: 'solar pannel 520 wat...', updatedAt: '1 w' },
  { id: 'bike1', name: 'bike1', status: 'Enabled', shortName: 'bk1', updatedAt: '1 w' },
  { id: 'tv samsamg', name: 'tv samsamg', status: 'Enabled', shortName: 'TV', updatedAt: '1 w' },
]

export default function ProductsPage() {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <Package className="size-4" />
          <span>Stock</span>
          <ChevronRight className="size-3" />
          <span className="font-medium text-slate-900">Item</span>
        </div>
        <div className="flex gap-2">
          <button className="px-3 py-1.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded hover:bg-slate-50 flex items-center gap-1.5">
            Print Item List (Jasper)
          </button>
          <button className="px-3 py-1.5 text-sm font-medium text-white bg-slate-900 rounded hover:bg-slate-800 flex items-center gap-1.5">
            <Plus size={16} /> Add Item
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Filter Bar */}
        <div className="p-4 border-b border-slate-100 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 flex-1 max-w-2xl">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search or type a command (Ctrl + G)" 
                className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
              />
            </div>
            <button className="px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 border border-slate-200 rounded-md flex items-center gap-2">
              <Filter size={16} /> Filter
            </button>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input type="checkbox" className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
                Has Variants
              </label>
            </div>
            <div className="text-sm font-medium text-slate-600 border-l pl-4">
              Last Updated On
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-[11px] font-bold uppercase tracking-wider">
                <th className="px-6 py-3 w-10">
                  <input type="checkbox" className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
                </th>
                <th className="px-4 py-3">Item Name</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Short Name</th>
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3 text-right">20 of 1,000+</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 italic font-mono">
              {mockProducts.map((product) => (
                <tr key={product.id} className="hover:bg-slate-50 transition-colors group not-italic font-sans">
                  <td className="px-6 py-4">
                    <input type="checkbox" className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
                  </td>
                  <td className="px-4 py-4 text-sm font-medium text-slate-900 underline decoration-slate-200 underline-offset-4 cursor-pointer hover:text-indigo-600">
                    {product.name}
                  </td>
                  <td className="px-4 py-4">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 text-indigo-700 uppercase tracking-tighter">
                      {product.status}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-sm text-slate-600">{product.shortName}</td>
                  <td className="px-4 py-4 text-sm text-slate-600">{product.id}</td>
                  <td className="px-4 py-4 text-right">
                    <div className="flex items-center justify-end gap-3 invisible group-hover:visible transition-all">
                      <span className="text-xs text-slate-400">{product.updatedAt}</span>
                      <MessageSquare size={14} className="text-slate-400 hover:text-indigo-500 cursor-pointer" />
                      <Heart size={14} className="text-slate-400 hover:text-rose-500 cursor-pointer" />
                    </div>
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

function Package(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" />
      <path d="M12 22V12" />
      <polyline points="3.29 7 12 12 20.71 7" />
      <path d="M12 22V12" />
    </svg>
  )
}

function ChevronRight(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  )
}
