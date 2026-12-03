import React, { useState, useEffect } from 'react';
import { Database, Server, RefreshCw, Trash2, CheckCircle, Terminal, Users, Utensils, ShoppingBag } from 'lucide-react';
import { api } from '../services/api';

export default function AdminPage({ menu = [], orders = [], onDeleteMenuItem, onRefreshAll }) {
  const [dbStatus, setDbStatus] = useState(null);
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [resetMessage, setResetMessage] = useState('');

  const loadAdminData = async () => {
    try {
      setLoading(true);
      const [statusRes, custRes] = await Promise.all([
        api.getStatus(),
        api.getCustomers()
      ]);
      setDbStatus(statusRes);
      setCustomers(custRes);
    } catch (err) {
      console.error('Error loading admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAdminData();
  }, []);

  const handleReset = async () => {
    if (!window.confirm('Reset restaurantDB collections to initial demo state?')) return;
    try {
      setLoading(true);
      const res = await api.resetDemo();
      setResetMessage(res.message);
      await loadAdminData();
      await onRefreshAll();
      setTimeout(() => setResetMessage(''), 3000);
    } catch (err) {
      alert('Error resetting demo: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ paddingTop: 20 }}>
      {/* Header */}
      <div style={{
        background: '#ffffff',
        padding: '24px',
        borderRadius: 8,
        border: '1px solid var(--border-color)',
        marginBottom: 24,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 16
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 44, height: 44, borderRadius: 8, background: '#f0f9ff', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Database size={24} />
          </div>
          <div>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-main)' }}>
              Database & CRUD Management
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              Inspect collections (menu, customers, orders) & verify CRUD operations in restaurantDB
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn-secondary" onClick={loadAdminData} disabled={loading}>
            <RefreshCw size={15} />
            Refresh Data
          </button>
          <button className="btn-primary" onClick={handleReset} disabled={loading} style={{ background: '#0284c7' }}>
            <RotateCcwIcon size={15} />
            Reset Demo DB
          </button>
        </div>
      </div>

      {resetMessage && (
        <div className="alert-banner alert-success">
          <CheckCircle size={18} />
          {resetMessage}
        </div>
      )}

      {/* Database Connection Status Card */}
      <div style={{
        background: '#ffffff',
        border: '1px solid var(--border-color)',
        borderRadius: 8,
        padding: '20px 24px',
        marginBottom: 28,
        boxShadow: 'var(--shadow-sm)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, marginBottom: 16 }}>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Server size={18} color="var(--primary)" />
            Database Connection: <span style={{ color: 'var(--primary)' }}>restaurantDB</span>
          </h3>
          <span style={{
            padding: '4px 12px',
            borderRadius: 20,
            fontSize: '0.82rem',
            fontWeight: 700,
            background: dbStatus?.database?.connected ? '#ecfdf5' : '#eff6ff',
            color: dbStatus?.database?.connected ? '#065f46' : '#1e40af'
          }}>
            Mode: {dbStatus?.database?.mode || 'Active'}
          </span>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 16
        }}>
          <div style={{ background: '#f8fafc', padding: 16, borderRadius: 6, border: '1px solid var(--border-color)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              <Utensils size={16} /> menu collection
            </div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, marginTop: 4, color: 'var(--text-main)' }}>
              {dbStatus?.database?.counts?.menu ?? menu.length} items
            </div>
          </div>

          <div style={{ background: '#f8fafc', padding: 16, borderRadius: 6, border: '1px solid var(--border-color)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              <Users size={16} /> customers collection
            </div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, marginTop: 4, color: 'var(--text-main)' }}>
              {dbStatus?.database?.counts?.customers ?? customers.length} customers
            </div>
          </div>

          <div style={{ background: '#f8fafc', padding: 16, borderRadius: 6, border: '1px solid var(--border-color)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              <ShoppingBag size={16} /> orders collection
            </div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, marginTop: 4, color: 'var(--text-main)' }}>
              {dbStatus?.database?.counts?.orders ?? orders.length} orders
            </div>
          </div>
        </div>
      </div>

      {/* Customers Collection Table */}
      <div style={{
        background: '#ffffff',
        border: '1px solid var(--border-color)',
        borderRadius: 8,
        padding: '24px',
        marginBottom: 28
      }}>
        <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
          <Users size={20} color="var(--primary)" />
          Customers Collection (`customers`)
        </h3>

        {customers.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No customer documents registered yet.</p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
              <thead>
                <tr style={{ background: '#f8fafc', textAlign: 'left', borderBottom: '2px solid var(--border-color)' }}>
                  <th style={{ padding: '10px 14px' }}>Name</th>
                  <th style={{ padding: '10px 14px' }}>Mobile Number</th>
                  <th style={{ padding: '10px 14px' }}>Delivery Address</th>
                  <th style={{ padding: '10px 14px' }}>Total Orders</th>
                </tr>
              </thead>
              <tbody>
                {customers.map((c) => (
                  <tr key={c._id || c.mobileNumber} style={{ borderBottom: '1px solid var(--border-color)' }}>
                    <td style={{ padding: '12px 14px', fontWeight: 600 }}>{c.name}</td>
                    <td style={{ padding: '12px 14px' }}>{c.mobileNumber}</td>
                    <td style={{ padding: '12px 14px', color: 'var(--text-muted)' }}>{c.deliveryAddress}</td>
                    <td style={{ padding: '12px 14px', fontWeight: 700, color: 'var(--primary)' }}>{c.totalOrders || 1}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Mongosh Command Reference Card */}
      <div style={{
        background: '#0f172a',
        color: '#f8fafc',
        borderRadius: 8,
        padding: '24px',
        marginBottom: 50
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
          <Terminal size={22} color="#38bdf8" />
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#38bdf8' }}>
            Mongosh Command Reference for Minor Project Viva
          </h3>
        </div>
        <p style={{ color: '#94a3b8', fontSize: '0.88rem', marginBottom: 16 }}>
          Run these commands in <code>mongosh</code> inside Docker container <code>restaurant-mongodb</code> to demonstrate CRUD operations:
        </p>

        <pre style={{
          background: '#020617',
          padding: '16px',
          borderRadius: 6,
          fontSize: '0.84rem',
          lineHeight: 1.6,
          overflowX: 'auto',
          color: '#38bdf8',
          fontFamily: 'Consolas, monospace'
        }}>
{`// 1. Switch to database
use restaurantDB

// 2. CREATE (Insert)
db.menu.insertOne({ name: "Broccoli Pie", price: 12.99, isAvailable: true })
db.customers.insertOne({ name: "Alice", mobileNumber: "9876543210", totalOrders: 1 })
db.orders.insertOne({ customerName: "Alice", foodItem: "Broccoli Pie", quantity: 2, totalAmount: 25.98, status: "Confirmed" })

// 3. READ (Find)
db.menu.find().pretty()
db.orders.find({ status: "Confirmed" })

// 4. UPDATE
db.menu.updateOne({ name: "Broccoli Pie" }, { $set: { price: 13.99 } })
db.orders.updateOne({ customerName: "Alice" }, { $set: { status: "Delivered" } })

// 5. DELETE
db.orders.deleteOne({ status: "Cancelled" })`}
        </pre>
      </div>
    </div>
  );
}

function RotateCcwIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
      <path d="M3 3v5h5"/>
    </svg>
  );
}
