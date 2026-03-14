"use client"

import React, { useEffect, useState } from 'react'
import { Plus, Search, Package, MoreVertical, Edit2, Trash2, IndianRupee, Tag, BarChart3, ChevronRight } from 'lucide-react'
import { getProducts } from '@/lib/actions/product'
import { AddProductModal } from '@/components/modals/AddProductModal'
import { cn } from '@/lib/utils'

import Link from 'next/link'

export default function SettingsProductsPage() {
  const [products, setProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)

  const fetchProducts = async () => {
    setLoading(true)
    try {
      const data = await getProducts()
      setProducts(data)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.sku.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="p-10 font-sans h-full flex flex-col bg-slate-50 text-slate-900 overflow-y-auto custom-scrollbar">
      
      {/* Settings Navigation */}
      <div className="flex gap-8 mb-8 border-b border-slate-200">
        <Link 
          href="/dashboard/settings/locations"
          className="pb-4 text-xs font-black uppercase tracking-[0.2em] border-b-2 border-transparent text-slate-400 hover:text-slate-600 transition-all"
        >
          Facilities & Locations
        </Link>
        <Link 
          href="/dashboard/settings/products"
          className="pb-4 text-xs font-black uppercase tracking-[0.2em] border-b-2 border-indigo-600 text-indigo-600 transition-all"
        >
          Product Master
        </Link>
      </div>

      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-6">
        <span>Settings</span>
        <ChevronRight size={12} />
        <span className="text-indigo-600">Product Management</span>
      </div>

      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-4xl font-display font-black text-slate-900 tracking-tight">
            Asset <span className="text-indigo-600">Master</span>
          </h1>
          <p className="text-slate-500 text-sm mt-1 font-medium italic">Configure and manage your inventory definitions</p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-slate-400 group-focus-within:text-indigo-600 transition-colors" />
            <input 
              type="text" 
              placeholder="Filter products..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-72 pl-11 pr-4 py-3.5 bg-white border border-slate-200 text-slate-900 placeholder:text-slate-400 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-500 transition-all font-medium shadow-sm"
            />
          </div>
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-2 px-8 py-3.5 text-xs font-black text-white bg-indigo-600 rounded-2xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200 uppercase tracking-widest"
          >
            <Plus size={18} /> New Product
          </button>
        </div>
      </div>

      <div className="flex-1">
        {loading ? (
          <div className="flex items-center justify-center p-32">
            <div className="flex flex-col items-center gap-6">
              <div className="w-16 h-16 border-4 border-indigo-50 border-t-indigo-600 rounded-full animate-spin shadow-inner"></div>
              <p className="text-indigo-600 font-bold text-[10px] uppercase tracking-[0.4em] animate-pulse">Accessing Data Bank...</p>
            </div>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-24 border-2 border-dashed border-slate-200 rounded-[3rem] bg-white/50 text-center">
             <div className="size-20 bg-slate-100 rounded-3xl flex items-center justify-center text-slate-300 mb-6">
                <Package size={40} />
             </div>
             <p className="text-slate-400 font-black text-sm uppercase tracking-[0.2em]">No products registered</p>
             <button onClick={() => setIsAddModalOpen(true)} className="mt-4 text-indigo-600 font-bold text-xs hover:underline decoration-2 underline-offset-4">Initialize first product master record</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <div key={product.id} className="group bg-white rounded-[2rem] border border-slate-200 p-8 hover:shadow-2xl hover:shadow-indigo-100 hover:border-indigo-200 transition-all duration-500 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-50/50 -mr-12 -mt-12 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
                
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-6">
                    <div className="size-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300 shadow-sm border border-indigo-100 group-hover:border-indigo-600">
                      <Package size={24} />
                    </div>
                    <button className="p-2 text-slate-300 hover:text-slate-600 transition-colors">
                      <MoreVertical size={20} />
                    </button>
                  </div>

                  <div className="space-y-1 mb-6">
                    <h3 className="text-xl font-display font-black text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-1">{product.name}</h3>
                    <p className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-tighter">{product.sku}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 group-hover:bg-white transition-colors">
                      <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest mb-1 flex items-center gap-1">
                        <Tag size={10} className="text-emerald-500" /> Price
                      </p>
                      <p className="text-lg font-display font-black text-slate-800 flex items-center gap-0.5">
                        <IndianRupee size={16} className="text-slate-400" />
                        {product.price.toLocaleString()}
                      </p>
                    </div>
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 group-hover:bg-white transition-colors">
                      <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest mb-1 flex items-center gap-1">
                        <BarChart3 size={10} className="text-amber-500" /> Min. Stock
                      </p>
                      <p className="text-lg font-display font-black text-slate-800">{product.reorderLevel}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-lg uppercase border border-indigo-100">
                      {product.category?.name || 'Uncategorized'}
                    </span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      {product.uom}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <AddProductModal 
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSuccess={fetchProducts}
      />
    </div>
  )
}
