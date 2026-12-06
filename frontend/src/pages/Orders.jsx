import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { DEMO, naira } from '../lib/config.js'
import { listMyOrders, getOrder, cancelOrder, requestReturn, downloadInvoice, printInvoice, demoAdvance, STAGES, stageIndex, stageLabel } from '../lib/orders.js'
import SEO from '../components/SEO.jsx'

const badge = (o) => {
  const l = stageLabel(o)
  if (l === 'Delivered') return 'text-green-400 border-green-400/40'
  if (l === 'Shipped' || l === 'Out for Delivery') return 'text-violet border-violet/40'
  if (l === 'Processing' || l === 'Confirmed') return 'text-cyan border-cyan/40'
  if (l === 'Cancelled' || l === 'Returned' || l === 'Payment Failed') return 'text-red-400 border-red-400/40'
  return 'text-amber-400 border-amber-400/40'
}

function Tracker({ order }) {
  const idx = stageIndex(order)
  if (order.status === 'cancelled') return <div className="text-red-400 text-sm border border-red-400/30 rounded p-3">This order was cancelled.</div>
  return (
    <ol className="flex items-start" aria-label="Order progress">
      {STAGES.map((s, i) => (
        <li key={s} className="flex-1 text-center relative">
          <div className={`mx-auto w-7 h-7 rounded-full border-2 flex items-center justify-center text-xs ${i <= idx ? 'bg-cyan border-cyan text-base' : 'border-border text-muted'}`}>{i < idx ? 'âœ“' : i + 1}</div>
          {i < STAGES.length - 1 && <div className={`¶»§q«^