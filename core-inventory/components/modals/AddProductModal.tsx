"use client"

import React, { useEffect, useState } from 'react'
import { X, Loader2, Package, Tag, Hash, IndianRupee, BarChart3, MapPin, Plus } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ProductSchema, type ProductFormValues } from '@/lib/validations/product'
import { createProduct, getCategories } from '@/lib/actions/product'
import { getLocations } from '@/lib/actions/dashboard'

interface AddProductModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
}

export function AddProductModal({ isOpen, onClose, onSuccess }: AddProductModalProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [categories, setCategories] = useState<any[]>([])
  const [locations, setLocations] = useState<any[]>([])

  const { register, handleSubmit, reset, formState: { errors } } = useForm<ProductFormValues>({
    resolver: zodResolver(ProductSchema) as any,
    defaultValues: {
      sku: '',
      name: '',
      shortName: '',
      categoryId: '',
      uom: 'Nos',
      price: 0,
      reorderLevel: 5,
      maintainStock: true,
      isFixedAsset: false,
      status: 'ENABLED',
      initialStock: 0,
      initialLocationId: ''
    }
  })

  useEffect(() => {
    if (isOpen) {
      getCategories().then(setCategories)
      getLocations().then(setLocations)
    }
  }, [isOpen])

  if (!isOpen) return null

  const onSubmit = async (data: ProductFormValues) => {
    setIsLoading(true)
    try {
      const result = await createProduct(data)
      if (result.success) {
        reset()
        onSuccess()
        onClose()
      } else {
        alert(result.error || "Failed to create product")
      }
    } catch (err: any) {
      alert(err.message || "Something went wrong.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-2xl rounded-[2.5rem] shadow-[0_32px_64px_-16px_rgba(79,70,229,0.2)] overflow-hidden border border-slate-100 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-10 py-8 border-b border-slate-100 bg-slate-50/30">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-indigo-600 rounded-2xl text-white shadow-xl shadow-indigo-200">
              <Plus size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-display font-black text-slate-900 tracking-tight">Add New <span className="text-indigo-600">Product</span></h2>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em] mt-0.5">Define master inventory asset</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2.5 hover:bg-slate-100 rounded-2xl text-slate-400 transition-all border border-transparent hover:border-slate-200 group">
            <X size={24} className="group-hover:rotate-90 transition-transform duration-300" />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit(onSubmit)} className="overflow-y-auto px-10 py-8 custom-scrollbar">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Simple Fields */}
            <div className="space-y-6">
               <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase flex items-center gap-2">
                  <Hash size={14} className="text-indigo-600" />
                  Product SKU / Code
                </label>
                <input 
                  {...register('sku')}
                  placeholder="e.g., SKU-1002"
                  className="w-full px-5 py-4 border border-slate-200 rounded-2xl bg-slate-50 text-slate-900 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all font-mono font-bold uppercase"
                />
                {errors.sku && <p className="text-[10px] font-bold text-rose-500">{errors.sku.message}</p>}
              </div>

               <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase flex items-center gap-2">
                  <Package size={14} className="text-indigo-600" />
                  Full Name
                </label>
                <input 
                  {...register('name')}
                  placeholder="e.g., Wireless Mouse Pro"
                  className="w-full px-5 py-4 border border-slate-200 rounded-2xl bg-slate-50 text-slate-900 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all font-semibold"
                />
                {errors.name && <p className="text-[10px] font-bold text-rose-500">{errors.name.message}</p>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase mb-1 block">Category</label>
                  <select 
                    {...register('categoryId')}
                    className="w-full px-4 py-4 border border-slate-200 rounded-2xl bg-slate-50 text-slate-700 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all appearance-none font-bold text-xs"
                  >
                    <option value="">Category...</option>
                    {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase mb-1 block">Unit (UOM)</label>
                  <input 
                    {...register('uom')}
                    placeholder="Nos, Kg, etc"
                    className="w-full px-4 py-4 border border-slate-200 rounded-2xl bg-slate-50 text-slate-900 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all font-bold text-xs"
                  />
                </div>
              </div>

              <div className="flex items-center gap-6 p-1">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" {...register('maintainStock')} className="size-5 rounded-lg border-2 border-slate-200 text-indigo-600 focus:ring-indigo-500 transition-all cursor-pointer" />
                  <span className="text-xs font-bold text-slate-600 group-hover:text-slate-900 transition-colors">Track Stock</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" {...register('isFixedAsset')} className="size-5 rounded-lg border-2 border-slate-200 text-indigo-600 focus:ring-indigo-500 transition-all cursor-pointer" />
                  <span className="text-xs font-bold text-slate-600 group-hover:text-slate-900 transition-colors">Fixed Asset</span>
                </label>
              </div>
            </div>

            {/* Pricing & Stock */}
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase flex items-center gap-2">
                    <IndianRupee size={14} className="text-emerald-500" />
                    Base Price
                  </label>
                  <input 
                    type="number"
                    step="0.01"
                    {...register('price', { valueAsNumber: true })}
                    className="w-full px-5 py-4 border border-slate-200 rounded-2xl bg-slate-50 text-slate-900 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-black text-lg"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase flex items-center gap-2">
                    <BarChart3 size={14} className="text-amber-500" />
                    Reorder Lvl
                  </label>
                  <input 
                    type="number"
                    {...register('reorderLevel', { valueAsNumber: true })}
                    className="w-full px-5 py-4 border border-slate-200 rounded-2xl bg-slate-50 text-slate-900 focus:outline-none focus:ring-4 focus:ring-amber-500/10 focus:border-amber-500 transition-all font-black text-lg"
                  />
                </div>
              </div>

              <div className="p-6 bg-slate-50 border border-slate-100 rounded-[2rem] space-y-5">
                <div className="flex items-center gap-2">
                  <div className="size-2 bg-indigo-500 rounded-full animate-pulse"></div>
                  <h3 className="text-[10px] font-black text-indigo-900 uppercase tracking-widest">Initial Inventory</h3>
                </div>
                
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1 block">Opening Stock</label>
                    <input 
                      type="number"
                      {...register('initialStock', { valueAsNumber: true })}
                      placeholder="0.00"
                      className="w-full px-5 py-3 border border-indigo-100 rounded-xl bg-white text-indigo-950 focus:outline-none focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-400 transition-all font-bold"
                    />
                  </div>
                  
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1 block">Primary Location</label>
                    <select 
                      {...register('initialLocationId')}
                      className="w-full px-4 py-3 border border-indigo-100 rounded-xl bg-white text-indigo-950 focus:outline-none focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-400 transition-all appearance-none font-bold text-xs"
                    >
                      <option value="">Warehouse/Bin...</option>
                      {locations.map(l => <option key={l.id} value={l.id}>{l.warehouseName} - {l.name}</option>)}
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="mt-10 pt-8 border-t border-slate-100 flex items-center justify-end gap-5">
            <button 
              type="button" 
              onClick={onClose}
              className="px-8 py-4 text-xs font-bold text-slate-400 hover:text-slate-600 transition-colors uppercase tracking-widest"
            >
              Discard Changes
            </button>
            <button 
              type="submit"
              disabled={isLoading}
              className="px-12 py-4 bg-indigo-600 text-white rounded-2xl font-bold flex items-center gap-3 hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 disabled:opacity-50 uppercase tracking-[0.15em] text-xs"
            >
              {isLoading ? <Loader2 size={18} className="animate-spin" /> : <>Finalize Product <Package size={18} /></>}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
