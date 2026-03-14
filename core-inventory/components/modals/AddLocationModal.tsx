"use client"

import React, { useState } from 'react'
import { X, Loader2 } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { createLocation } from '@/lib/actions/settings'

const LocationSchema = z.object({
  name: z.string().min(1, "Location name is required"),
  shortCode: z.string().min(1, "Short code is required"),
  warehouseId: z.string().min(1, "Warehouse selection is required"),
})

type LocationFormValues = z.infer<typeof LocationSchema>

export function AddLocationModal({ 
  isOpen, 
  onClose, 
  warehouses 
}: { 
  isOpen: boolean; 
  onClose: () => void;
  warehouses: any[];
}) {
  const [isLoading, setIsLoading] = useState(false)
  
  const { register, handleSubmit, reset, formState: { errors } } = useForm<LocationFormValues>({
    resolver: zodResolver(LocationSchema),
    defaultValues: { name: '', shortCode: '', warehouseId: '' }
  })

  if (!isOpen) return null

  const onSubmit = async (data: LocationFormValues) => {
    setIsLoading(true)
    try {
      const result = await createLocation(data)
      if (result.success) {
        reset()
        onClose()
      } else {
        alert(result.error || "Failed to create location")
      }
    } catch (err: any) {
      alert(err.message || "Something went wrong.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl shadow-rose-200/50 overflow-hidden border border-slate-200">
        <div className="flex items-center justify-between px-8 py-6 border-b border-slate-100 bg-slate-50/50">
          <div>
            <h2 className="text-xl font-display font-bold text-slate-900 tracking-tight">Add Location</h2>
            <p className="text-[10px] text-rose-600 font-bold uppercase tracking-widest mt-0.5">Define new storage spot</p>
          </div>
          <button type="button" onClick={onClose} className="p-2 hover:bg-slate-100 rounded-xl text-slate-400 transition-all border border-transparent hover:border-slate-200">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-8 space-y-6">
          <div className="space-y-4">
            
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Warehouse Parent</label>
              <select 
                {...register('warehouseId')}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-slate-50 text-slate-900 focus:outline-none focus:ring-4 focus:ring-rose-500/10 focus:border-rose-500 transition-all appearance-none font-semibold shadow-sm"
              >
                <option value="">Select a warehouse...</option>
                {warehouses.map(wh => (
                  <option key={wh.id} value={wh.id}>{wh.name} ({wh.shortCode})</option>
                ))}
              </select>
              {errors.warehouseId && <p className="text-[10px] font-bold text-rose-500 mt-1">{errors.warehouseId.message}</p>}
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Location Name</label>
              <input 
                {...register('name')}
                placeholder="e.g. Rack A-12"
                className="w-full px-5 py-3 border border-slate-200 rounded-xl bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-rose-500/10 focus:border-rose-500 transition-all font-medium shadow-sm"
              />
              {errors.name && <p className="text-[10px] font-bold text-rose-500 mt-1">{errors.name.message}</p>}
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Short Code</label>
              <input 
                {...register('shortCode')}
                placeholder="e.g. LOC-01"
                className="w-full px-5 py-3 border border-slate-200 rounded-xl bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-rose-500/10 focus:border-rose-500 transition-all uppercase font-mono font-bold shadow-sm"
              />
              {errors.shortCode && <p className="text-[10px] font-bold text-rose-500 mt-1">{errors.shortCode.message}</p>}
            </div>

          </div>

          <div className="flex items-center justify-end pt-4 gap-4">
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
              className="flex items-center justify-center gap-2 px-8 py-3.5 text-sm font-bold text-white bg-rose-600 rounded-2xl hover:bg-rose-700 transition-all shadow-xl shadow-rose-200 disabled:opacity-50 uppercase tracking-widest"
            >
              {isLoading && <Loader2 size={18} className="animate-spin" />}
              Save Location
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
