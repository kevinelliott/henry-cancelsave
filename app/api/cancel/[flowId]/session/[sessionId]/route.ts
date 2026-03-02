import { createServiceClient } from '@/lib/supabase-server'
import { NextResponse } from 'next/server'

export async function PATCH(req: Request, { params }: { params: Promise<{ flowId: string; sessionId: string }> }) {
  const { sessionId } = await params
  const body = await req.json()
  const supabase = createServiceClient()
  const { data, error } = await supabase
    .from('cancel_sessions')
    .update({
      reason: body.reason,
      offer_shown: body.offer_shown,
      offer_accepted: body.offer_accepted,
      outcome: body.outcome,
    })
    .eq('id', sessionId)
    .select()
    .single()
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data)
}
