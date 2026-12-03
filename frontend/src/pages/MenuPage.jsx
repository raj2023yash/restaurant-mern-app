import React from 'react';
import MenuSection from '../components/MenuSection';

export default function MenuPage({ menu, onOrder, onOpenAddModal }) {
  return (
    <div className="container" style={{ paddingTop: 20 }}>
      <div style={{
        background: '#ffffff',
        padding: '24px',
        borderRadius: 8,
        border: '1px solid var(--border-color)',
        marginBottom: 24,
        textAlign: 'center'
      }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: 6 }}>
          Full Restaurant Menu
        </h1>
        <p style={{ color: 'var(--text-muted)' }}>
          Explore our dishes, handcrafted juices, and organic pastries. Click "Order Now" on any item to order!
        </p>
      </div>

      <MenuSection 
        menu={menu} 
        onOrder={onOrder} 
        onOpenAddModal={onOpenAddModal} 
      />
    </div>
  );
}
