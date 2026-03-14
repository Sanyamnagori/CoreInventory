"use client"

import React, { useEffect, useState } from 'react'
import { X, Loader2, Package, MapPin, ArrowRight } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { TransferSchema, type TransferFormValues } from '@/lib/validations/operation'
import { moveStock } from '@/lib/actions/stock'
import { getProducts } from '@/lib/actions/product'
import { getLocations } from '@/lib/actions/dashboard'
import { DocType } from '@prisma/client'

interface QuickTransferModalProps {
  isOpen: boolean
  onClose: () => void
  user: any
}

export function QuickTransferModal({ isOpen, onClose, user }: QuickTransferModalProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [products, setProducts] = useState<any[]>([])
  const [locations, setLocations] = useState<any[]>([])
  const [selectedProductId, setSelectedProductId] = useState('')
  
  const { register, handleSubmit, reset, watch, formState: { errors }, setValue } = useForm<TransferFormValues>({
    resolver: zodResolver(TransferSchema) as any,
    defaultValues: {
      productId: '',
      fromLocationId: '',
      toLocationId: '',
      quantity: 0
    }
  })

  const watchedProductId = watch('productId')

  useEffect(() => {
    if (isOpen) {
      getProducts().then(setProducts)
      getLocations().then(setLocations)
    }
  }, [isOpen])

  // Get available sources for the selected product
  const availableSources = React.useMemo(() => {
    if (!watchedProductId) return []
    const product = products.find(p => p.id === watchedProductId)
    if (!product || !product.stock) return []
    
    return product.stock
      .filter((s: any) => s.quantity > 0)
      .map((s: any) => ({
        id: s.locationId,
        name: s.location.name,
        quantity: s.quantity,
        warehouse: s.location.warehouse?.name || s.location.warehouseName
      }))
  }, [watchedProductId, products])

  if (!isOpen) return null

  const onSubmit = async (data: TransferFormValues) => {
    if (!user?.id) return alert("User session missing")
    
    setIsLoading(true)
    try {
      const result = await moveStock({
        productId: data.productId,
        quantity: data.quantity,
        type: DocType.INTERNAL,
        fromLocationId: data.fromLocationId,
        toLocationId: data.toLocationId,
        userId: user.id
      })
      
      if (result.success) {
        reset()
        onClose()
      } else {
        alert("Failed to record transfer")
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
            <h2 className="text-xl font-display font-bold text-slate-900 tracking-tight">Internal Transfer</h2>
            <p className="text-[10px] text-indigo-600 font-bold uppercase tracking-widest mt-0.5">Move stock between locations</p>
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

            <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-4 items-end">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase flex items-center gap-2">
                  <MapPin size={14} className="text-indigo-500" />
                  Source
                </label>
                <select 
                  {...register('fromLocationId')}
                  disabled={!watchedProductId}
                  className="w-full px-4 py-3 text-xs border border-slate-200 rounded-xl bg-slate-50 text-slate-900 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all appearance-none font-semibold shadow-sm disabled:opacity-50"
                >
                  <option value="">{watchedProductId ? "Select Source..." : "Select Product First"}</option>
                  {availableSources.map((s) => (
                    <option key={s.id} value={s.id}>{s.name} ({s.quantity} available)</option>
                  ))}
                </select>
                {errors.fromLocationId && <p className="text-[10px] font-bold text-rose-500 mt-1">{errors.fromLocationId.message}</p>}
              </div>

              <div className="hidden md:flex items-center justify-center pb-3">
                <ArrowRight className="text-slate-300" size={20} />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase flex items-center gap-2">
                  <MapPin size={14} className="text-cyan-600" />
                  Destination
                </label>
                <select 
                  {...register('toLocationId')}
                  className="w-full px-4 py-3 text-xs border border-slate-200 rounded-xl bg-slate-50 text-slate-900 focus:outline-none focus:ring-4 focus:ring-cyan-500/10 focus:border-cyan-500 transition-all appearance-none font-semibold shadow-sm"
                >
                  <option value="">Select Target...</option>
                  {locations.map((l) => (
                    <option key={l.id} value={l.id}>{l.name} {l.warehouse?.name ? `(${l.warehouse.name})` : ''}</option>
                  ))}
                </select>
                {errors.toLocationId && <p className="text-[10px] font-bold text-rose-500 mt-1">{errors.toLocationId.message}</p>}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Quantity to Transfer</label>
              <div className="relative group">
                <input 
                  type="number"
                  step="0.01"
                  {...register('quantity', { valueAsNumber: true })}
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
              {isLoading ? <Loader2 size={18} className="animate-spin" /> : 'Confirm Transfer'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
