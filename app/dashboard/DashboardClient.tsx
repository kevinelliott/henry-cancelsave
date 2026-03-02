'use client'

import { useMemo } from 'react'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { TrendingUp, Users, DollarSign, Target, ArrowRight } from 'lucide-react'
import Link from 'next/link'

interface Session {
  id: string
  flow_id: string
  reason: string
  offer_shown: string
  offer_accepted: boolean
  outcome: 'saved' | 'cancelled' | 'pending'
  customer_email: string
  created_at: string
}

interface Product {
  id: string
  name: string
  avg_revenue_per_customer: number
  cancel_flows: { id: string }[]
}

export default function DashboardClient({ sessions, products }: { sessions: Session[], products: Product[] }) {
  const stats = useMemo(() => {
    const total = sessions.length
    const saved = sessions.filter(s => s.outcome === 'saved').length
    const saveRate = total > 0 ? Math.round((saved / total) * 100) : 0
    const avgRevenue = products.reduce((a, p) => a + (p.avg_revenue_per_customer || 50), 0) / Math.max(products.length, 1)
    const retainedRevenue = saved * avgRevenue
    return { total, saved, saveRate, retainedRevenue }
  }, [sessions, products])

  // Last 30 days chart data
  const chartData = useMemo(() => {
    const days: Record<string, { attempts: number; saved: number }> = {}
    const now = new Date()
    for (let i = 29; i >= 0; i--) {
      const d = new Date(now)
      d.setDate(d.getDate() - i)
      const key = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
      days[key] = { attempts: 0, saved: 0 }
    }
    sessions.forEach(s => {
      const d = new Date(s.created_at)
      const key = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
      if (days[key]) {
        days[key].attempts++
        if (s.outcome === 'saved') days[key].saved++
      }
    })
    return Object.entries(days).map(([date, d]) => ({
      date,
      saveRate: d.attempts > 0 ? Math.round((d.saved / d.attempts) * 100) : 0,
      attempts: d.attempts,
    }))
  }, [sessions])

  // Reasons breakdown
  const reasonsData = useMemo(() => {
    const counts: Record<string, number> = {}
    sessions.forEach(s => {
      if (s.reason) counts[s.reason] = (counts[s.reason] || 0) + 1
    })
    return Object.entries(counts)
      .map(([reason, count]) => ({ reason: reason.slice(0, 20), count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6)
  }, [sessions])

  // Best offers
  const offersData = useMemo(() => {
    const shown: Record<string, { shown: number; accepted: number }> = {}
    sessions.filter(s => s.offer_shown).forEach(s => {
      if (!shown[s.offer_shown]) shown[s.offer_shown] = { shown: 0, accepted: 0 }
      shown[s.offer_shown].shown++
      if (s.offer_accepted) shown[s.offer_shown].accepted++
    })
    return Object.entries(shown)
      .map(([offer, d]) => ({
        offer: offer.slice(0, 25),
        convRate: d.shown > 0 ? Math.round((d.accepted / d.shown) * 100) : 0,
      }))
      .sort((a, b) => b.convRate - a.convRate)
      .slice(0, 5)
  }, [sessions])

  if (sessions.length === 0 && products.length === 0) {
    return (
      <div className="p-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600 mb-8">Welcome! Let's set up your first retention flow.</p>
        <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-8 text-center max-w-lg mx-auto">
          <div className="text-5xl mb-4">🚀</div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Create your first flow</h2>
          <p className="text-gray-600 mb-6">Build a cancellation flow in minutes and start saving customers automatically.</p>
          <Link href="/dashboard/flows" className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-indigo-700 transition inline-flex items-center gap-2">
            Create first flow <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Dashboard</h1>
      <p className="text-gray-600 mb-8">Your retention performance at a glance</p>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        {[
          { label: 'Total attempts', value: stats.total.toString(), icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Saved customers', value: stats.saved.toString(), icon: Target, color: 'text-green-600', bg: 'bg-green-50' },
          { label: 'Save rate', value: `${stats.saveRate}%`, icon: TrendingUp, color: 'text-indigo-600', bg: 'bg-indigo-50' },
          { label: 'Revenue retained', value: `$${Math.round(stats.retainedRevenue).toLocaleString()}`, icon: DollarSign, color: 'text-purple-600', bg: 'bg-purple-50' },
        ].map(({ label, value, icon: Icon, color, bg }) => (
          <div key={label} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center mb-4`}>
              <Icon className={`w-5 h-5 ${color}`} />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">{value}</div>
            <div className="text-sm text-gray-500">{label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-6 mb-6">
        {/* Save rate chart */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
          <h3 className="font-semibold text-gray-900 mb-4">Save rate over time (30 days)</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="date" tick={{ fontSize: 11 }} tickFormatter={v => v.split(' ')[1]} />
              <YAxis tick={{ fontSize: 11 }} unit="%" />
              <Tooltip formatter={(v: any) => [`${v}%`, 'Save rate']} />
              <Line type="monotone" dataKey="saveRate" stroke="#6366f1" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Cancellation reasons */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
          <h3 className="font-semibold text-gray-900 mb-4">Top cancellation reasons</h3>
          {reasonsData.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={reasonsData} layout="vertical">
                <XAxis type="number" tick={{ fontSize: 11 }} />
                <YAxis dataKey="reason" type="category" tick={{ fontSize: 11 }} width={100} />
                <Tooltip />
                <Bar dataKey="count" fill="#6366f1" radius={4} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-48 flex items-center justify-center text-gray-400 text-sm">
              No data yet — sessions will appear here
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Best offers */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
          <h3 className="font-semibold text-gray-900 mb-4">Best performing offers</h3>
          {offersData.length > 0 ? (
            <div className="space-y-3">
              {offersData.map((o, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="flex-1 text-sm text-gray-700">{o.offer}</div>
                  <div className="w-32 bg-gray-100 rounded-full h-2">
                    <div className="bg-indigo-600 h-2 rounded-full" style={{ width: `${o.convRate}%` }} />
                  </div>
                  <div className="text-sm font-medium text-gray-900 w-10 text-right">{o.convRate}%</div>
                </div>
              ))}
            </div>
          ) : (
            <div className="h-32 flex items-center justify-center text-gray-400 text-sm">
              Offer performance will appear here
            </div>
          )}
        </div>

        {/* Recent sessions */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
          <h3 className="font-semibold text-gray-900 mb-4">Recent attempts</h3>
          {sessions.length > 0 ? (
            <div className="space-y-2">
              {sessions.slice(0, 6).map(s => (
                <div key={s.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                  <div>
                    <div className="text-sm text-gray-700">{s.customer_email || 'Anonymous'}</div>
                    <div className="text-xs text-gray-400">{s.reason || 'No reason given'}</div>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${s.outcome === 'saved' ? 'bg-green-100 text-green-700' : s.outcome === 'cancelled' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-600'}`}>
                    {s.outcome}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="h-32 flex items-center justify-center text-gray-400 text-sm">
              No sessions yet
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
