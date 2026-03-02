import Link from 'next/link'
import { CheckCircle, BarChart3, Zap, Shield, TrendingUp, ArrowRight, Star } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="border-b border-gray-100 sticky top-0 bg-white/95 backdrop-blur z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">CS</span>
            </div>
            <span className="font-bold text-xl text-gray-900">CancelSave</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#pricing" className="text-gray-600 hover:text-gray-900 text-sm">Pricing</a>
            <Link href="/auth" className="text-gray-600 hover:text-gray-900 text-sm">Sign in</Link>
            <Link href="/auth" className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition">
              Start free
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 pt-24 pb-20 text-center">
        <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 px-4 py-2 rounded-full text-sm font-medium mb-8">
          <TrendingUp className="w-4 h-4" />
          Save 15–30% of cancellations on autopilot
        </div>
        <h1 className="text-6xl font-bold text-gray-900 leading-tight mb-6">
          Stop losing customers.<br />
          <span className="text-indigo-600">Start saving them.</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10">
          Replace your "cancel" button with a smart retention flow. Survey reasons, show personalized save offers, and watch your churn rate drop — in 5 minutes.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link href="/auth" className="bg-indigo-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-indigo-700 transition flex items-center gap-2">
            Start free — no credit card <ArrowRight className="w-5 h-5" />
          </Link>
          <a href="#how-it-works" className="text-gray-600 hover:text-gray-900 px-8 py-4 font-medium">
            See how it works →
          </a>
        </div>
        <p className="text-sm text-gray-500 mt-4">50 free flows/month. No credit card required.</p>

        {/* Hero visual */}
        <div className="mt-16 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-8 border border-indigo-100 max-w-4xl mx-auto">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="text-3xl font-bold text-indigo-600 mb-1">23%</div>
              <div className="text-sm text-gray-600">Avg save rate</div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="text-3xl font-bold text-green-600 mb-1">$4,200</div>
              <div className="text-sm text-gray-600">Revenue retained/mo</div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="text-3xl font-bold text-purple-600 mb-1">5 min</div>
              <div className="text-sm text-gray-600">Setup time</div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="bg-gray-50 py-24">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">How it works</h2>
            <p className="text-xl text-gray-600">Three steps between you and fewer cancellations</p>
          </div>
          <div className="grid grid-cols-3 gap-8">
            {[
              {
                step: '01',
                icon: <Zap className="w-8 h-8 text-indigo-600" />,
                title: 'Install snippet',
                desc: 'Add one line of JavaScript to your app. Point your cancel button to our flow. Done.',
              },
              {
                step: '02',
                icon: <BarChart3 className="w-8 h-8 text-indigo-600" />,
                title: 'Customize your flow',
                desc: 'Set your brand colors, cancellation reasons, and personalized save offers for each reason.',
              },
              {
                step: '03',
                icon: <TrendingUp className="w-8 h-8 text-indigo-600" />,
                title: 'Watch save rate climb',
                desc: 'Your customers see tailored offers. Your dashboard shows save rates, revenue retained, and what works.',
              },
            ].map((item) => (
              <div key={item.step} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                <div className="text-5xl font-black text-indigo-100 mb-4">{item.step}</div>
                <div className="mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social proof */}
      <section className="py-24 max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Trusted by growing SaaS teams</h2>
        </div>
        <div className="grid grid-cols-3 gap-6">
          {[
            {
              quote: "We were losing 40 customers a month. CancelSave helped us retain 9 of them. That's $4,500/month saved.",
              author: "Sarah K.",
              role: "Founder, ProjectFlow",
              stars: 5,
            },
            {
              quote: "The 'pause subscription' offer alone converts at 18%. Our users didn't want to leave, they just needed a break.",
              author: "Marcus T.",
              role: "CEO, DevTools Pro",
              stars: 5,
            },
            {
              quote: "Setup took 4 minutes. First week we saved 3 customers. ROI was immediate.",
              author: "Priya M.",
              role: "Growth, FormStack",
              stars: 5,
            },
          ].map((t, i) => (
            <div key={i} className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.stars }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">"{t.quote}"</p>
              <div>
                <div className="font-semibold text-gray-900">{t.author}</div>
                <div className="text-sm text-gray-500">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Competitor comparison */}
      <section className="bg-indigo-900 py-24 text-white">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Why not ProfitWell Retain?</h2>
            <p className="text-xl text-indigo-200">Same core feature. 100x lower price.</p>
          </div>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="bg-indigo-800/50 rounded-xl p-6">
              <div className="text-indigo-300 text-sm mb-2 uppercase tracking-wide">Feature</div>
              <div className="space-y-4 text-left mt-4 text-sm">
                {['Cancellation flow', 'Save offers', 'Analytics', 'Custom branding', 'Setup time', 'Monthly cost'].map(f => (
                  <div key={f} className="py-2 border-b border-indigo-700/50">{f}</div>
                ))}
              </div>
            </div>
            <div className="bg-indigo-600 rounded-xl p-6 ring-2 ring-indigo-400">
              <div className="text-white font-bold text-lg mb-2">CancelSave ✨</div>
              <div className="space-y-4 mt-4 text-sm">
                {['✅ Yes', '✅ Yes', '✅ Yes', '✅ Yes', '⚡ 5 minutes', '💚 $19/mo'].map((v, i) => (
                  <div key={i} className="py-2 border-b border-indigo-500/50">{v}</div>
                ))}
              </div>
            </div>
            <div className="bg-indigo-800/30 rounded-xl p-6">
              <div className="text-indigo-300 text-lg mb-2">ProfitWell Retain</div>
              <div className="space-y-4 mt-4 text-sm text-indigo-300">
                {['✅ Yes', '✅ Yes', '✅ Yes', '✅ Yes', '🐌 Weeks', '💸 $thousands/mo'].map((v, i) => (
                  <div key={i} className="py-2 border-b border-indigo-700/50">{v}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Simple pricing</h2>
          <p className="text-xl text-gray-600">Start free. Upgrade when you're saving money.</p>
        </div>
        <div className="grid grid-cols-3 gap-8">
          {[
            {
              name: 'Free',
              price: '$0',
              period: '/month',
              desc: 'Perfect to get started',
              features: ['50 cancellation flows/mo', '1 product', 'Basic analytics', 'Email support'],
              cta: 'Start free',
              highlight: false,
            },
            {
              name: 'Pro',
              price: '$19',
              period: '/month',
              desc: 'For growing SaaS',
              features: ['Unlimited flows', '3 products', 'Full analytics', 'All offer types', 'Priority support', 'Custom branding'],
              cta: 'Start Pro trial',
              highlight: true,
            },
            {
              name: 'Team',
              price: '$49',
              period: '/month',
              desc: 'For larger teams',
              features: ['Unlimited flows', 'Unlimited products', 'Full analytics', 'All offer types', 'Dedicated support', 'Team members', 'API access'],
              cta: 'Start Team trial',
              highlight: false,
            },
          ].map((plan) => (
            <div key={plan.name} className={`rounded-2xl p-8 border ${plan.highlight ? 'border-indigo-500 bg-indigo-600 text-white shadow-xl shadow-indigo-200' : 'border-gray-200 bg-white'}`}>
              <div className={`text-sm font-medium uppercase tracking-wide mb-4 ${plan.highlight ? 'text-indigo-200' : 'text-gray-500'}`}>{plan.name}</div>
              <div className="flex items-end gap-1 mb-2">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className={`text-sm pb-1 ${plan.highlight ? 'text-indigo-200' : 'text-gray-500'}`}>{plan.period}</span>
              </div>
              <p className={`text-sm mb-6 ${plan.highlight ? 'text-indigo-200' : 'text-gray-500'}`}>{plan.desc}</p>
              <ul className="space-y-3 mb-8">
                {plan.features.map(f => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <CheckCircle className={`w-4 h-4 flex-shrink-0 ${plan.highlight ? 'text-indigo-200' : 'text-green-500'}`} />
                    {f}
                  </li>
                ))}
              </ul>
              <Link href="/auth" className={`w-full block text-center py-3 rounded-xl font-semibold transition ${plan.highlight ? 'bg-white text-indigo-600 hover:bg-indigo-50' : 'bg-indigo-600 text-white hover:bg-indigo-700'}`}>
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Footer CTA */}
      <section className="bg-gray-900 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Start saving customers today</h2>
          <p className="text-gray-400 text-xl mb-8">Join SaaS founders who've turned cancellations into retention wins.</p>
          <Link href="/auth" className="bg-indigo-600 text-white px-10 py-4 rounded-xl text-lg font-semibold hover:bg-indigo-700 transition inline-flex items-center gap-2">
            Get started free <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      <footer className="border-t border-gray-100 py-8">
        <div className="max-w-6xl mx-auto px-4 flex justify-between items-center text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-indigo-600 rounded flex items-center justify-center">
              <span className="text-white font-bold text-xs">CS</span>
            </div>
            <span>CancelSave</span>
          </div>
          <span>© 2026 CancelSave. All rights reserved.</span>
        </div>
      </footer>
    </div>
  )
}
