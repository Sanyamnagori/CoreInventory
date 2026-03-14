"use client"

import React from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { 
  LayoutDashboard, 
  Package, 
  ArrowDownLeft, 
  ArrowUpRight, 
  Repeat, 
  History, 
  Settings, 
  Users, 
  LogOut,
  ChevronRight,
  ClipboardList
} from 'lucide-react'
import { cn } from '@/lib/utils'

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Products', href: '/dashboard/products', icon: Package },
  { 
    name: 'Operations', 
    href: '/dashboard/operations', 
    icon: ClipboardList,
    children: [
      { name: 'Receipts', href: '/dashboard/operations', icon: ArrowDownLeft },
      { name: 'Deliveries', href: '/dashboard/operations', icon: ArrowUpRight },
      { name: 'Transfers', href: '/dashboard/operations', icon: Repeat },
      { name: 'Adjustments', href: '/dashboard/operations', icon: History },
    ]
  },
  { name: 'Move History', href: '/dashboard/history', icon: History },
  { name: 'Staff Management', href: '/dashboard/staff', icon: Users, managerOnly: true },
  { 
    name: 'Settings', 
    href: '/dashboard/settings', 
    icon: Settings,
    children: [
      { name: 'General', href: '/dashboard/settings', icon: Settings },
      { name: 'Locations', href: '/dashboard/settings/locations', icon: ClipboardList },
    ]
  },
]

export function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()

  const handleLogout = () => {
    localStorage.removeItem('user')
    router.push('/login')
  }

  // Get user info from localStorage
  const [user, setUser] = React.useState<any>(null)
  React.useEffect(() => {
    const stored = localStorage.getItem('user')
    if (stored) {
      try { setUser(JSON.parse(stored)) } catch {}
    }
  }, [])

  return (
    <div className="flex flex-col w-64 h-screen bg-slate-900 text-slate-300 border-r border-slate-800">
      <div className="flex items-center justify-center h-16 border-b border-slate-800">
        <span className="text-xl font-bold text-white tracking-wider flex items-center gap-2">
          <div className="p-1 bg-indigo-600 rounded">
            <Package size={20} />
          </div>
          CoreInventory
        </span>
      </div>
      
      {/* Role Badge */}
      {user && (
        <div className="px-4 pt-3">
          <span className={cn(
            "inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
            user.role === 'MANAGER' 
              ? "bg-indigo-500/20 text-indigo-400 border border-indigo-500/30" 
              : "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
          )}>
            {user.role === 'MANAGER' ? '👤 Manager' : '🧑‍🔧 Staff'}
          </span>
        </div>
      )}
      
      <div className="flex-1 overflow-y-auto pt-4">
        <nav className="px-3 space-y-1">
          {navigation
            .filter((item) => !(item as any).managerOnly || user?.role === 'MANAGER')
            .map((item) => (
            <div key={item.name}>
              {item.children ? (
                <div className="space-y-1">
                  <div className="flex items-center px-4 py-2 text-sm font-medium text-slate-400 uppercase tracking-wider">
                    {item.name}
                  </div>
                  {item.children.map((child) => {
                    const active = pathname === child.href
                    return (
                      <Link
                        key={child.name}
                        href={child.href}
                        className={cn(
                          "group flex items-center px-4 py-2 text-sm font-medium rounded-md transition-colors",
                          active 
                            ? "bg-indigo-600/10 text-indigo-400" 
                            : "hover:bg-slate-800 hover:text-white"
                        )}
                      >
                        <child.icon className={cn(
                          "mr-3 size-5",
                          active ? "text-indigo-400" : "text-slate-400 group-hover:text-white"
                        )} />
                        {child.name}
                      </Link>
                    )
                  })}
                </div>
              ) : (
                <Link
                  href={item.href}
                  className={cn(
                    "group flex items-center px-4 py-2 text-sm font-medium rounded-md transition-colors",
                    pathname === item.href 
                      ? "bg-indigo-600/10 text-indigo-400" 
                      : "hover:bg-slate-800 hover:text-white"
                  )}
                >
                  <item.icon className={cn(
                    "mr-3 size-5",
                    pathname === item.href ? "text-indigo-400" : "text-slate-400 group-hover:text-white"
                  )} />
                  {item.name}
                </Link>
              )}
            </div>
          ))}
        </nav>
      </div>

      <div className="p-4 border-t border-slate-800">
        <div className="flex items-center gap-3 px-2 py-3 bg-slate-800/50 rounded-lg">
          <div className={cn(
            "size-8 rounded-full flex items-center justify-center text-white font-bold",
            user?.role === 'MANAGER' ? "bg-indigo-500" : "bg-emerald-500"
          )}>
            {user?.email?.[0]?.toUpperCase() || 'U'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">{user?.email || 'User'}</p>
            <p className="text-xs text-slate-400 truncate">{user?.role || 'Staff'}</p>
          </div>
          <button onClick={handleLogout} className="text-slate-400 hover:text-white transition-colors">
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}
