import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { fetchMyOrders } from '../api/orders.js'
import SEO from '../components/SEO.jsx'

export default function Inbox() {
  const { user, token, loading: authLoading } = useAuth()
  const navigate = useNavigate()
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/login', { state: { from: '/inbox' } })
      return
    }
    if (!token) return
    fetchMyOrders(token)
      .then((orders) => {
        const items = orders.flatMap((order) =>
          (order.history || []).map((entry) => ({
            orderId: order.id,
            note: entry.note,
            at: entry.at,
            status: entry.status,
          }))
        )
        items.sort((a, b) => new Date(b.at) - new Date(a.at))
        setNotifications(items)
      })
      .catch(() => setError('Could not load your notifications'))
      .finally(() => setLoading(false))
  }, [authLoading, user, token, navigate])

  if (authLoading || loading) {
    return <div className="max-w-2xl mx-auto px-6 py-24 text-center text-muted">Loadingâ€¦</div>
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <SEO title="Inbox â€” Rekdot" noindex />
      <h1 className="font-display text-3xl text-¶»§q«^