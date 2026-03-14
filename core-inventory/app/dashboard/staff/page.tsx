import { getUsers } from "@/lib/actions/staff"
import { Users as UsersIcon, ShieldAlert, CheckCircle2 } from "lucide-react"
import { StaffTable } from "@/components/ui/StaffTable"

export default async function StaffManagementPage() {
  const users = await getUsers()

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Staff Management</h1>
          <p className="text-sm text-slate-500 mt-1">Manage user roles and access permissions.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
            <UsersIcon size={24} />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-500 uppercase tracking-wider">Total Staff</p>
            <p className="text-3xl font-black text-slate-900 tracking-tight">{users.length}</p>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4">
          <div className="p-3 bg-rose-50 text-rose-600 rounded-xl">
            <ShieldAlert size={24} />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-500 uppercase tracking-wider">Managers</p>
            <p className="text-3xl font-black text-slate-900 tracking-tight">
              {users.filter((u: any) => u.role === 'MANAGER').length}
            </p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
            <CheckCircle2 size={24} />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-500 uppercase tracking-wider">Active Staff</p>
            <p className="text-3xl font-black text-slate-900 tracking-tight">
               {users.filter((u: any) => u.role === 'STAFF').length}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <StaffTable initialUsers={users} />
      </div>
    </div>
  )
}
