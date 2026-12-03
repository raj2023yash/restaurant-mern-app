import React, { useState } from 'react';
import { ShoppingBag, Search, Plus } from 'lucide-react';

export default function MenuSection({ menu = [], onOrder, onOpenAddModal }) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...new Set(menu.map(item => item.category).filter(Boolean))];

  const filteredMenu = menu.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase()) ||
                          item.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <section id="menu-section">
      <div className="section-header">
        <h2>Our Menu</h2>
        <p>Fresh, healthy, and thoughtfully prepared every single day</p>
      </div>

      {/* Filter and Search Bar */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 16,
        marginBottom: 28,
        background: '#ffffff',
        padding: '16px 20px',
        borderRadius: 8,
        border: '1px solid var(--border-color)'
      }}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                padding: '6px 14px',
                borderRadius: 20,
                fontSize: '0.85rem',
                fontWeight: 600,
                background: selectedCategory === cat ? 'var(--primary)' : '#f1f5f9',
                color: selectedCategory === cat ? '#ffffff' : 'var(--text-muted)',
                transition: 'all 0.15s ease'
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ position: 'relative', width: 220 }}>
            <Search size={16} style={{ position: 'absolute', left: 10, top: 11, color: 'var(--text-muted)' }} />
            <input
              type="text"
              placeholder="Search dishes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="form-input"
              style={{ paddingLeft: 32, paddingBottom: 6, paddingTop: 6, fontSize: '0.88rem' }}
            />
          </div>

          {onOpenAddModal && (
            <button
              className="btn-secondary"
              onClick={onOpenAddModal}
              title="Add new dish to menu"
            >
              <Plus size={16} />
              Add Dish
            </button>
          )}
        </div>
      </div>

      {/* Food Items Grid (matches screenshot 2) */}
      {filteredMenu.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text-muted)' }}>
          <p>No dishes match your filter.</p>
        </div>
      ) : (
        <div className="menu-grid">
          {filteredMenu.map((item) => (
            <div key={item._id || item.id || item.name} className="food-card">
              <div className="food-image-wrapper">
                <img
                  src={item.image}
                  alt={item.name}
                  className="food-image"
                  onError={(e) => {
                    e.target.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80";
                  }}
                />
                {item.category && (
                  <span className="food-category-badge">{item.category}</span>
                )}
              </div>

              <div className="food-content">
                <h3 className="food-title">{item.name}</h3>
                <p className="food-desc">{item.description}</p>

                <div className="food-footer">
                  <div className="food-price">${Number(item.price).toFixed(2)}</div>
                  <button
                    className="btn-order-now"
                    onClick={() => onOrder(item)}
                  >
                    Order Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
