import { getDashboardStats } from '@/lib/actions/dashboard'
import Link from 'next/link'
import StockDistributionChart from '@/components/charts/StockDistributionChart'

export default async function DashboardPage() {
  const { receiptMetrics, deliveryMetrics, chartData } = await getDashboardStats()

  return (
    <div className="p-8 font-sans h-full flex flex-col gap-8 bg-slate-50/50">
      <div className="">
        <h1 className="text-3xl font-display font-light text-slate-900 tracking-tight">
          System Overview
        </h1>
        <p className="text-indigo-600/60 text-sm mt-1 uppercase tracking-widest font-bold">Live Supply Chain Metrics</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Receipt Card */}
        <div className="relative p-8 rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden group hover:border-indigo-200 transition-all duration-300">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          <h2 className="text-2xl font-display font-bold text-indigo-600 mb-8 tracking-tight uppercase">
            Receipts
          </h2>
          
          <div className="flex items-center justify-between relative z-10">
            <Link href="/dashboard/operations" className="inline-block px-6 py-3 rounded-full border border-indigo-100 text-indigo-700 bg-indigo-50 hover:bg-indigo-100 hover:border-indigo-200 transition-all font-bold text-sm tracking-wide">
              {receiptMetrics?.total || 0} ITEMS PENDING
            </Link>

            <div className="space-y-2 text-right">
              {receiptMetrics?.late > 0 && (
                <p className="text-amber-600 tracking-wide text-xs font-bold uppercase">
                  {receiptMetrics.late} LATE
                </p>
              )}
              {receiptMetrics?.waiting > 0 && (
                <p className="text-slate-400 tracking-wide text-xs font-bold uppercase">
                  {receiptMetrics.waiting} WAITING
                </p>
              )}
              <p className="text-slate-300 tracking-wide text-[10px] font-mono uppercase font-bold">
                {receiptMetrics?.operations || 0} TOTAL OPS
              </p>
            </div>
          </div>
        </div>

        {/* Delivery Card */}
        <div className="relative p-8 rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden group hover:border-indigo-200 transition-all duration-300">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          <h2 className="text-2xl font-display font-bold text-indigo-600 mb-8 tracking-tight uppercase">
            Deliveries
          </h2>
          
          <div className="flex items-center justify-between relative z-10">
            <Link href="/dashboard/operations" className="inline-block px-6 py-3 rounded-full border border-indigo-100 text-indigo-700 bg-indigo-50 hover:bg-indigo-100 hover:border-indigo-200 transition-all font-bold text-sm tracking-wide">
              {deliveryMetrics?.total || 0} ITEMS DISPATCH
            </Link>

            <div className="space-y-2 text-right">
              {deliveryMetrics?.late > 0 && (
                <p className="text-amber-600 tracking-wide text-xs font-bold uppercase">
                  {deliveryMetrics.late} LATE
                </p>
              )}
              {deliveryMetrics?.waiting > 0 && (
                <p className="text-slate-400 tracking-wide text-xs font-bold uppercase">
                  {deliveryMetrics.waiting} WAITING
                </p>
              )}
              <p className="text-slate-300 tracking-wide text-[10px] font-mono uppercase font-bold">
                {deliveryMetrics?.operations || 0} TOTAL OPS
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Analytics Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 p-8 rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:border-indigo-100">
           <StockDistributionChart data={chartData} />
        </div>
        <div className="p-8 rounded-2xl border border-slate-100 bg-slate-50 flex flex-col justify-center gap-4">
           <div className="space-y-1">
             <h4 className="text-xs font-mono text-cyan-600 uppercase tracking-widest font-bold">System Health</h4>
             <p className="text-2xl font-display font-bold text-slate-800 tracking-tight">STABLE</p>
           </div>
           <div className="h-[1px] w-full bg-slate-200" />
           <div className="space-y-1">
             <h4 className="text-xs font-mono text-slate-400 uppercase tracking-widest font-bold">Active nodes</h4>
             <p className="text-xl font-display font-bold text-slate-600 uppercase">SV-HQ // EU-DIST</p>
           </div>
        </div>
      </div>
    </div>
  )
}

