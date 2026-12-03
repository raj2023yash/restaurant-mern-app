import React from 'react';

export default function Banner() {
  return (
    <div className="hero-banner-wrapper">
      <div className="banner-img-container">
        {/* Fresh vegetable harvest image matching the screenshot */}
        <img
          src="https://images.unsplash.com/photo-1610348725531-843dff563e2c?auto=format&fit=crop&w=1400&q=80"
          alt="Fresh vegetables banner - What's Fare Fair"
          className="banner-img"
        />
        <div className="banner-overlay">
          <div className="banner-pill">
            Welcome to What's Fare Fair
          </div>
        </div>
      </div>
    </div>
  );
}
