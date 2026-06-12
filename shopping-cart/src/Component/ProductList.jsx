import React from 'react'
import { ProductCard } from './ProductCard'

const products = [  
    { id: 1, name: 'Laptop', price: 800 },
    { id: 2, name: 'Phone', price: 500 },
    { id: 3, name: 'Headphones', price: 100 },
    { id: 4, name: 'Smartwatch', price: 200 },
  ]
export const ProductList =()=> {
  return (
    <div>
        <div className="row">
            {products.map((p)=>(
                <div className="col-md-3 mb-4" key={p.id}>
                    <ProductCard product={p}/>
                </div>
            ))}
        <div className="col-md-3 mb-4">
            <ProductCard />
        </div>
        
      </div>
    </div>
  )
}

export default ProductList