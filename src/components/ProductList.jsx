import React, { useState } from 'react'
import products from '../data/products'
import ProductCard from './ProductCard'

export default function ProductList() {
  const [query, setQuery] = useState('')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')

  const filtered = products.filter(p => {
    const matchQuery = p.name.toLowerCase().includes(query.toLowerCase()) || p.short.toLowerCase().includes(query.toLowerCase())
    const priceOk = (minPrice === '' || p.price >= Number(minPrice)) && (maxPrice === '' || p.price <= Number(maxPrice))
    return matchQuery && priceOk
  })

  return (
    <section>
      <h1 className="page-title">Products</h1>

      <div className="filters">
        <input className="search" placeholder="Search products..." value={query} onChange={e => setQuery(e.target.value)} />
        <div className="price-filters">
          <input type="number" min="0" placeholder="Min price" value={minPrice} onChange={e => setMinPrice(e.target.value)} />
          <input type="number" min="0" placeholder="Max price" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} />
        </div>
      </div>

      <div className="grid">
        {filtered.map(p => <ProductCard key={p.id} product={p} />)}
        {filtered.length === 0 && <p className="no-results">No products match your search.</p>}
      </div>

      <section id="contact" className="contact-card">
        <h2>Contact Active Network</h2>
        <p>For quotes, bulk pricing or partnership opportunities, email: <a href="mailto:info@activenetwork.example">info@activenetwork.example</a></p>
      </section>
    </section>
  )
}