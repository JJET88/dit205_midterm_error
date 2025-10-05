"use client"
import React from 'react'
import ProductList from '@/components/ProductList'

export default function page() {
  return (
    <div>
      <h1>Products</h1>
      <a href={`/products/create`}>Create Product</a>

      <ProductList />
    </div>
  )
}

