"use client"

import { Printer } from 'lucide-react'

export default function PrintLedgerButton() {
  return (
    <button 
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 px-4 py-2 bg-rose-500 hover:bg-rose-600 text-white font-medium rounded transition-all shadow-lg shadow-rose-500/20 active:scale-95 no-print"
    >
      <Printer size={16} />
      Export PDF / Print
    </button>
  )
}
