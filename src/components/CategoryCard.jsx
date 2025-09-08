import React from 'react'
import { Link } from 'react-router-dom'

export default function CategoryCard({ category }) {
  return (
    <Link to={`/category/${category.slug}`} className="border rounded-xl p-4 shadow-sm hover:shadow-md transition bg-white text-center">
      <span className="font-medium">{category.name}</span>
    </Link>
  )
}
