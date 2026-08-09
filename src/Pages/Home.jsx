import React from 'react'
import Productcard from '../Components/layout/Productcard'
import { products } from '../data/product.js';
import './home.css'
import Navbar from '../Components/layout/Navbar.jsx';
const Home = () => {
  return (
    <>
 
    <div className="home-container">
      <div className="home-hero">
        <h1 className="home-title">Welcome to TNC</h1>
        <p className="home-subtitle">
          Discover amazing products at great prices
        </p>
      </div>
      <div className="container">
        <h2 className="page-title">Our Products</h2>
        <div className="product-grid">
          {products.map((product) => (
            <Productcard product={product} key={product.id} />
          ))}
        </div>
      </div>
    </div>
</>
  )
}

export default Home