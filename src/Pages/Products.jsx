import React from 'react'
import { useParams } from 'react-router-dom';
import { products } from '../data/product.js';
const Products = () => {
  const {id} = useParams();
  const product = products.find((product) =>{ return product.id === parseInt(id); });
  return (
    <div>
      {product ? (
        <div>
          <h2>{product.name}</h2>
          <p>{product.description}</p>
          <p>Price: ${product.price.toFixed(2)}</p>
        </div>
      ) : (
        <p>Product not found</p>
      )}
    </div>
  )
}

export default Products
