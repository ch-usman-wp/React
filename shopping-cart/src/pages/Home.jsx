import React from 'react'
import ProductList from '../Component/ProductList'



export const Home=()=> {
  return (
    <div>
    <div className="container mt-4">
      <h1 className="mb-4">Shop Products</h1>
      <ProductList />   
    </div>
    </div>
  )
}

