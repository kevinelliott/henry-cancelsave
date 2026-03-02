import { createServiceClient } from '@/lib/supabase-server'
import { NextResponse } from 'next/server'

export async function GET(_req: Request, { params }: { params: Promise<{ flowId: string }> }) {
  const { flowId } = await params
  const supabase = createServiceClient()
  const { data, error } = await supabase
    .from('cancel_flows')
    .select('id, brand_color, logo_url, reasons, offers, products(name)')
    .eq('id', flowId)
    .eq('active', true)
    .single()
  if (error) return NextResponse.json({ error: 'Flow not found' }, { status: 404 })
  return NextResponse.json(data)
}
