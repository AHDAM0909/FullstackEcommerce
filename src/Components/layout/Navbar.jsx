import React from 'react'
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../../Context/AuthContext.jsx';
import './Navbar.css';

const Navbar = () => {
     const { user, logout } = useAuth()
  return (
   <nav className="tnc-navbar">
  <div className="tnc-navbar-container">

    <Link to="/" className="tnc-navbar-brand">
      TNC
    </Link>

    <div className="tnc-navbar-links">
      <Link to="/home" className="tnc-navbar-link">
        Home
      </Link>

      <Link to="/checkout" className="tnc-navbar-link">
        Cart
      </Link>
    </div>

    <div className="tnc-navbar-auth">
      {!user ? (
        <div className="tnc-navbar-auth-links">

          <Link to="/login" className="tnc-navbar-login">
            Login
          </Link>

          <Link to="/signup" className="tnc-navbar-signup">
            Signup
          </Link>

        </div>
      ) : (
        <div className="tnc-navbar-user">

          <span className="tnc-navbar-greeting">
            Hello, {user.email}
          </span>

          <button
            className="tnc-navbar-logout"
            onClick={logout}
          >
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