import { createServerSupabaseClient } from '@/lib/supabase-server'
import { redirect } from 'next/navigation'
import IntegrateClient from './IntegrateClient'

export default async function IntegratePage() {
  const supabase = await createServerSupabaseClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth')

  const { data: products } = await supabase
    .from('products')
    .select('*, cancel_flows(id, active)')
    .eq('user_id', user.id)

  return <IntegrateClient products={products || []} appUrl={process.env.NEXT_PUBLIC_APP_URL || ''} />
}
