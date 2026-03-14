"use client"

import React, { useState } from 'react'
import { Plus, Search, Filter, ArrowDownLeft, ArrowUpRight, Repeat, History } from 'lucide-react'
import { cn } from '@/lib/utils'

const tabs = [
  { id: 'receipts', name: 'Receipts', icon: ArrowDownLeft, color: 'text-emerald-500' },
  { id: 'deliveries', name: 'Deliveries', icon: ArrowUpRight, color: 'text-rose-500' },
  { id: 'transfers', name: 'Internal Transfers', icon: Repeat, color: 'text-indigo-500' },
  { id: 'adjustments', name: 'Adjustments', icon: History, color: 'text-amber-500' },
]

export default function OperationsPage() {
  const [activeTab, setActiveTab] = useState('receipts')

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900 capitalize">{activeTab}</h1>
        <button className="px-4 py-2 text-sm font-bold text-white bg-slate-900 rounded-lg hover:bg-slate-800 flex items-center gap-2 shadow-lg shadow-slate-900/10 transition-all">
          <Plus size={18} /> New {activeTab.slice(0, -1)}
        </button>
      </div>

      <div className="flex border-b border-slate-200 gap-8">
        {tabs.map((tab) => {
          const active = activeTab === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex items-center gap-2 px-1 py-4 text-sm font-medium border-b-2 transition-all",
                active 
                  ? "border-indigo-500 text-indigo-600" 
                  : "border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300"
              )}
            >
              <tab.icon size={18} className={active ? tab.color : 'text-slate-400'} />
              {tab.name}
            </button>
          )
        })}
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden min-h-[400px] flex items-center justify-center">
        <div className="text-center space-y-2">
          <div className="mx-auto size-12 bg-slate-50 rounded-full flex items-center justify-center text-slate-300">
            <Search size={24} />
          </div>
          <h3 className="text-slate-900 font-medium text-lg">No {activeTab} found</h3>
          <p className="text-slate-400 text-sm max-w-xs mx-auto italic">
            Create your first {activeTab.slice(0, -1)} to see it appear here. Everything is logged in the Stock Ledger.
          </p>
        </div>
      </div>
    </div>
  )
}
