"use client"

import React, { useEffect, useState } from 'react'
import { X, Loader2, Package, Truck, ArrowRight, User, MapPin, Calendar, CheckCircle2 } from 'lucide-react'
import { getPendingDeliveries, confirmPickup } from '@/lib/actions/stock'
import { cn } from '@/lib/utils'
import { format } from 'date-fns'

interface QuickPickupModalProps {
  isOpen: boolean
  onClose: () => void
  user: any
}

export function QuickPickupModal({ isOpen, onClose, user }: QuickPickupModalProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [pendingDeliveries, setPendingDeliveries] = useState<any[]>([])
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)

  const fetchPending = async () => {
    setIsLoading(true)
    try {
      const data = await getPendingDeliveries()
      setPendingDeliveries(data)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    if (isOpen) {
      fetchPending()
      setSelectedId(null)
    }
  }, [isOpen])

  if (!isOpen) return null

  const handleConfirm = async () => {
    if (!selectedId) return
    setIsProcessing(true)
    try {
      const result = await confirmPickup(selectedId)
      if (result.success) {
        onClose()
      } else {
        alert(result.error || "Failed to confirm pickup")
      }
    } catch (err: any) {
      alert(err.message || "Something went wrong.")
    } finally {
      setIsProcessing(false)
    }
  }

  const selectedDelivery = pendingDeliveries.find(d => d.id === selectedId)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-2xl rounded-[2.5rem] shadow-[0_32px_64px_-16px_rgba(79,70,229,0.2)] overflow-hidden border border-slate-100 flex flex-col max-h-[85vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-10 py-8 border-b border-slate-100 bg-slate-50/30">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-indigo-600 rounded-2xl text-white shadow-xl shadow-indigo-200">
              <Truck size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-display font-black text-slate-900 tracking-tight">Pickup <span className="text-indigo-600">Verification</span></h2>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em] mt-0.5">Fulfill authorized delivery orders</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2.5 hover:bg-slate-100 rounded-2xl text-slate-400 transition-all border border-transparent hover:border-slate-200 group">
            <X size={24} className="group-hover:rotate-90 transition-transform duration-300" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-10 py-8 custom-scrollbar space-y-8">
          
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
              <Loader2 size={40} className="animate-spin text-indigo-200" />
              <p className="text-[10px] font-black text-indigo-300 uppercase tracking-[0.3em]">Accessing Dispatch Queue...</p>
            </div>
          ) : pendingDeliveries.length === 0 ? (
            <div className="text-center py-20 border-2 border-dashed border-slate-100 rounded-[2.5rem] bg-slate-50/50">
              <div className="size-16 bg-white rounded-3xl flex items-center justify-center text-slate-200 mx-auto mb-6 shadow-sm">
                <Package size={32} />
              </div>
              <h3 className="text-slate-900 font-black text-lg mb-2 italic">Queue Clear</h3>
              <p className="text-slate-400 text-xs font-bold uppercase tracking-widest px-10">No pending delivery orders found from administrators.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2 px-1">Active Delivery Requests</label>
              {pendingDeliveries.map((delivery) => {
                const tx = delivery.transactions?.[0]
                const isSelected = selectedId === delivery.id
                
                return (
                  <button
                    key={delivery.id}
                    onClick={() => setSelectedId(delivery.id)}
                    className={cn(
                      "w-full text-left p-6 rounded-[2rem] border-2 transition-all duration-300 relative group overflow-hidden",
                      isSelected 
                        ? "bg-indigo-600 border-indigo-600 shadow-2xl shadow-indigo-200 -translate-y-1" 
                        : "bg-white border-slate-100 hover:border-indigo-200 hover:bg-indigo-50/30"
                    )}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className={cn(
                        "size-10 rounded-xl flex items-center justify-center transition-colors",
                        isSelected ? "bg-white/20 text-white" : "bg-slate-100 text-slate-400 group-hover:bg-indigo-600 group-hover:text-white"
                      )}>
                        <Package size={20} />
                      </div>
                      <div className={cn(
                        "text-[10px] font-mono font-bold uppercase py-1 px-3 rounded-lg flex items-center gap-1.5",
                        isSelected ? "bg-white/10 text-white/80" : "bg-slate-50 text-slate-400"
                      )}>
                        <User size={12} /> {delivery.createdBy?.email?.split('@')[0]}
                      </div>
                    </div>

                    <div className="space-y-1 mb-4">
                      <h4 className={cn(
                        "text-xl font-display font-black tracking-tight",
                        isSelected ? "text-white" : "text-slate-900"
                      )}>
                        {tx?.product?.name || 'Multiple Items'}
                      </h4>
                      <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest">
                         <span className={isSelected ? "text-white/60" : "text-slate-400"}>QTY: <span className={isSelected ? "text-white" : "text-indigo-600"}>{tx?.quantity}</span></span>
                         <span className={isSelected ? "text-white/60" : "text-slate-400"}>BIN: <span className={isSelected ? "text-white" : "text-amber-600"}>{tx?.fromLocation?.name || 'N/A'}</span></span>
                      </div>
                    </div>

                    <div className={cn(
                      "flex items-center gap-2 pt-4 border-t",
                      isSelected ? "border-white/10 text-white/60" : "border-slate-50 text-slate-400"
                    )}>
                      <Calendar size={12} />
                      <span className="text-[10px] font-bold uppercase tracking-widest">
                        Requested {format(new Date(delivery.timestamp), 'MMM dd, HH:mm')}
                      </span>
                    </div>

                    {isSelected && (
                      <div className="absolute -right-4 -bottom-4 size-24 bg-white/10 rounded-full blur-2xl"></div>
                    )}
                  </button>
                )
              })}
            </div>
          )}

          {selectedId && selectedDelivery && (
             <div className="p-8 bg-emerald-50 border border-emerald-100 rounded-[2.5rem] animate-in slide-in-from-bottom-4">
                <div className="flex items-start gap-4">
                   <div className="p-3 bg-emerald-600 rounded-2xl text-white shadow-lg shadow-emerald-200">
                      <CheckCircle2 size={24} />
                   </div>
                   <div className="flex-1">
                      <h3 className="text-emerald-900 font-display font-black text-lg tracking-tight">Fulfillment Summary</h3>
                      <p className="text-emerald-700/70 text-xs font-bold uppercase tracking-widest mb-4">Confirm physical removal from location</p>
                      
                      <div className="space-y-3">
                         <div className="flex justify-between items-center text-xs font-bold text-emerald-800 uppercase tracking-widest bg-white/50 p-3 rounded-xl border border-emerald-100">
                            <span>Item SKU</span>
                            <span className="font-mono text-emerald-950">{selectedDelivery.transactions?.[0]?.product?.sku}</span>
                         </div>
                         <div className="flex justify-between items-center text-xs font-bold text-emerald-800 uppercase tracking-widest bg-white/50 p-3 rounded-xl border border-emerald-100">
                            <span>Target Destination</span>
                            <span className="text-emerald-950 font-black italic">{selectedDelivery.transactions?.[0]?.toLocation?.name || 'Customer Dispatch'}</span>
                         </div>
                      </div>
                   </div>
                </div>
             </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-10 py-8 border-t border-slate-100 bg-slate-50/30 flex items-center justify-end gap-5">
          <button 
            type="button" 
            onClick={onClose}
            className="px-8 py-4 text-xs font-bold text-slate-400 hover:text-slate-600 transition-colors uppercase tracking-widest"
          >
            Go Back
          </button>
          <button 
            type="button"
            disabled={!selectedId || isProcessing}
            onClick={handleConfirm}
            className="px-12 py-4 bg-indigo-600 text-white rounded-2xl font-bold flex items-center gap-3 hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 disabled:opacity-50 uppercase tracking-[0.15em] text-xs"
          >
            {isProcessing ? <Loader2 size={18} className="animate-spin" /> : <>Complete Pickup <ArrowRight size={18} /></>}
          </button>
        </div>
      </div>
    </div>
  )
}
