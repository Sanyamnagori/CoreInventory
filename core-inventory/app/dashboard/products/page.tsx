"use client"

import React, { useEffect, useState } from 'react'
import { Search } from 'lucide-react'
import { getProducts } from '@/lib/actions/product'

export default function StockPage() {
  const [products, setProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  const fetchProducts = async () => {
    setLoading(true)
    const data = await getProducts()
    setProducts(data)
    setLoading(false)
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.sku.toLowerCase().includes(search.toLowerCase())
  )

  // Grouping logic for Warehouse-wise breakdown
  const warehouseGroups: Record<string, { name: string, products: any[] }> = {}
  
  filteredProducts.forEach(product => {
    if (product.stock && product.stock.length > 0) {
      product.stock.forEach((s: any) => {
        const warehouseId = s.location.warehouseId || 'unassigned'
        const warehouseName = s.location.warehouse?.name || s.location.warehouseName || 'General Stock'
        
        if (!warehouseGroups[warehouseId]) {
          warehouseGroups[warehouseId] = { name: warehouseName, products: [] }
        }
        
        warehouseGroups[warehouseId].products.push({
          ...product,
          locationName: s.location.name,
          warehouseQuantity: s.quantity
        })
      })
    }
  })

  return (
    <div className="p-8 font-sans h-full flex flex-col bg-slate-50 text-slate-900 overflow-y-auto custom-scrollbar">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-4xl font-display font-bold text-slate-900 tracking-tight">
            Inventory <span className="text-indigo-600">Stock</span>
          </h1>
          <p className="text-slate-500 text-sm mt-1">Real-time assets across all facilities</p>
        </div>
        
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-slate-400 group-focus-within:text-indigo-600 transition-colors" />
          <input 
            type="text" 
            placeholder="Search items or codes..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-64 lg:w-80 pl-11 pr-4 py-3 bg-white border border-slate-200 text-slate-900 placeholder:text-slate-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium shadow-sm"
          />
        </div>
      </div>

      <div className="space-y-12">
        {loading ? (
          <div className="flex items-center justify-center p-20">
            <div className="flex flex-col items-center gap-4">
              <div className="w-12 h-12 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
              <p className="text-indigo-600 font-bold text-[10px] uppercase tracking-[0.2em]">Synchronizing Ledger...</p>
            </div>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-20 border-2 border-dashed border-slate-200 rounded-3xl bg-white/50">
             <p className="text-slate-400 font-bold text-sm uppercase tracking-widest text-center">No inventory records found</p>
          </div>
        ) : (
          Object.entries(warehouseGroups).map(([id, group]) => (
            <div key={id} className="space-y-4">
              <div className="flex items-center gap-3 px-2">
                <div className="h-6 w-1.5 bg-indigo-600 rounded-full shadow-sm"></div>
                <h2 className="text-xl font-display font-bold text-slate-800 uppercase tracking-wider">{group.name}</h2>
              </div>
              
              <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-indigo-50 text-[10px] font-bold text-indigo-700 uppercase tracking-[0.2em]">
                      <th className="px-8 py-4">Item Details</th>
                      <th className="px-8 py-4">UOM</th>
                      <th className="px-8 py-4">Specific Location</th>
                      <th className="px-8 py-4 text-right">Available Qty</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {group.products.map((item, idx) => (
                      <tr key={`${item.id}-${idx}`} className="hover:bg-slate-50 transition-colors group">
                        <td className="px-8 py-5">
                          <div>
                            <p className="text-slate-900 font-semibold group-hover:text-indigo-600 transition-colors">{item.name}</p>
                            <p className="text-[10px] font-mono text-slate-400 uppercase tracking-tighter font-bold">{item.sku}</p>
                          </div>
                        </td>
                        <td className="px-8 py-5">
                          <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md uppercase border border-indigo-100">{item.uom}</span>
                        </td>
                        <td className="px-8 py-5 text-slate-500 font-medium italic text-sm">
                          {item.locationName}
                        </td>
                        <td className="px-8 py-5 text-right">
                          <span className="font-display font-black text-lg text-slate-900">{item.warehouseQuantity}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="mt-12 py-8 border-t border-slate-200 flex items-center justify-between">
        <p className="text-slate-400 text-xs italic font-medium">
          * Totals reflected above are based on last synchronized ledger state.
        </p>
        <div className="flex gap-4">
           {/* Placeholder for future export/sync actions */}
        </div>
      </div>
    </div>
  )
}

