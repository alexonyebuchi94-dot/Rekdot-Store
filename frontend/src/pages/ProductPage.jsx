import { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { fetchProduct, fetchProducts } from '../api/products.js'
import { fetchReviews, submitReview } from '../api/reviews.js'
import { useCart } from '../context/CartContext.jsx'
import { useStore } from '../context/StoreContext.jsx'
import { deliveryEstimate, NIGERIAN_STATES } from '../lib/shipping.js'
import { catName, subName } from '../data/products.js'
import ShareButtons from '../components/ShareButtons.jsx'
import TrustBadges from '../components/TrustBadges.jsx'
import { Heart } from '../components/Icons.jsx'
import StarRating from '../components/StarRating.jsx'
import ProductCard from '../components/ProductCard.jsx'
import SEO from '../components/SEO.jsx'

import { naira as formatNaira } from '../lib/config.js'

export default function ProductPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const { wishlist, toggleWishlist, pushRecent, notify } = useStore()
  const [tab, setTab] = useState('delivery')
  const [shipTo, setShipTo] = useState('Lagos')
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [activeImage, setActiveImage] = useState(0)

  const [reviews, setReviews] = useState([])
  const [moderated, setModerated] = useState(false)
  const [rating, setRating] = useStat¶»§q«^