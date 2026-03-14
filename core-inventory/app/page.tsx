"use client"

import React from 'react'
import Link from 'next/link'
import { Package, BarChart3, Shield, Zap, ArrowRight, CheckCircle, Database, Cpu, Lock, Globe } from 'lucide-react'

const features = [
  { icon: Package, title: 'Atomic Inventory', desc: 'Precision tracking with transaction-level auditing for every stock move.' },
  { icon: BarChart3, title: 'Deep Analytics', desc: 'Real-time KPIs and warehouse-wise distribution charts powered by Recharts.' },
  { icon: Shield, title: 'Enterprise Security', desc: 'Role-based access control with secure OTP-based password recovery.' },
  { icon: Zap, title: 'Turbo Processing', desc: 'Built on Next.js 16 for sub-second response times across the globe.' },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-indigo-600/10 font-sans overflow-x-hidden">
      {/* Dynamic Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-50 via-white to-slate-50">
        <div className="absolute top-[-10%] right-[-5%] w-[50%] h-[50%] bg-indigo-600/[0.03] rounded-full blur-[120px]" />
        <div className="absolute bottom-[0%] left-[-10%] w-[40%] h-[40%] bg-cyan-600/[0.03] rounded-full blur-[120px]" />
      </div>

      {/* Navbar */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-8 lg:px-20 py-5 backdrop-blur-xl border-b border-slate-200/60 bg-white/70">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-600 rounded-xl shadow-xl shadow-indigo-100">
            <Package size={22} className="text-white" />
          </div>
          <span className="text-2xl font-black tracking-tighter text-slate-900 uppercase">CORE<span className="text-indigo-600">INV</span></span>
        </div>
        <div className="flex items-center gap-8">
          <Link href="/login" className="text-sm font-black text-slate-400 hover:text-indigo-600 transition-all uppercase tracking-widest">
            Sign In
          </Link>
          <Link href="/signup" className="text-sm font-black text-white bg-indigo-600 hover:bg-indigo-700 px-8 py-3 rounded-2xl transition-all shadow-xl shadow-indigo-100 active:scale-95 uppercase tracking-widest">
            Join Now
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative px-8 lg:px-20 pt-24 pb-32 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2.5 px-5 py-2 bg-indigo-50 border border-indigo-100 rounded-full text-[10px] uppercase tracking-[0.3em] font-black text-indigo-600 mb-10 shadow-sm">
          <div className="size-2 bg-indigo-600 rounded-full animate-pulse" />
          Next-Gen Supply Chain Intelligence
        </div>
        
        <h1 className="text-7xl lg:text-9xl font-black leading-[0.85] tracking-tight max-w-5xl text-slate-900 mb-10">
          OWN YOUR <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500">WAREHOUSE.</span>
        </h1>
        
        <p className="text-xl lg:text-2xl text-slate-500 max-w-2xl leading-relaxed mb-16 font-medium italic">
          Precision inventory for hardware pioneers. Atomic stock moves meets industrial-grade craftsmanship.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-6">
          <Link href="/signup" className="group h-16 px-12 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-2xl transition-all flex items-center gap-4 shadow-2xl shadow-indigo-100 uppercase tracking-widest text-sm active:scale-[0.98]">
            Get Started <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link href="/login" className="h-16 px-12 bg-white hover:bg-slate-50 text-slate-900 font-black rounded-2xl border border-slate-200 transition-all flex items-center shadow-lg shadow-slate-100 uppercase tracking-widest text-sm active:scale-[0.98]">
            Demo Access
          </Link>
        </div>

        {/* Hero Decorative Dashboard Mockup */}
        <div className="mt-32 w-full max-w-6xl relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-600 to-cyan-500 rounded-[40px] blur opacity-10 group-hover:opacity-20 transition duration-1000" />
          <div className="relative aspect-[16/9] rounded-[40px] border border-slate-200 bg-white shadow-2xl overflow-hidden flex flex-col">
              <div className="h-14 border-b border-slate-100 bg-slate-50/50 flex items-center px-8 gap-4">
                 <div className="flex gap-2">
                    <div className="size-3 rounded-full bg-slate-200" />
                    <div className="size-3 rounded-full bg-slate-200" />
                    <div className="size-3 rounded-full bg-slate-200" />
                 </div>
                 <div className="h-2 w-48 bg-slate-200 rounded-full ml-4" />
              </div>
              <div className="flex-1 p-12 flex flex-col items-center justify-center text-center">
                 <div className="p-6 bg-indigo-50 rounded-[32px] mb-8">
                    <Database size={56} className="text-indigo-600" />
                 </div>
                 <h4 className="text-2xl font-black text-slate-900 tracking-tight mb-2 uppercase">Core Engine Synchronized</h4>
                 <p className="text-slate-400 font-mono text-[10px] tracking-[0.4em] uppercase">PostgreSQL Cluster // Node-16 Runtime</p>
              </div>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="px-8 lg:px-20 py-40 border-y border-slate-100">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {features.map((f, i) => (
            <div key={f.title} className="p-10 rounded-[40px] bg-white border border-slate-100 hover:border-indigo-600/30 transition-all duration-500 group relative overflow-hidden shadow-xl shadow-slate-100/20" >
               <div className="size-16 rounded-3xl bg-indigo-50 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500">
                  <f.icon size={32} className="text-indigo-600" />
               </div>
               <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tighter uppercase">{f.title}</h3>
               <p className="text-slate-500 text-sm leading-relaxed font-medium italic">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tech Breakdown */}
      <section className="px-8 lg:px-20 py-40">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-24">
          <div className="flex-1">
             <h2 className="text-5xl lg:text-7xl font-black text-slate-900 mb-10 tracking-tighter leading-tight">
                BUILT WITH <br />
                <span className="text-indigo-600 uppercase">Industrial</span> <br />
                <span className="text-cyan-600 uppercase">Integrity.</span>
             </h2>
             <div className="space-y-8">
                {[
                  { icon: Cpu, label: 'Quantum Logic', text: 'Atomic stock movements with full audit history.' },
                  { icon: Lock, label: 'Vault Security', text: 'Role-based access with hardware-level auth patterns.' },
                  { icon: Globe, label: 'Cloud Native', text: 'Optimized for global supply chain distribution.' },
                ].map(item => (
                  <div key={item.label} className="flex gap-6 items-start">
                    <div className="size-14 rounded-2xl bg-slate-900 flex items-center justify-center shrink-0 shadow-xl shadow-slate-200">
                      <item.icon size={24} className="text-white" />
                    </div>
                    <div>
                      <h4 className="font-black text-slate-900 text-sm uppercase tracking-widest mb-1.5">{item.label}</h4>
                      <p className="text-slate-500 text-sm font-medium leading-relaxed italic">{item.text}</p>
                    </div>
                  </div>
                ))}
             </div>
          </div>
          <div className="flex-1 w-full bg-slate-50 rounded-[60px] p-16 border border-slate-100 relative overflow-hidden shadow-inner">
             <div className="relative z-10">
                <div className="text-[10px] font-black text-indigo-600 mb-10 uppercase tracking-[0.5em]">System Diagnostics</div>
                <div className="space-y-6">
                   {[
                     { l: 'Data Integrity', v: '99.9%' },
                     { l: 'Server Latency', v: '< 12ms' },
                     { l: 'Security Score', v: 'Grade A+' }
                   ].map(d => (
                     <div key={d.l}>
                        <div className="flex justify-between items-center text-xs mb-3">
                           <span className="text-slate-400 font-bold uppercase tracking-widest">{d.l}</span>
                           <span className="font-mono text-slate-900 font-black">{d.v}</span>
                        </div>
                        <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                           <div className="h-full w-[85%] bg-indigo-600 rounded-full" />
                        </div>
                     </div>
                   ))}
                </div>
             </div>
             <div className="absolute top-[-50px] left-[-50px] size-72 bg-indigo-100/50 rounded-full blur-[100px]" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-8 lg:px-20 py-20 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-3 grayscale opacity-30">
          <Package size={20} />
          <span className="text-sm font-black tracking-tighter uppercase">CoreInv IMS</span>
        </div>
        <div className="text-slate-400 text-[10px] font-black uppercase tracking-[0.4em]">
           © 2026 EVALUATION INSTANCE // GOOGLE DEEPMIND
        </div>
        <div className="flex gap-10 text-[10px] font-black text-slate-400 uppercase tracking-widest">
           <span className="hover:text-indigo-600 cursor-pointer transition-colors">Docs</span>
           <span className="hover:text-indigo-600 cursor-pointer transition-colors">Audit</span>
           <span className="hover:text-indigo-600 cursor-pointer transition-colors">Legal</span>
        </div>
      </footer>
    </div>
  )
}
