import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Utensils, Clock, ShoppingBag, Database, Home, PlusCircle } from 'lucide-react';

export default function Navbar({ onOpenOrderModal, orderCount = 0 }) {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <header className="navbar">
      <div className="container nav-content">
        <Link to="/" className="nav-brand">
          <div className="brand-logo-icon">
            <Utensils size={20} />
          </div>
          <div className="brand-text">
            <h1>What's Fare Fair</h1>
            <span className="brand-tagline">Organic & Healthy Cuisine</span>
          </div>
        </Link>

        <nav className="nav-links">
          <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>
            Home
          </Link>
          <Link to="/menu" className={`nav-link ${isActive('/menu') ? 'active' : ''}`}>
            Our Menu
          </Link>
          <Link to="/hours" className={`nav-link ${isActive('/hours') ? 'active' : ''}`}>
            Working Hours
          </Link>
          <Link to="/orders" className={`nav-link ${isActive('/orders') ? 'active' : ''}`}>
            Live Orders
            {orderCount > 0 && <span className="badge" style={{ marginLeft: 6 }}>{orderCount}</span>}
          </Link>
          <Link to="/admin" className={`nav-link ${isActive('/admin') ? 'active' : ''}`}>
            Database & CRUD
          </Link>
        </nav>

        <div className="nav-actions">
          <button 
            className="btn-primary"
            onClick={() => onOpenOrderModal(null)}
          >
            <ShoppingBag size={16} />
            Order Now
          </button>
        </div>
      </div>
    </header>
  );
}
