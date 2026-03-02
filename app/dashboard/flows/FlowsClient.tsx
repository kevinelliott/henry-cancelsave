'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import { Plus, ExternalLink, Edit2, Trash2, Eye, Copy } from 'lucide-react'

const DEFAULT_REASONS = [
  'Too expensive',
  'Missing features I need',
  'Not using it enough',
  'Found a better alternative',
  'Technical issues',
  'Too complicated to use',
]

const DEFAULT_OFFERS: Record<string, any> = {
  'Too expensive': { type: 'discount', value: 30, unit: 'percent', message: "We'd hate to see you go over price. How about 30% off for 3 months?" },
  'Missing features I need': { type: 'fix_it', message: "We want to build what you need. Can we schedule a quick call to understand?" },
  'Not using it enough': { type: 'pause', months: 1, message: "No worries! How about pausing your subscription for a month? We'll keep your data safe." },
  'Found a better alternative': { type: 'discount', value: 25, unit: 'percent', message: "Give us one more chance! Here's 25% off to reconsider." },
  'Technical issues': { type: 'fix_it', message: "We're sorry! Let us fix it — our team will contact you within 24 hours." },
  'Too complicated to use': { type: 'fix_it', message: "We'll personally onboard you. Free 1-on-1 setup session?" },
}

interface CancelFlow {
  id: string
  product_id: string
  brand_color: string
  logo_url: string
  reasons: string[]
  offers: Record<string, any>
  active: boolean
}

interface Product {
  id: string
  name: string
  avg_revenue_per_customer: number
  cancel_flows: CancelFlow[]
}

type OfferType = 'discount' | 'pause' | 'downgrade' | 'fix_it'

