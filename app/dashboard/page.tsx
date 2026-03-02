import { createServerSupabaseClient } from '@/lib/supabase-server'
import { redirect } from 'next/navigation'
import DashboardClient from './DashboardClient'

export default async function DashboardPage() {
  const supabase = await createServerSupabaseClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth')

  // Fetch products
  const { data: products } = await supabase
    .from('products')
    .select('*, cancel_flows(id)')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  // Get all flow IDs for this user
  const flowIds = (products || []).flatMap((p: any) => p.cancel_flows?.map((f: any) => f.id) || [])

  let sessions: any[] = []
  if (flowIds.length > 0) {
    const { data } = await supabase
      .from('cancel_sessions')
      .select('*')
      .in('flow_id', flowIds)
      .order('created_at', { ascending: false })
    sessions = data || []
  }

  return <DashboardClient sessions={sessions} products={products || []} />
}
