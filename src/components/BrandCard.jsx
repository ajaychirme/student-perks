import React from 'react'
import { Link } from 'react-router-dom'

export default function BrandCard({ brand }) {
  return (
    <Link to={`/brand/${brand.slug}`} className="border rounded-xl p-4 shadow-sm hover:shadow-md transition bg-white flex flex-col items-center">
      <img src={brand.logo} alt={brand.name} className="h-12 mb-2" />
      <span className="font-medium">{brand.name}</span>
    </Link>
  )
}