export default function FlowsClient({ products, userId }: { products: Product[], userId: string }) {
  const router = useRouter()
  const supabase = createClient()

  const [showCreate, setShowCreate] = useState(false)
  const [editFlow, setEditFlow] = useState<CancelFlow | null>(null)
  const [productName, setProductName] = useState('')
  const [avgRevenue, setAvgRevenue] = useState('50')
  const [brandColor, setBrandColor] = useState('#6366f1')
  const [logoUrl, setLogoUrl] = useState('')
  const [selectedReasons, setSelectedReasons] = useState<string[]>(DEFAULT_REASONS)
  const [offers, setOffers] = useState<Record<string, any>>(DEFAULT_OFFERS)
  const [saving, setSaving] = useState(false)
  const [previewMode, setPreviewMode] = useState(false)
  const [copied, setCopied] = useState('')

  const copyLink = (flowId: string) => {
    const url = `${window.location.origin}/cancel/${flowId}`
    navigator.clipboard.writeText(url)
    setCopied(flowId)
    setTimeout(() => setCopied(''), 2000)
  }

  const handleCreate = async () => {
    if (!productName.trim()) return
    setSaving(true)
    // Create product
    const { data: product, error: pErr } = await supabase
      .from('products')
      .insert({ user_id: userId, name: productName, avg_revenue_per_customer: parseFloat(avgRevenue) || 50 })
      .select()
      .single()

    if (pErr || !product) { setSaving(false); return }

    // Create flow
    await supabase.from('cancel_flows').insert({
      product_id: product.id,
      brand_color: brandColor,
      logo_url: logoUrl || null,
      reasons: selectedReasons,
      offers,
      active: true,
    })
    setSaving(false)
    setShowCreate(false)
    setProductName('')
    router.refresh()
  }

  const handleUpdate = async () => {
    if (!editFlow) return
    setSaving(true)
    await supabase.from('cancel_flows').update({
      brand_color: brandColor,
      logo_url: logoUrl || null,
      reasons: selectedReasons,
      offers,
    }).eq('id', editFlow.id)
    setSaving(false)
    setEditFlow(null)
    router.refresh()
  }

  const handleDelete = async (flowId: string) => {
    if (!confirm('Delete this flow? All sessions data will be lost.')) return
    await supabase.from('cancel_flows').delete().eq('id', flowId)
    router.refresh()
  }

  const startEdit = (flow: CancelFlow) => {
    setEditFlow(flow)
    setBrandColor(flow.brand_color || '#6366f1')
    setLogoUrl(flow.logo_url || '')
    setSelectedReasons(flow.reasons || DEFAULT_REASONS)
    setOffers(flow.offers || DEFAULT_OFFERS)
  }

  const toggleReason = (r: string) => {
    setSelectedReasons(prev => prev.includes(r) ? prev.filter(x => x !== r) : [...prev, r])
  }

  const updateOffer = (reason: string, field: string, value: any) => {
    setOffers(prev => ({ ...prev, [reason]: { ...prev[reason], [field]: value } }))
  }

  const offerTypeLabel = (type: OfferType) => {
    return { discount: '% / $ Discount', pause: 'Pause subscription', downgrade: 'Downgrade plan', fix_it: "We'll fix it (support)" }[type] || type
  }

  // Preview component
  if (previewMode) {
    const previewReason = selectedReasons[0]
    const previewOffer = offers[previewReason]
    return (
      <div className="p-8">
        <button onClick={() => setPreviewMode(false)} className="mb-6 text-indigo-600 hover:text-indigo-700 flex items-center gap-2">
          ← Back to editor
        </button>
        <h2 className="text-xl font-bold text-gray-900 mb-4">Flow Preview</h2>
        <div className="max-w-md mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border" style={{ borderColor: brandColor }}>
          <div className="p-6" style={{ backgroundColor: brandColor }}>
            {logoUrl && <img src={logoUrl} alt="Logo" className="h-8 mb-3 object-contain" />}
            <h3 className="text-xl font-bold text-white">We're sorry to see you go</h3>
            <p className="text-white/80 text-sm mt-1">Help us understand so we can improve</p>
          </div>
          <div className="p-6">
            <p className="font-medium text-gray-900 mb-4">What's your main reason for cancelling?</p>
            <div className="space-y-2 mb-6">
              {selectedReasons.map(r => (
                <label key={r} className="flex items-center gap-3 p-3 border border-gray-100 rounded-xl cursor-pointer hover:bg-gray-50">
                  <input type="radio" name="reason" value={r} className="text-indigo-600" />
                  <span className="text-sm text-gray-700">{r}</span>
                </label>
              ))}
            </div>
            {previewOffer && (
              <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4 mb-4">
                <p className="text-sm font-medium text-indigo-900">{previewOffer.message}</p>
              </div>
            )}
            <div className="flex gap-3">
              <button className="flex-1 py-3 rounded-xl text-white font-medium text-sm" style={{ backgroundColor: brandColor }}>
                Accept offer
              </button>
              <button className="flex-1 py-3 rounded-xl border border-gray-200 text-gray-600 font-medium text-sm">
                Cancel anyway
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const FlowForm = ({ isEdit }: { isEdit: boolean }) => (
    <div className="space-y-6">
      {!isEdit && (
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Product name *</label>
            <input
              value={productName}
              onChange={e => setProductName(e.target.value)}
              placeholder="My SaaS Product"
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Avg revenue/customer ($)</label>
            <input
              type="number"
              value={avgRevenue}
              onChange={e => setAvgRevenue(e.target.value)}
              placeholder="50"
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>
      )}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Brand color</label>
          <div className="flex items-center gap-2">
            <input type="color" value={brandColor} onChange={e => setBrandColor(e.target.value)} className="w-10 h-10 rounded cursor-pointer border border-gray-200" />
            <input value={brandColor} onChange={e => setBrandColor(e.target.value)} className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Logo URL (optional)</label>
          <input
            value={logoUrl}
            onChange={e => setLogoUrl(e.target.value)}
            placeholder="https://..."
            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Cancellation reasons</label>
        <div className="grid grid-cols-2 gap-2">
          {DEFAULT_REASONS.map(r => (
            <label key={r} className="flex items-center gap-2 p-3 border border-gray-100 rounded-xl cursor-pointer hover:bg-gray-50">
              <input
                type="checkbox"
                checked={selectedReasons.includes(r)}
                onChange={() => toggleReason(r)}
                className="text-indigo-600"
              />
              <span className="text-sm text-gray-700">{r}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Save offers per reason</label>
        <div className="space-y-3">
          {selectedReasons.map(r => (
            <div key={r} className="border border-gray-100 rounded-xl p-4">
              <div className="font-medium text-sm text-gray-900 mb-3">{r}</div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Offer type</label>
                  <select
                    value={offers[r]?.type || 'discount'}
                    onChange={e => updateOffer(r, 'type', e.target.value)}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="discount">Discount</option>
                    <option value="pause">Pause</option>
                    <option value="downgrade">Downgrade</option>
                    <option value="fix_it">We'll fix it</option>
                  </select>
                </div>
                {offers[r]?.type === 'discount' && (
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Value</label>
                    <div className="flex gap-1">
                      <input
                        type="number"
                        value={offers[r]?.value || ''}
                        onChange={e => updateOffer(r, 'value', e.target.value)}
                        className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        placeholder="30"
                      />
                      <select
                        value={offers[r]?.unit || 'percent'}
                        onChange={e => updateOffer(r, 'unit', e.target.value)}
                        className="border border-gray-200 rounded-lg px-2 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      >
                        <option value="percent">%</option>
                        <option value="dollar">$</option>
                      </select>
                    </div>
                  </div>
                )}
                {offers[r]?.type === 'pause' && (
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Months</label>
                    <select
                      value={offers[r]?.months || 1}
                      onChange={e => updateOffer(r, 'months', parseInt(e.target.value))}
                      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value={1}>1 month</option>
                      <option value={2}>2 months</option>
                      <option value={3}>3 months</option>
                    </select>
                  </div>
                )}
                <div className={offers[r]?.type === 'discount' || offers[r]?.type === 'pause' ? '' : 'col-span-2'}>
                  <label className="block text-xs text-gray-500 mb-1">Message</label>
                  <input
                    value={offers[r]?.message || ''}
                    onChange={e => updateOffer(r, 'message', e.target.value)}
                    placeholder="Your offer message..."
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={() => setPreviewMode(true)}
          className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          <Eye className="w-4 h-4" /> Preview
        </button>
        <button
          onClick={isEdit ? handleUpdate : handleCreate}
          disabled={saving}
          className="flex-1 bg-indigo-600 text-white py-2.5 rounded-xl font-semibold text-sm hover:bg-indigo-700 transition disabled:opacity-50"
        >
          {saving ? 'Saving...' : isEdit ? 'Update flow' : 'Create flow'}
        </button>
        <button
          onClick={() => { setShowCreate(false); setEditFlow(null) }}
          className="px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          Cancel
        </button>
      </div>
    </div>
  )

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Cancellation Flows</h1>
          <p className="text-gray-600">Create and manage retention flows for your products</p>
        </div>
        {!showCreate && !editFlow && (
          <button
            onClick={() => setShowCreate(true)}
            className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2.5 rounded-xl font-medium hover:bg-indigo-700 transition"
          >
            <Plus className="w-4 h-4" /> New flow
          </button>
        )}
      </div>

      {/* Create form */}
      {showCreate && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">Create new flow</h2>
          <FlowForm isEdit={false} />
        </div>
      )}

      {/* Edit form */}
      {editFlow && (
        <div className="bg-white rounded-2xl border border-indigo-100 shadow-sm p-6 mb-6 ring-2 ring-indigo-100">
          <h2 className="text-lg font-bold text-gray-900 mb-6">Edit flow</h2>
          <FlowForm isEdit={true} />
        </div>
      )}

      {/* Products list */}
      {products.length === 0 && !showCreate ? (
        <div className="bg-gray-50 rounded-2xl border border-dashed border-gray-200 p-12 text-center">
          <div className="text-4xl mb-4">🌊</div>
          <h3 className="text-lg font-bold text-gray-900 mb-2">No flows yet</h3>
          <p className="text-gray-600 mb-4">Create your first cancellation flow to start retaining customers</p>
          <button onClick={() => setShowCreate(true)} className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-medium hover:bg-indigo-700 transition inline-flex items-center gap-2">
            <Plus className="w-4 h-4" /> Create first flow
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {products.map(product => (
            <div key={product.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{product.name}</h3>
                  <p className="text-sm text-gray-500">Avg revenue: ${product.avg_revenue_per_customer}/customer</p>
                </div>
              </div>
              {product.cancel_flows?.length > 0 ? (
                <div className="space-y-3">
                  {product.cancel_flows.map(flow => (
                    <div key={flow.id} className="flex items-center justify-between bg-gray-50 rounded-xl p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 rounded-full border-2 border-white shadow-sm" style={{ backgroundColor: flow.brand_color || '#6366f1' }} />
                        <div>
                          <div className="text-sm font-medium text-gray-900">{flow.reasons?.length || 0} reasons · {Object.keys(flow.offers || {}).length} offers</div>
                          <div className="text-xs text-gray-500 font-mono">/cancel/{flow.id.slice(0, 8)}...</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button onClick={() => copyLink(flow.id)} className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-600 border border-gray-200 rounded-lg hover:bg-white transition">
                          <Copy className="w-3.5 h-3.5" />
                          {copied === flow.id ? 'Copied!' : 'Copy link'}
                        </button>
                        <a href={`/cancel/${flow.id}`} target="_blank" className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-600 border border-gray-200 rounded-lg hover:bg-white transition">
                          <ExternalLink className="w-3.5 h-3.5" /> Preview
                        </a>
                        <button onClick={() => startEdit(flow)} className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-indigo-600 border border-indigo-100 rounded-lg hover:bg-indigo-50 transition">
                          <Edit2 className="w-3.5 h-3.5" /> Edit
                        </button>
                        <button onClick={() => handleDelete(flow.id)} className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-red-600 border border-red-100 rounded-lg hover:bg-red-50 transition">
                          <Trash2 className="w-3.5 h-3.5" /> Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-sm text-gray-500">No flows for this product yet</div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
