import { createServerSupabaseClient } from '@/lib/supabase-server'
import { redirect } from 'next/navigation'
import FlowsClient from './FlowsClient'

export default async function FlowsPage() {
  const supabase = await createServerSupabaseClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth')

  const { data: products } = await supabase
    .from('products')
    .select('*, cancel_flows(*)')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  return <FlowsClient products={products || []} userId={user.id} />
}
