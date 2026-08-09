import React from 'react'
import { Link } from 'react-router-dom'
import './productcard.css'
const Productcard = ({ product }) => {
  return (
    <div className="product-card">
      <img
        src={product.image}
        alt={product.name}
        className="product-card-image"
      />
      <div className="product-card-content">
        <h3 className="product-card-name">{product.name}</h3>
        <p className="product-card-price">${product.price}</p>
        <div className="product-card-actions">
          {/* <Link className="btn btn-secondary" to={`/products/${product.id}`}>
            View Details
          </Link> */}
          <button
            className="btn btn-primary"
            // onClick={() => addToCart(product.id)}
          >
           view details {/* Add to Cart {productQuantityLabel} */}
          </button>
          <button
            className="btn btn-secondary"
            // onClick={() => removeFromCart(product.id)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}

export default Productcard
