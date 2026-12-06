import { useState } from 'react'
import { Link } from 'react-router-dom'
import SupportChat from '../components/SupportChat.jsx'
import SEO from '../components/SEO.jsx'
import { API_BASE, DEMO } from '../lib/config.js'
import { site } from '../lib/site.js'

export default function CustomerService() {
  const [form, setForm] = useState({ name: '', email: '', orderId: '', topic: 'Order help', message: '' })
  const [status, setStatus] = useState('idle')
  const set = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const input = 'w-full bg-base border border-border rounded px-4 py-3 text-ink focus:border-cyan outline-none'

  async function submit(e) {
    e.preventDefault(); setStatus('sending')
    try {
      if (!DEMO) {
        const res = await fetch(`${API_BASE}/api/contact`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: form.name, email: form.email, topic: form.topic, orderId: form.orderId, message: form.message }) })
        if (!res.ok) throw new Error()
      }
      setStatus('sent'); setForm({ name: '', email: '', orderId: '', topic: 'Order help', message: '' })
    } catch { setStatus('error') }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
      <SEO title="Customer Service â€” Rekdot" description="Get help fast: AI assistant, live human chat, WhatsApp, phone and a follow-up form." path="/customer-service" />
      <h1 className="font-display text-4xl sm:text-5xl text-ink¶»§q«^