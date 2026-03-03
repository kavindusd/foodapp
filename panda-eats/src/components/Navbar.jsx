import React from 'react';
import { NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { cartItems } = useCart();
  
  const totalItems = cartItems.reduce((acc, item) => acc + item.qty, 0);
  return (
    <nav className="container-fluid d-flex align-items-center justify-content-between py-3 px-4">
      
      <div className="navbar-brand d-flex align-items-center">
        <span className="logo-icon me-2">🐾</span> 
        <span className="brand-text fw-bold" style={{color: '#ff9f43'}}>PandaEats</span>
      </div>

      <div className="custom-navbar-pill d-flex align-items-center shadow-sm">
        <NavLink to="/" className="nav-link-item" end>
          Home
        </NavLink>
        <NavLink to="/foods" className="nav-link-item">
          Foods
        </NavLink>
        <NavLink to="/contact" className="nav-link-item">
          Contact
        </NavLink>
      </div>

      <div className="cart-container">
        <NavLink to="/cart" className="text-dark position-relative text-decoration-none">
          <i className="bi bi-cart3 fs-4"></i>
          
          {totalItems > 0 && (
            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style={{fontSize: '0.6rem'}}>
              {totalItems}
            </span>
          )}
        </NavLink>
      </div>

    </nav>
  );
};

export default Navbar;  