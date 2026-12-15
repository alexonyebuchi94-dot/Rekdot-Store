import { nanoid } from 'nanoid'
import Product from '../models/Product.js'
import { isDBConnected } from '../lib/db.js'
import { collection } from '../lib/collection.js'
import { seedProducts, seedCategories, FLASH_IDS } from './seed.js'

// Works two ways:
//  - MONGODB_URI set + connected -> products persist permanently in MongoDB Atlas.
//  - not set -> in-memory store seeded with the starter catalog (resets on restart).

const memProducts = new Map()
const NEW_CATS = new Set(seedCategories.map((c) => c.slug))
const DAY = 86400000

function buildSeedProducts() {
  return seedProducts.map(({ daysOld, popularity, ...p }) => ({
    ...p,
    flags: { ...p.flags, flashSale: FLASH_IDS.includes(p.id) },
    featured: popularity >= 88,
    images: [], keywords: [],
    sold: Math.round(popularity / 4),
    createdAt: new Date(Date.now() - daysOld * DAY).toISOString(),
  }))
}
if (!isDBConnected()) buildSeedProducts().forEach((p) => memProducts.set(p.id, p))

// Starter categories (admin can edit them afterwards)
export async function seedCategoriesIfEmpty() {
  const col = collection('categories')

  // Add the expanded Rekdot taxonomy without overwriting category images or
  // other settings already maintained in the admin portal.
  for (const category of seedCategories) {
    const existing = await col.get(category.id)
    if (!existing) await col.put(category)
  }

  // Move products from the previous four-category structure before removing
  // its legacy categories. Existing product IDs, stock and pricing are kept.
  const legacy = new Set(['laptop', 'desktop', 'tech-gadgets', 'gaming-gadgets'])
  const allProducts = await getAllProducts()
  for (const product of allProducts) {
    if (!legacy.has(product.category)) continue
    let category = product.category
    let sub = product.sub || ''
    if (category === 'laptop') {
      if (sub === 'laptop') { category = 'laptops'; sub = 'business-laptops' }
      else if (sub === 'laptop-accessories') category = 'accessories'
      else if (sub === 'laptop-parts') { category = 'pc-components'; sub = 'memory-storage' }
    } else if (category === 'desktop') {
      if (sub === 'desktop') {
        category = 'desktops'
        sub = /all-in-one/i.test(product.name) ? 'all-in-one-pcs' : /mini pc/i.test(product.name) ? 'mini-pcs' : /workstation/i.test(product.name) ? 'workstations' : 'desktop-pcs'
      } else if (sub === 'desktop-accessories') {
        if (/monitor/i.test(product.name)) { category = 'monitors'; sub = 'professional-monitors' }
        else { category = 'accessories'; sub = /keyboard|mouse/i.test(product.name) ? 'keyboards-mice' : 'desktop-accessories' }
      } else if (sub === 'desktop-parts') {
        category = 'pc-components'
        sub = /graphics card/i.test(product.name) ? 'graphics-cards' : /power supply|psu/i.test(product.name) ? 'power-supplies-cooling' : 'memory-storage'
      }
    } else if (category === 'tech-gadgets') {
      if (/portable ssd/i.test(product.name)) { category = 'pc-components'; sub = 'memory-storage' }
      else if (/smartwatch/i.test(product.name)) { category = 'smart-gadgets'; sub = 'wearables' }
      else if (/earbuds|headset/i.test(product.name)) { category = 'smart-gadgets'; sub = 'audio' }
      else if (/power bank/i.test(product.name)) { category = 'smart-gadgets'; sub = 'power-banks' }
      else if (/smart bulb/i.test(product.name)) { category = 'smart-gadgets'; sub = 'smart-home' }
      else { category = 'smart-gadgets'; sub = '' }
    } else if (category === 'gaming-gadgets') {
      category = 'gaming'
      sub = /controller/i.test(product.name) ? 'controllers' : 'gaming-peripherals'
    }
    await updateProduct(product.id, { category, sub })
  }

  for (const id of legacy) await col.remove(id)
}

// Runs once: the old kitchen/electronics stock is removed and the new catalog is installed.
export async function migrateCatalogV2() {
  if (!isDBConnected()) return
  const flag = collection('migrations')
  if (await flag.get('catalog-v2')) return
  const old = await Product.deleteMany({ category: { $nin: [...NEW_CATS] } })
  const left = await Product.countDocuments()
  if (left === 0) await Product.insertMany(buildSeedProducts())
  await flag.put({ id: 'catalog-v2', at: new Date().toISOString(), removedOld: old.deletedCount })
  console.log(`[db] Catalog v2 migration done (removed ${old.deletedCount} old products)`)
}

export async function seedProductsIfEmpty() {
  await seedCategoriesIfEmpty()
  if (!isDBConnected()) return
  if ((await Product.countDocuments()) === 0) {
    await Product.insertMany(buildSeedProducts())
    console.log('[db] Seeded starter product catalog into MongoDB')
  }
  await migrateCatalogV2()
}

export async function resetToStarterCatalog() {
  if (isDBConnected()) { await Product.deleteMany({}); await Product.insertMany(buildSeedProducts()) }
  else { memProducts.clear(); buildSeedProducts().forEach((p) => memProducts.set(p.id, p)) }
}

export async function getAllProducts() {
  if (isDBConnected()) return Product.find().lean()
  return [...memProducts.values()]
}
export async function getProduct(id) {
  if (isDBConnected()) return Product.findOne({ id }).lean()
  return memProducts.get(id) || null
}
export async function createProduct(data) {
  const id = nanoid(8)
  const product = { id, featured: false, createdAt: new Date().toISOString(), ...data }
  if (isDBConnected()) return (await Product.create(product)).toObject()
  memProducts.set(id, product)
  return product
}
export async function updateProduct(id, data) {
  if (isDBConnected()) return Product.findOneAndUpdate({ id }, { $set: data }, { new: true }).lean()
  const existing = memProducts.get(id)
  if (!existing) return null
  const updated = { ...existing, ...data, id }
  memProducts.set(id, updated)
  return updated
}
export async function adjustStock(id, delta, soldDelta = 0) {
  const p = await getProduct(id)
  if (!p) return null
  return updateProduct(id, { stock: Math.max(0, (p.stock || 0) + delta), sold: Math.max(0, (p.sold || 0) + soldDelta) })
}
export async function deleteProduct(id) {
  if (isDBConnected()) return (await Product.deleteOne({ id })).deletedCount > 0
  return memProducts.delete(id)
}
