import React from 'react';
import Banner from '../components/Banner';
import FeatureCards from '../components/FeatureCards';
import MenuSection from '../components/MenuSection';
import WorkingHours from '../components/WorkingHours';

export default function LandingPage({ menu, onOrder, onOpenAddModal }) {
  return (
    <div className="container">
      {/* 1. Large food/vegetable banner image with overlay pill */}
      <Banner />

      {/* 2. Short description of restaurant */}
      <div style={{
        maxWidth: 720,
        margin: '0 auto 28px auto',
        textAlign: 'center',
        padding: '0 12px'
      }}>
        <h2 style={{
          fontFamily: 'var(--font-serif)',
          fontSize: '1.85rem',
          color: 'var(--text-main)',
          marginBottom: 10
        }}>
          Fresh Ingredients, Honest Flavors
        </h2>
        <p style={{
          color: 'var(--text-muted)',
          fontSize: '1.05rem',
          lineHeight: 1.6
        }}>
          We are a local, community-driven restaurant focused on healthy food, sustainable sourcing, and comforting recipes crafted with care.
        </p>
      </div>

      {/* 3. Three feature sections: About Us, Our Menu & Working Hours */}
      <FeatureCards />

      {/* 4. Responsive Menu Section (Displays Broccoli Pie, Eggplant Smoothie, Watermelon Sushi + more) */}
      <MenuSection 
        menu={menu} 
        onOrder={onOrder} 
        onOpenAddModal={onOpenAddModal} 
      />

      {/* 5. Separate Working Hours Component */}
      <WorkingHours />
    </div>
  );
}
