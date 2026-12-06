import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { fetchAllReviews, submitReview } from '../api/reviews.js'
import { products } from '../data/products.js'
import StarRating from '../components/StarRating.jsx'
import SEO from '../components/SEO.jsx'

export default function Reviews() {
  const [reviews, setReviews] = useState([])
  const [form, setForm] = useState({ productId: products[0].id, name: '', rating: 0, comment: '' })
  const [status, setStatus] = useState('idle')
  const load = () => fetchAllReviews().then(setReviews)
  useEffect(() => { load() }, [])

  const avg = reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0
  const input = 'w-full bg-base border border-border rounded px-4 py-3 text-sm text-ink focus:border-cyan outline-none'

  async function submit(e) {
    e.preventDefault()
    if (!form.rating) return
    setStatus('sending')
    const saved = await submitReview(form.productId, { name: form.name, rating: form.rating, comment: form.comment })
    setForm({ ...form, name: '', rating: 0, comment: '' }); setStatus(saved?.moderated ? 'moderated' : 'sent'); load()
    setTimeout(() => setStatus('idle'), 4000)
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14">
      <SEO title="Customer Reviews â€” Rekdot" description="See what Rekdot customers say, and share your own review." path="/reviews" />
      <h1 className="font-display text-4xl sm:text-5xl text-ink mb-2 tra¶»§q«^