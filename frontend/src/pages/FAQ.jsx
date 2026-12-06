import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FAQS } from '../lib/faq.js'
import SEO from '../components/SEO.jsx'

export default function FAQ() {
  const [open, setOpen] = useState(0)
  const [q, setQ] = useState('')
  const list = FAQS.filter((f) => !q || (f.q + f.a).toLowerCase().includes(q.toLowerCase()))
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14">
      <SEO title="FAQ â€” Rekdot" description="Answers about delivery, payment, returns, warranty and tracking at Rekdot." path="/faq"
        jsonLd={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }} />
      <h1 className="font-display text-4xl text-ink mb-2 tracking-wide">FREQUENTLY ASKED QUESTIONS</h1>
      <p className="text-muted mb-6">Quick answers to the things customers ask most.</p>
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search FAQsâ€¦" aria-label="Search FAQs" className="w-full bg-surface border border-border rounded px-4 py-2.5 text-sm text-ink focus:border-cyan outline-none mb-5" />
      <div className="space-y-3">
        {list.map((f, i) => (
          <div key={f.q} className="border border-border rounded-lg bg-surface">
            <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} className="w-full flex justify-between items-center gap-4 text-left px-5 py-4 tex¶»§q«^