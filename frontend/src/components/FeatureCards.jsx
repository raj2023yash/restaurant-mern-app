import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function FeatureCards() {
  const navigate = useNavigate();

  return (
    <div className="features-grid">
      {/* 1. About Us Card */}
      <div className="feature-card">
        <div>
          <h3>About us</h3>
          <p>We are a local, community-driven restaurant focused on healthy food.</p>
        </div>
      </div>

      {/* 2. Menu Card */}
      <div className="feature-card">
        <div>
          <h3>Menu</h3>
          <p>With a delicious listing, you have lots of tasty food to choose from.</p>
        </div>
        <button 
          className="btn-card-action"
          onClick={() => navigate('/menu')}
        >
          View Menu
        </button>
      </div>

      {/* 3. Working Hours Card */}
      <div className="feature-card">
        <div>
          <h3>Working Hours</h3>
          <p>We try to stay open so you get the food you want when you want it.</p>
        </div>
        <button 
          className="btn-card-action"
          onClick={() => navigate('/hours')}
        >
          View Hours
        </button>
      </div>
    </div>
  );
}
