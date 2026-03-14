"use client"

import React, { useState } from 'react'
import { CheckCircle, XCircle, ShieldAlert } from 'lucide-react'
import { updateUserRole, toggleUserApproval } from '@/lib/actions/staff'
import { Role } from '@prisma/client'

export function StaffTable({ initialUsers }: { initialUsers: any[] }) {
  const [users, setUsers] = useState(initialUsers)
  const [loading, setLoading] = useState<string | null>(null)

  const handleRoleChange = async (userId: string, newRole: Role) => {
    setLoading(userId)
    try {
      const res = await updateUserRole(userId, newRole)
      if (res.success && res.user) {
        setUsers(users.map(u => u.id === userId ? { ...u, role: res.user!.role } : u))
      }
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(null)
    }
  }

  const handleApproval = async (userId: string, approved: boolean) => {
    setLoading(userId)
    try {
      const res = await toggleUserApproval(userId, approved)
      if (res.success && res.user) {
        if (!approved) {
          // If revoked or rejected, remove from list immediately
          setUsers(users.filter(u => u.id !== userId))
        } else {
          // If approved, update status to active
          setUsers(users.map(u => u.id === userId ? { ...u, approved: res.user!.approved } : u))
        }
      }
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(null)
    }
  }

  return (
    <table className="w-full text-left">
      <thead className="bg-slate-50 border-b border-slate-100 uppercase tracking-widest text-[11px] font-bold text-slate-500">
        <tr>
          <th className="px-6 py-4">Staff Member</th>
          <th className="px-6 py-4">Status</th>
          <th className="px-6 py-4">Role</th>
          <th className="px-6 py-4 text-right">Actions</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-100">
        {users.map((user) => (
          <tr key={user.id} className="hover:bg-slate-50/50 transition-colors group">
            <td className="px-6 py-5">
              <div className="flex items-center gap-4">
                <div className="size-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 font-black text-lg shadow-sm border border-indigo-100">
                  {user.email[0].toUpperCase()}
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">{user.email}</p>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">ID: {user.id.slice(0,8)}</p>
                </div>
              </div>
            </td>
            <td className="px-6 py-5">
              {user.approved ? (
                <span className="inline-flex items-center px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-[0.15em] bg-emerald-50 text-emerald-600 border border-emerald-100">
                  <CheckCircle size={14} className="mr-2" /> Active Access
                </span>
              ) : (
                <span className="inline-flex items-center px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-[0.15em] bg-amber-50 text-amber-600 border border-amber-100">
                  <ShieldAlert size={14} className="mr-2" /> Pending Verification
                </span>
              )}
            </td>
            <td className="px-6 py-5">
              <select
                value={user.role}
                onChange={(e) => handleRoleChange(user.id, e.target.value as Role)}
                disabled={loading === user.id}
                className="text-[10px] font-black uppercase tracking-widest bg-slate-100 text-slate-700 px-4 py-2 rounded-xl border-2 border-transparent focus:border-indigo-500 focus:ring-0 appearance-none min-w-[160px] transition-all cursor-pointer hover:bg-slate-200"
              >
                <option value="STAFF">Warehouse Staff</option>
                <option value="MANAGER">Inventory Manager</option>
                <option value="ADMIN">Administrator</option>
              </select>
            </td>
            <td className="px-6 py-5 text-right">
              {user.approved ? (
                <button
                  onClick={() => handleApproval(user.id, false)}
                  disabled={loading === user.id}
                  className="px-4 py-2 text-[10px] font-black text-rose-600 hover:bg-rose-50 border border-rose-100 rounded-xl transition-all disabled:opacity-50 uppercase tracking-widest"
                >
                  Revoke
                </button>
              ) : (
                <div className="flex items-center justify-end gap-3">
                  <button
                    onClick={() => handleApproval(user.id, true)}
                    disabled={loading === user.id}
                    className="px-4 py-2 text-[10px] font-black text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-all disabled:opacity-50 shadow-lg shadow-emerald-100 uppercase tracking-widest"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => handleApproval(user.id, false)}
                    disabled={loading === user.id}
                    className="px-4 py-2 text-[10px] font-black text-slate-400 hover:bg-rose-50 hover:text-rose-600 border border-slate-200 hover:border-rose-100 rounded-xl transition-all disabled:opacity-50 uppercase tracking-widest"
                  >
                    Reject
                  </button>
                </div>
              )}
            </td>
          </tr>
        ))}
        {users.length === 0 && (
          <tr>
            <td colSpan={4} className="px-6 py-12 text-center text-sm text-slate-500">
              No staff members found.
            </td>
          </tr>
        )}
      </tbody>
    </table>
  )
}
