import { Search, ArrowRight, ArrowDownLeft, ArrowUpRight, Repeat } from 'lucide-react'
import { cn } from '@/lib/utils'
import { getTransactions } from '@/lib/actions/history'
import PrintLedgerButton from '@/components/ui/PrintLedgerButton'

export default async function HistoryPage() {
  const transactions = await getTransactions()

  return (
    <div className="p-8 font-sans h-full flex flex-col bg-slate-50 text-slate-900 overflow-y-auto">
      {/* Print Only Header */}
      <div className="hidden print:block mb-10 border-b-2 border-indigo-600 pb-6">
        <h1 className="text-4xl font-display font-bold uppercase tracking-tight text-slate-900">Inventory Ledger</h1>
        <p className="text-slate-600 mt-2 italic font-mono text-sm">Report Generated: {new Date().toLocaleString()}</p>
      </div>

      <div className="flex items-center justify-between mb-8 no-print">
        <div>
          <h1 className="text-4xl font-display font-bold text-slate-900 tracking-tight">
            Move <span className="text-indigo-600">History</span>
          </h1>
          <p className="text-slate-500 text-sm mt-1 font-medium">Audit trail of all stock movements</p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400 group-focus-within:text-indigo-600" />
            <input 
              type="text" 
              placeholder="Filter by ref..." 
              className="w-48 lg:w-64 pl-9 pr-4 py-2 bg-white border border-slate-200 text-slate-900 placeholder:text-slate-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium text-sm shadow-sm"
            />
          </div>
          <PrintLedgerButton />
        </div>
      </div>

      <div className="flex-1 rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden flex flex-col">
        <div className="overflow-x-auto overflow-y-auto custom-scrollbar">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-indigo-50 text-[10px] font-bold text-indigo-700 uppercase tracking-[0.2em] sticky top-0 z-10">
                <th className="px-6 py-4 w-12 text-center">Flow</th>
                <th className="px-6 py-4">Reference</th>
                <th className="px-6 py-4">From</th>
                <th className="px-6 py-4">To</th>
                <th className="px-6 py-4">Contact</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {transactions.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-8 py-20 text-center text-slate-400 font-bold text-sm uppercase tracking-widest italic">No move history found</td>
                </tr>
              ) : transactions.map((tx: any) => {
                const isReceipt = tx.document.type === 'RECEIPT'
                const isDelivery = tx.document.type === 'DELIVERY'
                const isTransfer = tx.document.type === 'INTERNAL'

                return (
                  <tr key={tx.id} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-6 py-4 text-center">
                      <div className={cn(
                        "w-8 h-8 rounded-lg flex items-center justify-center mx-auto",
                        isReceipt ? "bg-emerald-50 text-emerald-600 border border-emerald-100" :
                        isDelivery ? "bg-rose-50 text-rose-600 border border-rose-100" :
                        isTransfer ? "bg-indigo-50 text-indigo-600 border border-indigo-100" :
                        "bg-amber-50 text-amber-600 border border-amber-100"
                      )}>
                        {isReceipt && <ArrowDownLeft size={16} />}
                        {isDelivery && <ArrowUpRight size={16} />}
                        {isTransfer && <Repeat size={16} />}
                        {!isReceipt && !isDelivery && !isTransfer && <ArrowRight size={16} />}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-slate-900 font-mono text-xs font-bold tracking-tighter">
                        {tx.document.reference || tx.id.split('-')[0].toUpperCase()}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="text-slate-700 font-bold text-xs">{tx.fromLocation?.name || (isReceipt ? 'EXTERNAL VENDOR' : '-')}</span>
                        {tx.fromLocation?.warehouseName && <span className="text-[10px] text-slate-400 font-bold uppercase">{tx.fromLocation.warehouseName}</span>}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="text-slate-700 font-bold text-xs">{tx.toLocation?.name || (isDelivery ? 'CUSTOMER SHIP' : '-')}</span>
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
      </div>
    </div>
  )
}
