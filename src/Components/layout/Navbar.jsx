import React from 'react'
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../../Context/AuthContext.jsx';

import './navbar.css';
const Navbar = () => {
     const { user, logout } = useAuth()
  return (
    
     <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          TNC
        </Link>
        <div className="navbar-links">
          <Link to="/home" className="navbar-link">
            Home
          </Link>
          <Link to="/checkout" className="navbar-link">
            Cart
          </Link>
        </div>
        <div className="navbar-auth">
          {!user? (
            <div className="navbar-auth-links">
              <Link to="/login" className="btn btn-secondary">
                Login
              </Link>
              <Link to="/signup" className="btn btn-primary">
                Signup
              </Link>
            </div>
          ) : (
            <div className="navbar-user">
              <span className="navbar-greeting">Hello, {user.email}</span>
              <button className="btn btn-secondary" onClick={logout}>
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}



export default Navbar