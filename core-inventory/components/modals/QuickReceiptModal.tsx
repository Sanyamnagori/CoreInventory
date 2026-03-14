"use client"

import React, { useEffect, useState } from 'react'
import { X, Loader2, Package, MapPin } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ReceiptSchema, type ReceiptFormValues } from '@/lib/validations/operation'
import { moveStock } from '@/lib/actions/stock'
import { getProducts } from '@/lib/actions/product'
import { getLocations } from '@/lib/actions/dashboard'
import { DocType } from '@prisma/client'

interface QuickReceiptModalProps {
  isOpen: boolean
  onClose: () => void
  user: any
}

export function QuickReceiptModal({ isOpen, onClose, user }: QuickReceiptModalProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [products, setProducts] = useState<any[]>([])
  const [locations, setLocations] = useState<any[]>([])
  
  const { register, handleSubmit, reset, formState: { errors } } = useForm<ReceiptFormValues>({
    resolver: zodResolver(ReceiptSchema) as any,
    defaultValues: {
      productId: '',
      toLocationId: '',
      quantity: 0
    }
  })

  useEffect(() => {
    if (isOpen) {
      getProducts().then(setProducts)
      getLocations().then(setLocations)
    }
  }, [isOpen])

  if (!isOpen) return null

  const onSubmit = async (data: ReceiptFormValues) => {
    if (!user?.id) return alert("User session missing")
    
    setIsLoading(true)
    try {
      const result = await moveStock({
        productId: data.productId,
        quantity: data.quantity,
        type: DocType.RECEIPT,
        toLocationId: data.toLocationId,
        userId: user.id
      })
      
      if (result.success) {
        reset()
        onClose()
      } else {
        alert("Failed to record receipt")
      }
    } catch (err: any) {
      alert(err.message || "Something went wrong.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl shadow-indigo-200/50 overflow-hidden border border-slate-200">
        <div className="flex items-center justify-between px-8 py-6 border-b border-slate-100 bg-slate-50/50">
          <div>
            <h2 className="text-xl font-display font-bold text-slate-900 tracking-tight">Purchase Receipt</h2>
            <p className="text-[10px] text-indigo-600 font-bold uppercase tracking-widest mt-0.5">Record incoming stock</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-xl text-slate-400 transition-all border border-transparent hover:border-slate-200">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-8 space-y-6">
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase flex items-center gap-2">
                <Package size={14} className="text-indigo-600" />
                Select Item
              </label>
              <select 
                {...register('productId')}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-slate-50 text-slate-900 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all appearance-none font-semibold shadow-sm"
              >
                <option value="">Choose a product...</option>
                {products.map((p) => (
                  <option key={p.id} value={p.id}>{p.name} ({p.sku})</option>
                ))}
              </select>
              {errors.productId && <p className="text-[10px] font-bold text-rose-500 mt-1">{errors.productId.message}</p>}
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase flex items-center gap-2">
                <MapPin size={14} className="text-emerald-500" />
                Destination Warehouse
              </label>
              <select 
                {...register('toLocationId')}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-slate-50 text-slate-900 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all appearance-none font-semibold shadow-sm"
              >
                <option value="">Select location...</option>
                {locations.map((l) => (
                  <option key={l.id} value={l.id}>{l.warehouseName} - {l.name}</option>
                ))}
              </select>
              {errors.toLocationId && <p className="text-[10px] font-bold text-rose-500 mt-1">{errors.toLocationId.message}</p>}
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Quantity Received</label>
              <div className="relative">
                <input 
                  type="number"
                  step="0.01"
                  {...register('quantity')}
                  className="w-full px-6 py-4 border border-slate-200 rounded-2xl bg-slate-50 text-slate-900 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all font-display font-black text-3xl shadow-inner text-center"
                />
              </div>
              {errors.quantity && <p className="text-[10px] font-bold text-rose-500 mt-1">{errors.quantity.message}</p>}
            </div>
          </div>

          <div className="flex items-center justify-end pt-6 gap-4">
            <button 
              type="button"
              onClick={onClose}
              className="px-6 py-3 text-sm font-bold text-slate-400 hover:text-slate-600 transition-colors uppercase tracking-widest"
            >
              Cancel
            </button>
            <button 
              type="submit"
              disabled={isLoading}
              className="flex items-center justify-center gap-2 px-10 py-4 text-sm font-bold text-white bg-indigo-600 rounded-2xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200 disabled:opacity-50 uppercase tracking-widest"
            >
              {isLoading ? <Loader2 size={18} className="animate-spin" /> : 'Confirm Receipt'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
