'use client'

import { useState } from 'react'
import { CheckCircle, X, ArrowRight, Heart } from 'lucide-react'

interface Flow {
  id: string
  brand_color: string
  logo_url: string | null
  reasons: string[]
  offers: Record<string, any>
  products: { name: string; avg_revenue_per_customer: number }
}

type Step = 'reason' | 'offer' | 'saved' | 'cancelled'

export default function CancelFlowClient({ flow }: { flow: Flow }) {
  const [step, setStep] = useState<Step>('reason')
  const [selectedReason, setSelectedReason] = useState('')
  const [email, setEmail] = useState('')
  const [sessionId, setSessionId] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const color = flow.brand_color || '#6366f1'
  const offer = selectedReason ? flow.offers?.[selectedReason] : null

  const createSession = async (reason: string) => {
    const res = await fetch(`/api/cancel/${flow.id}/session`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ reason, customer_email: email }),
    })
    const data = await res.json()
    return data.id as string
  }

  const updateSession = async (id: string, updates: any) => {
    await fetch(`/api/cancel/${flow.id}/session/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    })
  }

  const handleReasonSubmit = async () => {
    if (!selectedReason) return
    setLoading(true)
    const id = await createSession(selectedReason)
    setSessionId(id)
    if (offer) {
      await updateSession(id, { offer_shown: offer.message || offer.type })
      setStep('offer')
    } else {
      await updateSession(id, { outcome: 'cancelled' })
      setStep('cancelled')
    }
    setLoading(false)
  }

  const handleAcceptOffer = async () => {
    if (!sessionId) return
    setLoading(true)
    await updateSession(sessionId, { offer_accepted: true, outcome: 'saved' })
    setLoading(false)
    setStep('saved')
  }

  const handleCancelAnyway = async () => {
    if (!sessionId) return
    setLoading(true)
    await updateSession(sessionId, { offer_accepted: false, outcome: 'cancelled' })
    setLoading(false)
    setStep('cancelled')
  }

  const offerDisplay = (o: any) => {
    if (!o) return null
    if (o.type === 'discount') return `${o.value}${o.unit === 'percent' ? '%' : '$'} off`
    if (o.type === 'pause') return `Pause ${o.months} month${o.months > 1 ? 's' : ''}`
    if (o.type === 'downgrade') return 'Downgrade plan'
    if (o.type === 'fix_it') return 'Free support call'
    return o.type
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden">
        {/* Header */}
        <div className="p-6" style={{ backgroundColor: color }}>
          {flow.logo_url && (
            <img src={flow.logo_url} alt="Logo" className="h-8 mb-3 object-contain" />
          )}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-white">
                {step === 'reason' && `We'd hate to see you go`}
                {step === 'offer' && 'Wait — we have an offer'}
                {step === 'saved' && 'You\'re staying! 🎉'}
                {step === 'cancelled' && 'Subscription cancelled'}
              </h1>
              <p className="text-white/80 text-sm mt-1">
                {step === 'reason' && flow.products?.name}
                {step === 'offer' && 'A personalized offer just for you'}
                {step === 'saved' && 'We\'re glad you stayed'}
                {step === 'cancelled' && 'Sorry to see you go'}
              </p>
            </div>
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
              {step === 'saved' ? <Heart className="w-5 h-5 text-white fill-white" /> : <span className="text-white text-lg">✦</span>}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {step === 'reason' && (
            <>
              <p className="text-gray-700 font-medium mb-1">What's your main reason for cancelling?</p>
              <p className="text-sm text-gray-500 mb-4">Your feedback helps us improve</p>
              
              <div className="mb-4">
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Your email (optional)"
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm mb-4 focus:outline-none focus:ring-2 focus:border-transparent"
                  style={{ '--tw-ring-color': color } as any}
                />
              </div>

              <div className="space-y-2 mb-6">
                {(flow.reasons || []).map(reason => (
                  <label
                    key={reason}
                    className={`flex items-center gap-3 p-3.5 border-2 rounded-xl cursor-pointer transition ${selectedReason === reason ? 'border-current bg-opacity-5' : 'border-gray-100 hover:border-gray-200'}`}
                    style={selectedReason === reason ? { borderColor: color, backgroundColor: color + '10' } : {}}
                  >
                    <input
                      type="radio"
                      name="reason"
                      value={reason}
                      checked={selectedReason === reason}
                      onChange={() => setSelectedReason(reason)}
                      className="sr-only"
                    />
                    <div className={`w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${selectedReason === reason ? 'border-current' : 'border-gray-300'}`}
                      style={selectedReason === reason ? { borderColor: color } : {}}>
                      {selectedReason === reason && <div className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />}
                    </div>
                    <span className="text-sm text-gray-700">{reason}</span>
                  </label>
                ))}
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleReasonSubmit}
                  disabled={!selectedReason || loading}
                  className="flex-1 text-white py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-50 transition"
                  style={{ backgroundColor: color }}
                >
                  {loading ? 'Processing...' : <>Continue <ArrowRight className="w-4 h-4" /></>}
                </button>
              </div>
            </>
          )}

          {step === 'offer' && offer && (
            <>
              <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl border-2 p-6 mb-6 text-center" style={{ borderColor: color }}>
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl" style={{ backgroundColor: color + '20' }}>
                  {offer.type === 'discount' ? '💰' : offer.type === 'pause' ? '⏸️' : offer.type === 'downgrade' ? '📉' : '🛠️'}
                </div>
                <div className="text-2xl font-bold mb-2" style={{ color }}>
                  {offerDisplay(offer)}
                </div>
                <p className="text-gray-700 text-sm leading-relaxed">{offer.message}</p>
              </div>

              <div className="space-y-3">
                <button
                  onClick={handleAcceptOffer}
                  disabled={loading}
                  className="w-full text-white py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 disabled:opacity-50"
                  style={{ backgroundColor: color }}
                >
                  {loading ? 'Processing...' : <><CheckCircle className="w-5 h-5" /> Yes, I'll take this offer</>}
                </button>
                <button
                  onClick={handleCancelAnyway}
                  disabled={loading}
                  className="w-full border border-gray-200 text-gray-600 py-3 rounded-xl font-medium text-sm hover:bg-gray-50 transition flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <X className="w-4 h-4" /> No thanks, cancel anyway
                </button>
              </div>
            </>
          )}

          {step === 'saved' && (
            <div className="text-center py-6">
              <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: color + '20' }}>
                <CheckCircle className="w-10 h-10" style={{ color }} />
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">You're all set!</h2>
              <p className="text-gray-600 mb-6">
                Your offer has been applied. Thank you for giving us another chance — we won't let you down.
              </p>
              <div className="bg-gray-50 rounded-xl p-4 text-sm text-gray-600">
                You can close this window and continue using your subscription.
              </div>
            </div>
          )}

          {step === 'cancelled' && (
            <div className="text-center py-6">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <X className="w-10 h-10 text-gray-400" />
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Subscription cancelled</h2>
              <p className="text-gray-600 mb-6">
                Your subscription has been cancelled. We're sorry to see you go, and hope to see you again someday.
              </p>
              <div className="bg-gray-50 rounded-xl p-4 text-sm text-gray-600">
                Thank you for your feedback — it helps us build a better product.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
