import React, { useState } from 'react';
import { ShoppingBag, RefreshCw, CheckCircle, Clock, Truck, Trash2, ArrowRight } from 'lucide-react';

export default function OrdersPage({ orders = [], onRefresh, onUpdateStatus, onDeleteOrder }) {
  const [filterStatus, setFilterStatus] = useState('All');
  const [refreshing, setRefreshing] = useState(false);

  const handleRefreshClick = async () => {
    setRefreshing(true);
    await onRefresh();
    setTimeout(() => setRefreshing(false), 400);
  };

  const statuses = ['All', 'Confirmed', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled'];

  const filteredOrders = orders.filter(order => {
    if (filterStatus === 'All') return true;
    return order.status === filterStatus;
  });

  const getStatusBadge = (status) => {
    const config = {
      Pending: { bg: '#fef3c7', text: '#92400e', icon: Clock },
      Confirmed: { bg: '#e0f2fe', text: '#0369a1', icon: CheckCircle },
      Preparing: { bg: '#fef9c3', text: '#854d0e', icon: Clock },
      'Out for Delivery': { bg: '#ede9fe', text: '#6d28d9', icon: Truck },
      Delivered: { bg: '#ecfdf5', text: '#065f46', icon: CheckCircle },
      Cancelled: { bg: '#fee2e2', text: '#991b1b', icon: Trash2 }
    }[status] || { bg: '#f1f5f9', text: '#475569', icon: Clock };

    const Icon = config.icon;
    return (
      <span style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 5,
        padding: '4px 10px',
        borderRadius: 20,
        fontSize: '0.8rem',
        fontWeight: 700,
        backgroundColor: config.bg,
        color: config.text
      }}>
        <Icon size={13} />
        {status}
      </span>
    );
  };

  return (
    <div className="container" style={{ paddingTop: 20 }}>
      {/* Page Header */}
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
        <div>
          <h1 style={{ fontSize: '1.85rem', fontWeight: 800, color: 'var(--text-main)' }}>
            Customer Orders (MongoDB restaurantDB)
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
            Live orders retrieved from the Node.js/Express backend & Mongoose database.
          </p>
        </div>

        <button
          className="btn-secondary"
          onClick={handleRefreshClick}
          disabled={refreshing}
        >
          <RefreshCw size={16} className={refreshing ? 'spin' : ''} />
          {refreshing ? 'Syncing...' : 'Refresh Orders'}
        </button>
      </div>

      {/* Filter Tabs */}
      <div style={{
        display: 'flex',
        gap: 8,
        flexWrap: 'wrap',
        marginBottom: 20
      }}>
        {statuses.map(st => (
          <button
            key={st}
            onClick={() => setFilterStatus(st)}
            style={{
              padding: '6px 14px',
              borderRadius: 20,
              fontSize: '0.84rem',
              fontWeight: 600,
              background: filterStatus === st ? 'var(--primary)' : '#ffffff',
              color: filterStatus === st ? '#ffffff' : 'var(--text-muted)',
              border: '1px solid var(--border-color)'
            }}
          >
            {st}
          </button>
        ))}
      </div>

      {/* Orders List */}
      {filteredOrders.length === 0 ? (
        <div style={{
          background: '#ffffff',
          borderRadius: 8,
          border: '1px solid var(--border-color)',
          padding: 48,
          textAlign: 'center',
          color: 'var(--text-muted)'
        }}>
          <ShoppingBag size={48} style={{ margin: '0 auto 12px auto', color: 'var(--text-light)' }} />
          <h3>No Orders Found</h3>
          <p style={{ fontSize: '0.9rem', marginTop: 4 }}>
            Click "Order Now" on any menu dish to create a new order in MongoDB.
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 50 }}>
          {filteredOrders.map(order => (
            <div
              key={order._id || order.id}
              style={{
                background: '#ffffff',
                border: '1px solid var(--border-color)',
                borderRadius: 8,
                padding: '20px',
                boxShadow: 'var(--shadow-sm)',
                display: 'flex',
                flexDirection: 'column',
                gap: 12
              }}
            >
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 10,
                borderBottom: '1px solid #f1f5f9',
                paddingBottom: 10
              }}>
                <div>
                  <span style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--text-main)', marginRight: 10 }}>
                    {order.customerName}
                  </span>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    📞 {order.mobileNumber}
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  {getStatusBadge(order.status)}
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {order.createdAt ? new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Recent'}
                  </span>
                </div>
              </div>

              {/* Order Details Body */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: 14,
                fontSize: '0.9rem'
              }}>
                <div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.78rem', textTransform: 'uppercase', fontWeight: 700 }}>
                    Food Item & Quantity
                  </div>
                  <div style={{ fontWeight: 600, color: 'var(--text-main)', marginTop: 2 }}>
                    {order.foodItem} × {order.quantity}
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    @ ${Number(order.price || 0).toFixed(2)} each
                  </div>
                </div>

                <div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.78rem', textTransform: 'uppercase', fontWeight: 700 }}>
                    Delivery Address
                  </div>
                  <div style={{ color: 'var(--text-main)', marginTop: 2 }}>
                    {order.deliveryAddress}
                  </div>
                </div>

                <div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.78rem', textTransform: 'uppercase', fontWeight: 700 }}>
                    Total Calculation (Price × Qty)
                  </div>
                  <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--primary)', marginTop: 2 }}>
                    ${Number(order.totalAmount).toFixed(2)}
                  </div>
                </div>
              </div>

              {/* Action Controls for Interactive Demo */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingTop: 10,
                borderTop: '1px solid #f8fafc',
                flexWrap: 'wrap',
                gap: 10
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>Update Status:</span>
                  <select
                    value={order.status}
                    onChange={(e) => onUpdateStatus(order._id || order.id, e.target.value)}
                    style={{
                      fontSize: '0.82rem',
                      padding: '4px 8px',
                      borderRadius: 4,
                      border: '1px solid var(--border-color)'
                    }}
                  >
                    <option value="Confirmed">Confirmed</option>
                    <option value="Preparing">Preparing</option>
                    <option value="Out for Delivery">Out for Delivery</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>

                <button
                  onClick={() => onDeleteOrder(order._id || order.id)}
                  style={{
                    background: 'transparent',
                    color: 'var(--danger)',
                    fontSize: '0.82rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                    padding: '4px 8px'
                  }}
                  title="Delete Order (CRUD Delete Demo)"
                >
                  <Trash2 size={14} />
                  Delete Order
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
