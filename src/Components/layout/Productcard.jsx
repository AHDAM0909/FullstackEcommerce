import React from 'react'
import { Link } from 'react-router-dom'
import './productcard.css'

const Productcard = ({ product }) => {
  // // Render star rating
  // const renderStars = (rating) => {
  //   return '★'.repeat(rating) + '☆'.repeat(5 - rating)
  

  return (
    <div className="product-card">
      {/* Image Container */}
      <div className="product-card-image-container">
        {product.image && (
          <img
            src={product.image}
            alt={product.name}
            className="product-card-image"
          />
        ) }

       
      </div>

      {/* Content */}
      <div className="product-card-content">
        
        {/* Category */}
        {product.category && (
          <p className="product-category">{product.category}</p>
        )}

        {/* Product Name */}
        <h3 className="product-card-name">{product.name}</h3>

        {/* Rating */}
        {product.rating && (
          <div className="product-rating">
            <span className="product-stars">{renderStars(product.rating)}</span>
            {product.reviews && (
              <span className="product-reviews">({product.reviews})</span>
            )}
          </div>
        )}

        {/* Description */}
        {product.description && (
          <p className="product-description">{product.description}</p>
        )}

        {/* Price */}
        <div className="product-price-section">
          <p className="product-price">${product.price}</p>
          
        </div>

        {/* Actions */}
        <div className="product-card-actions">
          <Link
            to={`/product/${product.id}`}
            className="btn btn-primary"
          >
            View details
          </Link>
          <button
            className="btn btn-secondary"
            onClick={() => {
              // Handle add to cart
              console.log(`Added ${product.name} to cart`)
            }}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}

export default Productcard