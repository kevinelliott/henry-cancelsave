import { createServiceClient } from '@/lib/supabase-server'
import { NextResponse } from 'next/server'

export async function POST(req: Request, { params }: { params: Promise<{ flowId: string }> }) {
  const { flowId } = await params
  const body = await req.json()
  const supabase = createServiceClient()
  const { data, error } = await supabase
    .from('cancel_sessions')
    .insert({
      flow_id: flowId,
      reason: body.reason,
      customer_email: body.customer_email,
      metadata: body.metadata || {},
      outcome: 'pending',
    })
    .select()
    .single()
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data)
}
