import React, { useState, useEffect } from 'react';
import { X, CheckCircle, ShoppingBag, Calculator } from 'lucide-react';

export default function OrderFormModal({ isOpen, onClose, selectedFood, menu = [], onOrderPlaced }) {
  const [customerName, setCustomerName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [foodItem, setFoodItem] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [placedOrder, setPlacedOrder] = useState(null);

  // Initialize or update selected food item
  useEffect(() => {
    if (selectedFood) {
      setFoodItem(selectedFood.name);
    } else if (menu.length > 0 && !foodItem) {
      setFoodItem(menu[0].name);
    }
  }, [selectedFood, menu]);

  if (!isOpen) return null;

  // Find active food object and its price
  const activeItem = menu.find(i => i.name === foodItem) || selectedFood;
  const unitPrice = activeItem ? Number(activeItem.price) : 0;
  
  // Calculate: Total Amount = Price * Quantity
  const totalAmount = (unitPrice * Math.max(1, parseInt(quantity, 10) || 1)).toFixed(2);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Form Validations
    if (!customerName.trim()) {
      setError('Please enter your Customer Name.');
      return;
    }
    if (!mobileNumber.trim() || !/^\d{10}$/.test(mobileNumber.trim().replace(/[-\s]/g, ''))) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!foodItem) {
      setError('Please select a food item.');
      return;
    }
    if (quantity < 1) {
      setError('Quantity must be at least 1.');
      return;
    }
    if (!deliveryAddress.trim()) {
      setError('Please enter your delivery address.');
      return;
    }

    setLoading(true);
    try {
      const orderPayload = {
        customerName: customerName.trim(),
        mobileNumber: mobileNumber.trim(),
        foodItem,
        price: unitPrice,
        quantity: parseInt(quantity, 10),
        totalAmount: parseFloat(totalAmount),
        deliveryAddress: deliveryAddress.trim()
      };

      const result = await onOrderPlaced(orderPayload);
      setPlacedOrder(result);
    } catch (err) {
      setError(err.message || 'Error submitting order');
    } finally {
      setLoading(false);
    }
  };

  const resetAndClose = () => {
    setPlacedOrder(null);
    setCustomerName('');
    setMobileNumber('');
    setQuantity(1);
    setDeliveryAddress('');
    setError('');
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={resetAndClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <ShoppingBag size={20} color="var(--primary)" />
            <h3>{placedOrder ? 'Order Confirmed!' : 'Place Food Order'}</h3>
          </div>
          <button className="modal-close-btn" onClick={resetAndClose}>
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          {/* Conditional Rendering: Success Screen */}
          {placedOrder ? (
            <div style={{ textAlign: 'center', padding: '16px 8px' }}>
              <div style={{ color: 'var(--success)', display: 'flex', justifyContent: 'center', marginBottom: 12 }}>
                <CheckCircle size={54} />
              </div>
              <h4 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: 6 }}>Thank You, {placedOrder.customerName}!</h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginBottom: 20 }}>
                Your order for <strong>{placedOrder.quantity}x {placedOrder.foodItem}</strong> has been received and saved to MongoDB (restaurantDB).
              </p>

              {/* Order Receipt Box */}
              <div style={{
                background: '#f8fafc',
                border: '1px solid var(--border-color)',
                borderRadius: 8,
                padding: '16px 20px',
                textAlign: 'left',
                marginBottom: 24,
                fontSize: '0.9rem'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ color: 'var(--text-muted)' }}>Order ID:</span>
                  <span style={{ fontWeight: 600 }}>{placedOrder._id || placedOrder.id}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ color: 'var(--text-muted)' }}>Mobile Number:</span>
                  <span style={{ fontWeight: 600 }}>{placedOrder.mobileNumber}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ color: 'var(--text-muted)' }}>Delivery Address:</span>
                  <span style={{ fontWeight: 600 }}>{placedOrder.deliveryAddress}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ color: 'var(--text-muted)' }}>Status:</span>
                  <span style={{ fontWeight: 700, color: 'var(--primary)' }}>{placedOrder.status || 'Confirmed'}</span>
                </div>
                <div style={{ borderTop: '1px dashed var(--border-color)', marginTop: 12, paddingTop: 10, display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontWeight: 700 }}>Total Paid:</span>
                  <span style={{ fontWeight: 800, color: 'var(--primary)', fontSize: '1.15rem' }}>${Number(placedOrder.totalAmount).toFixed(2)}</span>
                </div>
              </div>

              <button className="btn-place-order" onClick={resetAndClose}>
                Done & Continue Browsing
              </button>
            </div>
          ) : (
            /* Order Input Form */
            <form onSubmit={handleSubmit}>
              {error && (
                <div style={{
                  background: '#fef2f2',
                  border: '1px solid #fecaca',
                  color: '#b91c1c',
                  padding: '10px 14px',
                  borderRadius: 6,
                  fontSize: '0.88rem',
                  marginBottom: 16
                }}>
                  {error}
                </div>
              )}

              {/* Customer Name */}
              <div className="form-group">
                <label className="form-label">Customer Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alice Johnson"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="form-input"
                />
              </div>

              {/* Mobile Number */}
              <div className="form-group">
                <label className="form-label">Mobile Number</label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. 9876543210 (10 digits)"
                  value={mobileNumber}
                  onChange={(e) => setMobileNumber(e.target.value)}
                  className="form-input"
                />
              </div>

              {/* Food Item & Quantity Row */}
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Food Item</label>
                  <select
                    value={foodItem}
                    onChange={(e) => setFoodItem(e.target.value)}
                    className="form-select"
                  >
                    {menu.map((dish) => (
                      <option key={dish.name} value={dish.name}>
                        {dish.name} (${Number(dish.price).toFixed(2)})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Quantity</label>
                  <div className="qty-control">
                    <button
                      type="button"
                      className="qty-btn"
                      onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    >
                      -
                    </button>
                    <input
                      type="number"
                      min="1"
                      max="99"
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value, 10) || 1))}
                      className="qty-input"
                    />
                    <button
                      type="button"
                      className="qty-btn"
                      onClick={() => setQuantity(q => q + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Delivery Address */}
              <div className="form-group">
                <label className="form-label">Delivery Address</label>
                <textarea
                  rows="2"
                  required
                  placeholder="e.g. 42 Greenfield Lane, Apt 3B, New Delhi"
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  className="form-textarea"
                />
              </div>

              {/* Real-time Calculation Display: Total Amount = Price * Quantity */}
              <div className="calculation-box">
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, fontSize: '0.9rem', color: 'var(--primary-dark)' }}>
                    <Calculator size={16} />
                    Total Amount = Price × Quantity
                  </div>
                  <div className="calc-formula">
                    ${unitPrice.toFixed(2)} × {quantity} item{quantity > 1 ? 's' : ''}
                  </div>
                </div>
                <div className="calc-total">
                  ${totalAmount}
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="btn-place-order"
              >
                {loading ? 'Processing Order...' : 'Place Order'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
