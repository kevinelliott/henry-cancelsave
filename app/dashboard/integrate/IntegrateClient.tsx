'use client'

import { useState } from 'react'
import { Copy, Code2, Link2, BookOpen } from 'lucide-react'

interface Flow { id: string; active: boolean }
interface Product { id: string; name: string; cancel_flows: Flow[] }

export default function IntegrateClient({ products, appUrl }: { products: Product[], appUrl: string }) {
  const [selectedFlow, setSelectedFlow] = useState<string>(products[0]?.cancel_flows?.[0]?.id || '')
  const [copied, setCopied] = useState('')

  const copy = (key: string, text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(key)
    setTimeout(() => setCopied(''), 2000)
  }

  const cancelUrl = selectedFlow ? `${appUrl}/cancel/${selectedFlow}` : `${appUrl}/cancel/YOUR_FLOW_ID`
  
  const scriptSnippet = `<!-- CancelSave: Replace your cancel button -->
<script>
  function openCancelFlow() {
    window.open('${cancelUrl}', '_blank', 'width=520,height=700');
  }
</script>
<button onclick="openCancelFlow()">Cancel subscription</button>`

  const iframeSnippet = `<!-- CancelSave iframe embed -->
<iframe 
  src="${cancelUrl}"
  width="520" 
  height="700"
  frameborder="0"
  style="border-radius: 16px; box-shadow: 0 4px 24px rgba(0,0,0,0.1);">
</iframe>`

  const allFlows = products.flatMap(p => p.cancel_flows.map(f => ({ ...f, productName: p.name })))

  return (
    <div className="p-8 max-w-4xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Integrate CancelSave</h1>
      <p className="text-gray-600 mb-8">Add your cancellation flow to your app in minutes</p>

      {allFlows.length === 0 ? (
        <div className="bg-amber-50 border border-amber-100 rounded-2xl p-6">
          <p className="text-amber-800">You need to create a flow first. <a href="/dashboard/flows" className="underline font-medium">Create a flow →</a></p>
        </div>
      ) : (
        <>
          {/* Flow selector */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Select flow</label>
            <select
              value={selectedFlow}
              onChange={e => setSelectedFlow(e.target.value)}
              className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {allFlows.map(f => (
                <option key={f.id} value={f.id}>{(f as any).productName} — {f.id.slice(0, 8)}...</option>
              ))}
            </select>
          </div>

          {/* Direct link */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center">
                <Link2 className="w-4 h-4 text-green-600" />
              </div>
              <div>
                <h2 className="font-semibold text-gray-900">Direct link</h2>
                <p className="text-xs text-gray-500">Simplest option — link your cancel button to this URL</p>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-4 py-3 border border-gray-100">
              <code className="flex-1 text-sm text-indigo-600 font-mono break-all">{cancelUrl}</code>
              <button onClick={() => copy('link', cancelUrl)} className="flex-shrink-0 text-xs px-3 py-1.5 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition">
                {copied === 'link' ? '✓ Copied' : 'Copy'}
              </button>
            </div>
          </div>

          {/* Script snippet */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-indigo-50 rounded-lg flex items-center justify-center">
                <Code2 className="w-4 h-4 text-indigo-600" />
              </div>
              <div>
                <h2 className="font-semibold text-gray-900">Script snippet (popup)</h2>
                <p className="text-xs text-gray-500">Opens the flow in a popup window — best for smooth UX</p>
              </div>
            </div>
            <div className="relative">
              <pre className="bg-gray-900 text-green-400 text-xs p-4 rounded-xl overflow-x-auto font-mono leading-relaxed">{scriptSnippet}</pre>
              <button
                onClick={() => copy('script', scriptSnippet)}
                className="absolute top-3 right-3 flex items-center gap-1.5 bg-gray-800 hover:bg-gray-700 text-white text-xs px-3 py-1.5 rounded-lg transition"
              >
                <Copy className="w-3 h-3" />
                {copied === 'script' ? 'Copied!' : 'Copy'}
              </button>
            </div>
          </div>

          {/* iFrame */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-purple-50 rounded-lg flex items-center justify-center">
                <Code2 className="w-4 h-4 text-purple-600" />
              </div>
              <div>
                <h2 className="font-semibold text-gray-900">iFrame embed</h2>
                <p className="text-xs text-gray-500">Embed inline in your app's cancellation page</p>
              </div>
            </div>
            <div className="relative">
              <pre className="bg-gray-900 text-green-400 text-xs p-4 rounded-xl overflow-x-auto font-mono leading-relaxed">{iframeSnippet}</pre>
              <button
                onClick={() => copy('iframe', iframeSnippet)}
                className="absolute top-3 right-3 flex items-center gap-1.5 bg-gray-800 hover:bg-gray-700 text-white text-xs px-3 py-1.5 rounded-lg transition"
              >
                <Copy className="w-3 h-3" />
                {copied === 'iframe' ? 'Copied!' : 'Copy'}
              </button>
            </div>
          </div>

          {/* API docs */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-orange-50 rounded-lg flex items-center justify-center">
                <BookOpen className="w-4 h-4 text-orange-600" />
              </div>
              <div>
                <h2 className="font-semibold text-gray-900">API reference</h2>
                <p className="text-xs text-gray-500">For custom integrations</p>
              </div>
            </div>
            <div className="space-y-4 text-sm">
              <div className="bg-gray-50 rounded-xl p-4">
                <div className="font-mono text-xs text-indigo-600 mb-2">GET /api/cancel/[flow-id]</div>
                <p className="text-gray-600 text-xs">Returns flow configuration (reasons, offers, branding)</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4">
                <div className="font-mono text-xs text-indigo-600 mb-2">POST /api/cancel/[flow-id]/session</div>
                <p className="text-gray-600 text-xs mb-2">Create a cancel session</p>
                <pre className="text-xs text-gray-700 font-mono">{`{
  "customer_email": "user@example.com",
  "metadata": {}
}`}</pre>
              </div>
              <div className="bg-gray-50 rounded-xl p-4">
                <div className="font-mono text-xs text-indigo-600 mb-2">PATCH /api/cancel/[flow-id]/session/[session-id]</div>
                <p className="text-gray-600 text-xs mb-2">Update session with outcome</p>
                <pre className="text-xs text-gray-700 font-mono">{`{
  "reason": "Too expensive",
  "offer_shown": "30% discount",
  "offer_accepted": true,
  "outcome": "saved"
}`}</pre>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
