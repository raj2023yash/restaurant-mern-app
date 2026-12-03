import React from 'react';
import { Utensils, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div className="brand-logo-icon" style={{ width: 30, height: 30 }}>
              <Utensils size={16} />
            </div>
            <div>
              <strong style={{ color: 'var(--text-main)', fontSize: '1.1rem' }}>What's Fare Fair</strong>
              <div style={{ fontSize: '0.78rem' }}>Wholesome, healthy, community-driven dining</div>
            </div>
          </div>

          <div style={{ textAlign: 'right', fontSize: '0.85rem' }}>
            <span style={{
              display: 'inline-block',
              background: '#f1f5f9',
              padding: '4px 10px',
              borderRadius: 6,
              fontWeight: 600,
              color: 'var(--primary-dark)'
            }}>
              CSE 3395 • Minor Project: Restaurant MERN Stack
            </span>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid var(--border-color)',
          paddingTop: 16,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
          fontSize: '0.8rem'
        }}>
          <div>
            &copy; {new Date().getFullYear()} What's Fare Fair. All rights reserved.
          </div>
          <div style={{ display: 'flex', gap: 16 }}>
            <span>MongoDB (restaurantDB)</span>
            <span>Express.js</span>
            <span>React.js</span>
            <span>Node.js</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
