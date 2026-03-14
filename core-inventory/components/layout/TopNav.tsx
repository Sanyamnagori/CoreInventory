"use client"

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { LogOut, Package } from 'lucide-react'
import { cn } from '@/lib/utils'

const mainNavigation = [
  { name: 'Dashboard', href: '/dashboard' },
  { name: 'Operations', href: '/dashboard/operations' },
  { name: 'Stock', href: '/dashboard/products' },
  { name: 'Move History', href: '/dashboard/history' },
  { name: 'Settings', href: '/dashboard/settings/locations' },
]

export function TopNav() {
  const pathname = usePathname()
  const router = useRouter()
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const stored = localStorage.getItem('user')
    if (stored) {
      try { setUser(JSON.parse(stored)) } catch {}
    }
  }, [])

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' })
    } catch (err) {
      console.error('Logout error:', err)
    }
    localStorage.removeItem('user')
    router.push('/login')
  }

  return (
    <div className="flex flex-col w-full bg-white border-b border-slate-200 font-sans shadow-sm">
      <div className="flex items-center justify-between px-6 h-14">
        {/* Navigation Links */}
        <nav className="flex items-center gap-6">
          {mainNavigation.map((item) => {
            const active = pathname === item.href || (pathname.startsWith(item.href) && item.href !== '/dashboard')
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "text-[13px] font-semibold transition-colors tracking-wide",
                  active ? "text-indigo-600" : "text-slate-500 hover:text-indigo-600"
                )}
              >
                {item.name}
              </Link>
            )
          })}
        </nav>

        {/* User / Logout */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className={cn(
              "size-7 rounded-lg flex items-center justify-center text-xs font-bold border shadow-sm",
              user?.role === 'MANAGER' 
                ? "bg-indigo-50 border-indigo-200 text-indigo-600" 
                : "bg-emerald-50 border-emerald-200 text-emerald-600"
            )}>
              {user?.email?.[0]?.toUpperCase() || 'U'}
            </div>
            {user?.role === 'MANAGER' && (
              <Link href="/dashboard/staff" className="text-[11px] uppercase tracking-wider font-bold text-indigo-500 hover:text-indigo-700">
                Staff
              </Link>
            )}
            <button 
              onClick={handleLogout} 
              className="ml-2 text-slate-400 hover:text-rose-500 transition-colors"
              title="Logout"
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
