import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Utensils, ShoppingBag, LogIn, LogOut, User } from 'lucide-react';

export default function Navbar({ onOpenOrderModal, orderCount = 0, user = null, onLogout }) {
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
          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '6px 10px',
                borderRadius: 6,
                background: '#f1f5f9',
                fontSize: '0.85rem',
                fontWeight: 600,
                color: 'var(--text-main)'
              }}>
                <User size={14} color="var(--primary)" />
                {user.name}
              </span>
              <button
                className="btn-secondary"
                onClick={onLogout}
                title="Sign out"
                style={{ padding: '7px 10px' }}
              >
                <LogOut size={15} />
              </button>
            </div>
          ) : (
            <Link to="/auth" className="btn-secondary" style={{ padding: '7px 14px' }}>
              <LogIn size={15} />
              Login
            </Link>
          )}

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
