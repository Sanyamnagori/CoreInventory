"use client"

import React, { useState, useEffect } from 'react'
import { getLocations, getWarehouses } from "@/lib/actions/settings"
import { AddLocationModal } from "@/components/modals/AddLocationModal"
import { AddWarehouseModal } from "@/components/modals/AddWarehouseModal"
import Link from 'next/link'

export default function SettingsLocationsPage() {
  const [isLocOpen, setIsLocOpen] = useState(false)
  const [isWhOpen, setIsWhOpen] = useState(false)
  
  const [locations, setLocations] = useState<any[]>([])
  const [warehouses, setWarehouses] = useState<any[]>([])

  const fetchAll = () => {
    getWarehouses().then(setWarehouses)
    getLocations().then(setLocations)
  }

  useEffect(() => {
    fetchAll()
  }, [isLocOpen, isWhOpen])

  return (
    <div className="p-10 font-sans h-full flex flex-col bg-slate-50 text-slate-900 overflow-y-auto custom-scrollbar">
      {/* Settings Navigation */}
      <div className="flex gap-8 mb-8 border-b border-slate-200">
        <Link 
          href="/dashboard/settings/locations"
          className="pb-4 text-xs font-black uppercase tracking-[0.2em] border-b-2 border-indigo-600 text-indigo-600 transition-all"
        >
          Facilities & Locations
        </Link>
        <Link 
          href="/dashboard/settings/products"
          className="pb-4 text-xs font-black uppercase tracking-[0.2em] border-b-2 border-transparent text-slate-400 hover:text-slate-600 transition-all"
        >
          Product Master
        </Link>
      </div>

      <div className="max-w-7xl space-y-8">
      <div>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">
          System Settings
        </h1>
        <p className="text-slate-500 mt-1 font-medium italic">Configure your warehouses and internal locations.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Warehouse Section */}
        <div className="rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50 overflow-hidden flex flex-col">
          <div className="p-8 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
            <div>
              <h2 className="text-xl font-bold text-slate-900 tracking-tight">
                Warehouses
              </h2>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">Primary Storage Facilities</p>
            </div>
            <button 
              onClick={() => setIsWhOpen(true)}
              className="px-4 py-2 text-[10px] tracking-widest uppercase bg-indigo-600 text-white rounded-xl font-black hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
            >
              + ADD NEW
            </button>
          </div>
          
          <div className="overflow-x-auto flex-1 p-8">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase tracking-widest text-[10px]">
                  <th className="pb-4">Name</th>
                  <th className="pb-4">Code</th>
                  <th className="pb-4">Address</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {warehouses.map(wh => (
                  <tr key={wh.id} className="hover:bg-slate-50 transition-colors group">
                    <td className="py-4 text-slate-700 font-bold">{wh.name}</td>
                    <td className="py-4">
                      <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-mono text-xs font-bold">{wh.shortCode}</span>
                    </td>
                    <td className="py-4 text-slate-500 text-sm font-medium">{wh.address || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {warehouses.length === 0 && (
              <div className="mt-8 text-center py-12 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                <p className="text-sm text-slate-400 font-bold uppercase tracking-widest italic">No warehouses configured</p>
              </div>
            )}
          </div>
        </div>

        {/* Location Section */}
        <div className="rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50 overflow-hidden flex flex-col">
          <div className="p-8 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
            <div>
              <h2 className="text-xl font-bold text-slate-900 tracking-tight">
                Internal Locations
              </h2>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">Specific Storage Spots</p>
            </div>
            <button 
              onClick={() => setIsLocOpen(true)}
              className="px-4 py-2 text-[10px] tracking-widest uppercase bg-indigo-600 text-white rounded-xl font-black hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
            >
              + ADD NEW
            </button>
          </div>
          
          <div className="overflow-x-auto flex-1 p-8">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase tracking-widest text-[10px]">
                  <th className="pb-4">Name</th>
                  <th className="pb-4">Code</th>
                  <th className="pb-4">Warehouse</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {locations.map(loc => (
                  <tr key={loc.id} className="hover:bg-slate-50 transition-colors group">
                    <td className="py-4 text-slate-700 font-bold">{loc.name}</td>
                    <td className="py-4">
                      <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-mono text-xs font-bold">{loc.shortCode || '-'}</span>
                    </td>
                    <td className="py-4">
                       <span className="text-indigo-600 font-bold text-sm tracking-tight">{loc.warehouse?.name || loc.warehouseName}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {locations.length === 0 && (
              <div className="mt-8 text-center py-12 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                <p className="text-sm text-slate-400 font-bold uppercase tracking-widest italic">No locations configured</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <AddWarehouseModal isOpen={isWhOpen} onClose={() => setIsWhOpen(false)} />
      <AddLocationModal 
        isOpen={isLocOpen} 
        onClose={() => setIsLocOpen(false)} 
        warehouses={warehouses}
      />
      </div>
    </div>
  )
}
