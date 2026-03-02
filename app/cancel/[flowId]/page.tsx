import { createServiceClient } from '@/lib/supabase-server'
import { notFound } from 'next/navigation'
import CancelFlowClient from './CancelFlowClient'

export default async function CancelFlowPage({ params }: { params: Promise<{ flowId: string }> }) {
  const { flowId } = await params
  const supabase = createServiceClient()

  const { data: flow, error } = await supabase
    .from('cancel_flows')
    .select('*, products(name, avg_revenue_per_customer)')
    .eq('id', flowId)
    .eq('active', true)
    .single()

  if (error || !flow) return notFound()

  return <CancelFlowClient flow={flow} />
}
