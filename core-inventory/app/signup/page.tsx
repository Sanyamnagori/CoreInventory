"use client"

import React, { useState } from 'react'
import Link from 'next/link'
import { Package, Eye, EyeOff, ArrowRight, CheckCircle, Clock } from 'lucide-react'

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    setLoading(true)

    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error || 'Signup failed')
        return
      }

      setSuccess(true)
    } catch (err) {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  // Show success state
  if (success) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 font-sans">
        <div className="w-full max-w-md text-center">
          <div className="bg-white border border-slate-200 rounded-3xl p-12 shadow-2xl shadow-indigo-100/50">
            <div className="size-20 mx-auto rounded-3xl bg-amber-50 flex items-center justify-center mb-10 shadow-inner border border-amber-100">
              <Clock size={40} className="text-amber-500" />
            </div>
            <h1 className="text-3xl font-black text-slate-900 mb-4 tracking-tight">Request Sent</h1>
            <p className="text-slate-500 mb-10 font-medium leading-relaxed italic">
              Your account is <span className="text-amber-600 font-black uppercase tracking-widest text-xs">pending approval</span> by the Manager. 
              You will receive access once verified.
            </p>
            <Link
              href="/login"
              className="inline-flex items-center gap-3 px-10 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-2xl transition-all shadow-xl shadow-indigo-200 uppercase tracking-widest text-sm"
            >
              Back to Login <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 font-sans">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex items-center justify-center gap-3 mb-10">
          <div className="p-2 bg-indigo-600 rounded-2xl shadow-lg shadow-indigo-200">
            <Package size={26} className="text-white" />
          </div>
          <span className="text-2xl font-black text-slate-900 tracking-tighter uppercase">Core<span className="text-indigo-600">Inv</span></span>
        </div>

        {/* Card */}
        <div className="bg-white border border-slate-200 rounded-3xl p-10 shadow-2xl shadow-indigo-100/50">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">Staff Registration</h1>
            <p className="text-sm text-slate-500 mt-2 font-medium">Request access to the inventory system</p>
          </div>

          {/* Info banner */}
          <div className="mb-6 p-4 bg-indigo-50 border border-indigo-100 rounded-2xl text-[10px] text-indigo-700 font-black uppercase tracking-widest flex items-start gap-3">
            <CheckCircle size={18} className="shrink-0 text-indigo-600" />
            <span className="leading-relaxed">After signup, your account will need to be <span className="text-indigo-900">approved by the Manager</span> before you can log in.</span>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-rose-50 border border-rose-100 rounded-2xl text-sm text-rose-600 font-bold flex items-center gap-2">
              <span className="size-1.5 bg-rose-600 rounded-full animate-pulse" />
              {error}
            </div>
          )}

          <form onSubmit={handleSignup} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@coreinv.com"
                required
                className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all font-medium shadow-sm"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min 6 characters"
                  required
                  className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all font-medium shadow-sm pr-14"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-indigo-600 transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Confirm Password</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all font-medium shadow-sm"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-2xl transition-all shadow-xl shadow-indigo-200 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-widest text-sm active:scale-[0.98]"
            >
              {loading ? (
                <div className="size-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>Request Access <ArrowRight size={20} /></>
              )}
            </button>
          </form>

          <div className="mt-8 text-center text-xs text-slate-400 font-bold uppercase tracking-widest">
            Member?{' '}
            <Link href="/login" className="text-indigo-600 hover:text-indigo-700 transition-colors">
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
