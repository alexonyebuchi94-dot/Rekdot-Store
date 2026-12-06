import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { naira } from '../lib/config.js'
import { NIGERIAN_STATES, getDeliveryFee, deliveryEstimate, freeShippingOver, HEAVY_ORDER_KG } from '../lib/shipping.js'
import SEO from '../components/SEO.jsx'

export default function Cart() {
  const { items, updateQty, removeFromCart, subtotal, discount, promo, applyPromo, removePromo, freeShip, shipState, setShipState, totalWeight } = useCart()
  const navigate = useNavigate()
  const [code, setCode] = useState('')
  const [msg, setMsg] = useState(null)

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-24 text-center">
        <SEO title="Your Cart â€” Rekdot" noindex />
        <h1 className="font-display text-4xl text-ink mb-4 tracking-wide">YOUR CART IS EMPTY</h1>
        <p className="text-muted mb-8">Browse the catalog and find something worth adding.</p>
        <Link to="/shop" className="inline-block bg-cyan text-base font-semibold px-8 py-3 rounded shadow-glow">Shop Now</Link>
      </div>
    )
  }

  const delivery = shipState ? getDeliveryFee(shipState, totalWeight, subtotal, freeShip) : null
  const total = subtotal - discount + (delivery ?? 0)
  const toFree = Math.max(0, freeShippingOver() - subtotal)

  async function submitPromo(e) {
    e.preventDefault()
    setMsg(await applyPromo(code)); setCode('')
  }

  return (
    <div className=¶»§q«^