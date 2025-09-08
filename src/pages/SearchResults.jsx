import React from 'react'
import { useLocation } from 'react-router-dom'
import { offers, brands } from '../data.js'
import OfferCard from '../components/OfferCard.jsx'

export default function SearchResults() {
  const { search } = useLocation()
  const q = new URLSearchParams(search).get('q') || ''
  const ql = q.toLowerCase()
  const results = offers.filter(o => o.title.toLowerCase().includes(ql) || brands.find(b => b.slug === o.brand)?.name.toLowerCase().includes(ql))

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-semibold mb-4">Search results for "{q}"</h1>
      {results.length === 0 ? <p>No results found.</p> : <div className="grid md:grid-cols-3 gap-4">{results.map(o => <OfferCard key={o.id} offer={o} />)}</div>}
    </div>
  )
}
