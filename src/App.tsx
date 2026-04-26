import { useState } from "react"

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Nav /><Hero /><Features /><Pricing /><Contact /><Footer />
    </div>
  )
}

function Nav() {
  return (
    <nav className="sticky top-0 z-10 bg-white/80 backdrop-blur border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-ixara-600 flex items-center justify-center">
            <span className="text-white font-semibold text-sm">I</span>
          </div>
          <span className="font-semibold text-slate-900">IXARA</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm text-slate-600">
          <a href="#features" className="hover:text-slate-900">Features</a>
          <a href="#pricing" className="hover:text-slate-900">Pricing</a>
          <a href="#contact" className="hover:text-slate-900">Contact</a>
          <a href="#contact" className="px-4 py-2 rounded-lg bg-ixara-600 text-white font-medium hover:bg-ixara-700">Request demo</a>
        </div>
      </div>
    </nav>
  )
}

function Hero() {
  return (
    <section className="max-w-6xl mx-auto px-6 pt-20 pb-24">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ixara-50 text-ixara-700 text-sm font-medium mb-6">
        <span className="w-2 h-2 rounded-full bg-ixara-500" />
        Employer caregiving benefits, reimagined with AI
      </div>
      <h1 className="text-5xl md:text-6xl font-semibold tracking-tight text-slate-900 mb-6 leading-[1.1]">
        The caregiver benefit<br />
        <span className="text-ixara-600">your employees actually use.</span>
      </h1>
      <p className="text-xl text-slate-600 max-w-2xl mb-8 leading-relaxed">
        IXARA guides your workforce through end-of-life planning, elder care navigation,
        and VA benefits with AI-powered support. Inspired by Ixchel — the Mayan goddess of healing.
      </p>
      <div className="flex flex-wrap gap-3">
        <a href="#contact" className="px-6 py-3 rounded-lg bg-ixara-600 text-white font-medium hover:bg-ixara-700 transition">Request a demo</a>
        <a href="#features" className="px-6 py-3 rounded-lg border border-slate-300 text-slate-700 font-medium hover:bg-slate-50 transition">How it works →</a>
      </div>
      <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
        <Stat label="Domains covered" value="12" />
        <Stat label="Per employee per month" value="$8" />
        <Stat label="Response time" value="<5s" />
        <Stat label="Setup" value="2 weeks" />
      </div>
    </section>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-3xl font-semibold text-slate-900">{value}</div>
      <div className="text-sm text-slate-500 mt-1">{label}</div>
    </div>
  )
}

