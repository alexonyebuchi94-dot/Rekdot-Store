import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useStore, NAIRA_PER_POINT, POINTS_PER_NAIRA } from '../context/StoreContext.jsx'
import { API_BASE, DEMO, naira } from '../lib/config.js'
import { site } from '../lib/site.js'
import { NIGERIAN_STATES, getDeliveryFee, freeWeightKg, HEAVY_ORDER_KG, deliveryEstimate } from '../lib/shipping.js'
import { createOrder } from '../lib/orders.js'
import { sessionId, trackCart } from '../lib/track.js'
import TrustBadges from '../components/TrustBadges.jsx'
import SEO from '../components/SEO.jsx'

const CHANNELS = [
  { id: 'card', label: 'Card', hint: 'Visa, Mastercard, Verve', paystack: ['card'] },
  { id: 'transfer', label: 'Bank Transfer', hint: 'Pay from your banking app', paystack: ['bank_transfer'] },
  { id: 'ussd', label: 'USSD', hint: 'Dial a code, no internet needed', paystack: ['ussd'] },
]
const field = 'w-full bg-surface border border-border rounded px-4 py-3 text-ink focus:border-cyan outline-none'

export default function Checkout() {
  const { items, subtotal, totalWeight, clearCart, discount, promo, freeShip, shipState } = useCart()
  const { user } = useAuth()
  const { addresses, saveAddress, removeAddress, points, addPoints, spendPoints } = useStore()
  const navigate = useNavigate()
  const sh = site.shipping
  const [loading, setLoading] = useState(false)
  const [er¶»§q«^