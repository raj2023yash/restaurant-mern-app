import React from 'react';
import WorkingHours from '../components/WorkingHours';
import { MapPin, Phone, Mail } from 'lucide-react';

export default function HoursPage() {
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
          Location & Operating Hours
        </h1>
        <p style={{ color: 'var(--text-muted)' }}>
          We look forward to serving you healthy, flavorful dishes throughout the week.
        </p>
      </div>

      {/* Dedicated Hours Component */}
      <WorkingHours />

      {/* Restaurant Contact & Dine-In Information */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: 20,
        marginBottom: 40
      }}>
        <div style={{ background: '#ffffff', padding: 24, borderRadius: 8, border: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12, color: 'var(--primary)' }}>
            <MapPin size={22} />
            <h3 style={{ fontSize: '1.1rem', color: 'var(--text-main)' }}>Location</h3>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
            108 Harmony Square, Sector 14<br />
            New Delhi, 110001
          </p>
        </div>

        <div style={{ background: '#ffffff', padding: 24, borderRadius: 8, border: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12, color: 'var(--primary)' }}>
            <Phone size={22} />
            <h3 style={{ fontSize: '1.1rem', color: 'var(--text-main)' }}>Phone Reservations</h3>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
            +91 98765 43210<br />
            Available during working hours
          </p>
        </div>

        <div style={{ background: '#ffffff', padding: 24, borderRadius: 8, border: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12, color: 'var(--primary)' }}>
            <Mail size={22} />
            <h3 style={{ fontSize: '1.1rem', color: 'var(--text-main)' }}>Direct Inquiries</h3>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
            contact@whatsfarefair.com<br />
            catering@whatsfarefair.com
          </p>
        </div>
      </div>
    </div>
  );
}