function Features() {
  const features = [
    { title: "QuietCare", desc: "End-of-life planning guidance across hospice, VA, legal, funeral, financial, grief, and caregiving domains.", tag: "Live" },
    { title: "AnchorCare", desc: "Elder care navigation with AI-matched facility recommendations, Medicaid planning, and caregiver support.", tag: "Live" },
    { title: "Katz Family Foundation", desc: "Veteran-focused nonprofit supporting the Ted Katz Veteran Funeral Assistance Program. Part of every IXARA subscription.", tag: "Mission" }
  ]
  return (
    <section id="features" className="max-w-6xl mx-auto px-6 py-20 border-t border-slate-200">
      <div className="max-w-2xl mb-12">
        <h2 className="text-3xl font-semibold text-slate-900 mb-3">Two products. One bundled benefit.</h2>
        <p className="text-slate-600 text-lg">IXARA replaces fragmented caregiving resources with a single AI-guided platform — at a fraction of the cost of traditional EAP navigators.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {features.map((f) => (
          <div key={f.title} className="rounded-xl border border-slate-200 p-6 hover:border-ixara-300 transition">
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-lg font-semibold text-slate-900">{f.title}</h3>
              <span className="px-2 py-0.5 rounded text-xs font-medium bg-ixara-50 text-ixara-700">{f.tag}</span>
            </div>
            <p className="text-slate-600 leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Pricing() {
  const [annual, setAnnual] = useState(true)
  const monthly = 8
  const annualPEPM = 6.67
  return (
    <section id="pricing" className="max-w-6xl mx-auto px-6 py-20 border-t border-slate-200">
      <div className="max-w-2xl mb-12">
        <h2 className="text-3xl font-semibold text-slate-900 mb-3">Straightforward pricing</h2>
        <p className="text-slate-600 text-lg">One price, both products, all features. No per-use fees. No hidden tiers.</p>
      </div>
      <div className="flex items-center justify-center mb-10">
        <div className="inline-flex rounded-lg border border-slate-200 p-1 bg-slate-50">
          <button onClick={() => setAnnual(false)} className={`px-4 py-2 rounded-md text-sm font-medium transition ${!annual ? "bg-white shadow-sm text-slate-900" : "text-slate-600"}`}>Monthly</button>
          <button onClick={() => setAnnual(true)} className={`px-4 py-2 rounded-md text-sm font-medium transition ${annual ? "bg-white shadow-sm text-slate-900" : "text-slate-600"}`}>Annual<span className="ml-2 text-xs text-ixara-600">save 17%</span></button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        <PricingCard tier="Standard" price={annual ? annualPEPM : monthly} annual={annual} highlight={true}
          features={["Both QuietCare and AnchorCare", "All 12 specialized knowledge domains", "Unlimited employee use", "HIPAA-compliant conversations", "English and Spanish support", "Standard email support"]}
          cta="Request demo" />
        <PricingCard tier="Enterprise" price={null} annual={annual} highlight={false}
          features={["Everything in Standard", "SSO (Okta, Azure AD)", "Custom domain knowledge ingestion", "Dedicated success manager", "SLA with 99.9% uptime", "BAA + custom data residency"]}
          cta="Contact sales" />
      </div>
    </section>
  )
}

function PricingCard({ tier, price, annual, highlight, features, cta }: { tier: string; price: number | null; annual: boolean; highlight: boolean; features: string[]; cta: string }) {
  return (
    <div className={`rounded-xl p-8 ${highlight ? "border-2 border-ixara-500 bg-ixara-50/30" : "border border-slate-200"}`}>
      <div className="flex items-center gap-2 mb-4">
        <h3 className="text-lg font-semibold text-slate-900">{tier}</h3>
        {highlight && <span className="px-2 py-0.5 rounded text-xs font-medium bg-ixara-600 text-white">Most common</span>}
      </div>
      <div className="mb-6">
        {price !== null ? (
          <><span className="text-4xl font-semibold text-slate-900">${price.toFixed(2)}</span>
          <span className="text-slate-500 ml-2">per employee / month</span>
          {annual && <div className="text-xs text-slate-500 mt-1">Billed annually</div>}</>
        ) : (
          <><span className="text-4xl font-semibold text-slate-900">Custom</span>
          <div className="text-sm text-slate-500 mt-1">Volume pricing available</div></>
        )}
      </div>
      <ul className="space-y-3 mb-8">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-3 text-slate-700">
            <svg className="w-5 h-5 text-ixara-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
            <span className="text-sm">{f}</span>
          </li>
        ))}
      </ul>
      <a href="#contact" className={`block text-center px-6 py-3 rounded-lg font-medium transition ${highlight ? "bg-ixara-600 text-white hover:bg-ixara-700" : "border border-slate-300 text-slate-700 hover:bg-slate-50"}`}>{cta}</a>
    </div>
  )
}

function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    console.log("Form submission (placeholder):", Object.fromEntries(formData.entries()))
    setSubmitted(true)
  }
  if (submitted) return (
    <section id="contact" className="max-w-3xl mx-auto px-6 py-20 border-t border-slate-200 text-center">
      <h2 className="text-3xl font-semibold text-slate-900 mb-3">Thanks.</h2>
      <p className="text-slate-600 text-lg">We'll be in touch within one business day.</p>
    </section>
  )
  return (
    <section id="contact" className="max-w-3xl mx-auto px-6 py-20 border-t border-slate-200">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-semibold text-slate-900 mb-3">See IXARA in action</h2>
        <p className="text-slate-600 text-lg">Tell us about your organization. We'll send a short video and book a 20-minute demo if it looks like a fit.</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Name" name="name" required />
          <Field label="Work email" name="email" type="email" required />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Company" name="company" required />
          <Field label="Number of employees" name="employees" type="number" required />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">What are you hoping IXARA can help with?</label>
          <textarea name="message" rows={4} className="w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-ixara-500 focus:ring-2 focus:ring-ixara-200 outline-none" />
        </div>
        <button type="submit" className="w-full md:w-auto px-8 py-3 rounded-lg bg-ixara-600 text-white font-medium hover:bg-ixara-700 transition">Request a demo</button>
      </form>
    </section>
  )
}

function Field({ label, name, type = "text", required = false }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1">{label} {required && <span className="text-ixara-600">*</span>}</label>
      <input name={name} type={type} required={required} className="w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-ixara-500 focus:ring-2 focus:ring-ixara-200 outline-none" />
    </div>
  )
}

function Footer() {
  return (
    <footer className="border-t border-slate-200 mt-20">
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-7 h-7 rounded-lg bg-ixara-600 flex items-center justify-center"><span className="text-white font-semibold text-xs">I</span></div>
            <span className="font-semibold text-slate-900">IXARA</span>
          </div>
          <p className="text-sm text-slate-500 max-w-sm">IXARA LLC — a Florida-incorporated AI-powered employer caregiver navigation platform. Proceeds support the Katz Family Foundation.</p>
        </div>
        <div>
          <div className="text-sm font-medium text-slate-900 mb-3">Products</div>
          <ul className="space-y-2 text-sm text-slate-500"><li>QuietCare</li><li>AnchorCare</li></ul>
        </div>
        <div>
          <div className="text-sm font-medium text-slate-900 mb-3">Company</div>
          <ul className="space-y-2 text-sm text-slate-500"><li><a href="#contact" className="hover:text-slate-900">Contact</a></li><li><a href="https://github.com/ixaracare" className="hover:text-slate-900">GitHub</a></li></ul>
        </div>
      </div>
      <div className="border-t border-slate-200 py-6 text-center text-xs text-slate-400">© 2026 IXARA LLC · Incorporated in Florida · All rights reserved</div>
    </footer>
  )
}

export default App
