"use client"

import React, { useState, useEffect } from 'react'
import { Plus, Search, ArrowDownLeft, ArrowUpRight, Repeat, History, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { QuickReceiptModal } from '@/components/modals/QuickReceiptModal'
import { QuickDeliveryModal } from '@/components/modals/QuickDeliveryModal'
import { QuickTransferModal } from '@/components/modals/QuickTransferModal'
import { QuickAdjustmentModal } from '@/components/modals/QuickAdjustmentModal'
import { QuickPickupModal } from '@/components/modals/QuickPickupModal'
import { getTransactions } from '@/lib/actions/history'
import { Loader2, Truck } from 'lucide-react'

const allTabs = [
  { id: 'receipts', name: 'Receipt', icon: ArrowDownLeft, roles: ['MANAGER', 'STAFF', 'ADMIN'] },
  { id: 'pickups', name: 'Pickup', icon: Truck, roles: ['MANAGER', 'STAFF', 'ADMIN'] },
  { id: 'deliveries', name: 'Delivery', icon: ArrowUpRight, roles: ['MANAGER', 'ADMIN'] },
  { id: 'transfers', name: 'Transfer', icon: Repeat, roles: ['MANAGER', 'STAFF', 'ADMIN'] },
  { id: 'adjustments', name: 'Adjustment', icon: History, roles: ['MANAGER', 'STAFF', 'ADMIN'] },
]

export default function OperationsPage() {
  const [activeTab, setActiveTab] = useState('receipts')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [transactions, setTransactions] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const loadTransactions = async () => {
    setIsLoading(true)
    try {
      const data = await getTransactions()
      setTransactions(data || [])
    } catch (e) {
      console.error(e)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadTransactions()
  }, [])
  
  const [user, setUser] = useState<any>({ role: 'STAFF', name: 'User' })

  useEffect(() => {
    const stored = localStorage.getItem('user')
    if (stored) {
      try { 
        const parsedNode = JSON.parse(stored)
        setUser(parsedNode)
        
        const availableTabs = allTabs.filter(t => t.roles.includes(parsedNode.role || 'STAFF'))
        if (availableTabs.length > 0 && !availableTabs.find(t => t.id === activeTab)) {
          setActiveTab(availableTabs[0].id)
        }
      } catch {}
    }
  }, [])
  
  const tabs = allTabs.filter(tab => tab.roles.includes(user.role))

  const filteredTxs = transactions.filter(tx => {
    if (activeTab === 'receipts' && tx.document.type === 'RECEIPT') return true
    if (activeTab === 'pickups' && tx.document.type === 'PICKUP') return true
    if (activeTab === 'deliveries' && tx.document.type === 'DELIVERY') return true
    if (activeTab === 'transfers' && tx.document.type === 'INTERNAL') return true
    if (activeTab === 'adjustments' && tx.document.type === 'ADJUSTMENT') return true
    return false
  })

  return (
    <div className="p-8 font-sans h-full flex flex-col bg-slate-50 text-slate-900 overflow-y-auto custom-scrollbar">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-display font-bold text-slate-900 tracking-tight">
            Dispatch <span className="text-indigo-600">& Control</span>
          </h1>
          <p className="text-slate-500 text-sm mt-1 font-medium">Manage operational flow and stock movement</p>
        </div>
        
        {tabs.find(t => t.id === activeTab) && (
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-8 py-3 text-sm font-bold text-white bg-indigo-600 rounded-xl hover:bg-indigo-700 transition-all shadow-md shadow-indigo-200 uppercase tracking-widest"
          >
            <Plus size={18} /> Add {tabs.find(t => t.id === activeTab)?.name}
          </button>
        )}
      </div>

      <div className="flex gap-8 mb-8 border-b border-slate-200">
        {tabs.map((tab) => {
          const active = activeTab === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "pb-4 text-xs font-bold uppercase tracking-[0.2em] transition-all border-b-2 relative",
                active 
                  ? "border-indigo-600 text-indigo-600" 
                  : "border-transparent text-slate-400 hover:text-slate-600"
              )}
            >
              <div className="flex items-center gap-2">
                <tab.icon size={14} />
                {tab.name}
              </div>
            </button>
          )
        })}
      </div>

      <div className="flex-1 rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden flex flex-col">
        {isLoading ? (
          <div className="flex h-[400px] flex-1 items-center justify-center">
            <div className="flex flex-col items-center gap-4">
              <Loader2 className="animate-spin text-indigo-600 size-10" />
              <p className="text-indigo-600 font-bold text-[10px] uppercase tracking-[0.3em]">Processing Queue...</p>
            </div>
          </div>
        ) : filteredTxs.length === 0 ? (
          <div className="flex h-[400px] flex-1 items-center justify-center">
            <div className="text-center space-y-4">
              <div className="mx-auto size-16 border border-slate-100 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-300">
                <Search size={28} />
              </div>
              <p className="text-slate-400 font-bold text-xs uppercase tracking-widest italic">Inventory silence in this sector</p>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto overflow-y-auto custom-scrollbar">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead>
                <tr className="bg-indigo-50 text-[10px] font-bold text-indigo-700 uppercase tracking-[0.2em] sticky top-0 z-10">
                  <th className="px-6 py-4 w-12 text-center">Flow</th>
                  <th className="px-6 py-4">Product</th>
                  <th className="px-6 py-4">Reference</th>
                  <th className="px-6 py-4">Source</th>
                  <th className="px-6 py-4">Destination</th>
                  <th className="px-6 py-4">Contact</th>
                  <th className="px-6 py-4">Schedule</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredTxs.map((tx: any) => {
                  const isReceipt = tx.document.type === 'RECEIPT'
                  const isPickup = tx.document.type === 'PICKUP'
                  const isDelivery = tx.document.type === 'DELIVERY'
                  const isTransfer = tx.document.type === 'INTERNAL'

                  return (
                    <tr key={tx.id} className="hover:bg-slate-50 transition-colors group">
                      <td className="px-6 py-4 text-center">
                        <div className={cn(
                          "w-8 h-8 rounded-lg flex items-center justify-center mx-auto",
                          isReceipt ? "bg-emerald-50 text-emerald-600 border border-emerald-100" :
                          isPickup ? "bg-indigo-50 text-indigo-600 border border-indigo-100" :
                          isDelivery ? "bg-rose-50 text-rose-600 border border-rose-100" :
                          isTransfer ? "bg-cyan-50 text-cyan-600 border border-cyan-100" :
                          "bg-amber-50 text-amber-600 border border-amber-100"
                        )}>
                          {isReceipt && <ArrowDownLeft size={16} />}
                          {isPickup && <Truck size={16} />}
                          {isDelivery && <ArrowUpRight size={16} />}
                          {isTransfer && <Repeat size={16} />}
                          {!isReceipt && !isPickup && !isDelivery && !isTransfer && <ArrowRight size={16} />}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="text-slate-900 font-bold text-xs line-clamp-1">{tx.product?.name || 'Bulk Order'}</span>
                          <span className="text-[9px] font-mono font-bold text-indigo-500 uppercase tracking-tighter">{tx.product?.sku}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-slate-900 font-mono text-xs font-bold tracking-tighter">
                          {tx.document.reference || tx.id.split('-')[0].toUpperCase()}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="text-slate-700 font-bold text-xs">{tx.fromLocation?.name || (isReceipt ? 'V-PROSOURCE' : 'SYSTEM')}</span>
                          {tx.fromLocation?.warehouseName && <span className="text-[10px] text-slate-400 font-bold uppercase">{tx.fromLocation.warehouseName}</span>}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="text-slate-700 font-bold text-xs">{tx.toLocation?.name || (isDelivery ? 'C-ENDUSER' : 'SYSTEM')}</span>
                          {tx.toLocation?.warehouseName && <span className="text-[10px] text-slate-400 font-bold uppercase">{tx.toLocation.warehouseName}</span>}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-slate-500 font-semibold text-xs">
                        {tx.document.contactName || '-'}
                      </td>
                      <td className="px-6 py-4 text-slate-400 font-mono text-[10px] whitespace-nowrap font-bold">
                        {tx.document.scheduledDate 
                          ? new Date(tx.document.scheduledDate).toLocaleDateString('en-GB') 
                          : '-'}
                      </td>
                      <td className="px-6 py-4">
                        <span className={cn(
                          "inline-flex font-mono text-[9px] font-bold tracking-[0.1em] uppercase px-2 py-1 rounded-md border",
                          tx.document.status === 'DONE' ? "text-emerald-700 border-emerald-200 bg-emerald-50" : 
                          tx.document.status === 'WAITING' ? "text-amber-700 border-amber-200 bg-amber-50" :
                          "text-rose-700 border-rose-200 bg-rose-50"
                        )}>
                          {tx.document.status}
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <QuickReceiptModal 
        isOpen={isModalOpen && activeTab === 'receipts'} 
        onClose={() => { setIsModalOpen(false); loadTransactions(); }} 
        user={user} 
      />
      <QuickDeliveryModal 
        isOpen={isModalOpen && activeTab === 'deliveries'} 
        onClose={() => { setIsModalOpen(false); loadTransactions(); }} 
        user={user} 
      />
      <QuickTransferModal 
        isOpen={isModalOpen && activeTab === 'transfers'} 
        onClose={() => { setIsModalOpen(false); loadTransactions(); }} 
        user={user} 
      />
      <QuickAdjustmentModal 
        isOpen={isModalOpen && activeTab === 'adjustments'} 
        onClose={() => { setIsModalOpen(false); loadTransactions(); }} 
        user={user} 
      />
      <QuickPickupModal 
        isOpen={isModalOpen && activeTab === 'pickups'} 
        onClose={() => { setIsModalOpen(false); loadTransactions(); }} 
        user={user} 
      />
    </div>
  )
}
