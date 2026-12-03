import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import OrderFormModal from './components/OrderFormModal';
import ManageMenuModal from './components/ManageMenuModal';
import LandingPage from './pages/LandingPage';
import MenuPage from './pages/MenuPage';
import HoursPage from './pages/HoursPage';
import OrdersPage from './pages/OrdersPage';
import AdminPage from './pages/AdminPage';
import AuthPage from './pages/AuthPage';
import { api, authStorage } from './services/api';

export default function App() {
  const [menu, setMenu] = useState([]);
  const [orders, setOrders] = useState([]);
  const [user, setUser] = useState(() => authStorage.getUser());
  const [selectedFood, setSelectedFood] = useState(null);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [toastMessage, setToastMessage] = useState('');

  // Fetch Menu and Orders from Backend on Component Mount (useEffect)
  const loadData = async () => {
    try {
      setLoading(true);
      const [menuData, ordersData] = await Promise.all([
        api.getMenu(),
        api.getOrders()
      ]);
      setMenu(menuData);
      setOrders(ordersData);
    } catch (err) {
      console.error('Error fetching initial data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    if (authStorage.getToken()) {
      api.getMe()
        .then((res) => {
          if (res?.user) setUser(res.user);
        })
        .catch(() => {
          authStorage.clearSession();
          setUser(null);
        });
    }
  }, []);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3500);
  };

  const handleAuthSuccess = (authUser, token) => {
    authStorage.saveSession(authUser, token);
    setUser(authUser);
    showToast(`Welcome, ${authUser.name}!`);
  };

  const handleLogout = () => {
    authStorage.clearSession();
    setUser(null);
    showToast('Signed out');
  };

  // Handler for opening the Order Modal
  const handleOpenOrder = (foodItem = null) => {
    setSelectedFood(foodItem);
    setIsOrderModalOpen(true);
  };

  // Handler when an order is placed from the Order Modal
  const handleOrderPlaced = async (orderPayload) => {
    const created = await api.createOrder(orderPayload);
    setOrders((prev) => [created, ...prev]);
    showToast(`Order for ${created.foodItem} placed successfully!`);
    return created;
  };

  // Handler for adding a new dish to the menu (CRUD CREATE)
  const handleAddMenuItem = async (itemData) => {
    const newItem = await api.createMenuItem(itemData);
    setMenu((prev) => [newItem, ...prev]);
    showToast(`Added "${newItem.name}" to menu_data!`);
    return newItem;
  };

  // Handler for deleting a menu item (CRUD DELETE)
  const handleDeleteMenuItem = async (id) => {
    if (!window.confirm('Are you sure you want to delete this menu item?')) return;
    await api.deleteMenuItem(id);
    setMenu((prev) => prev.filter(i => (i._id || i.id) !== id));
    showToast('Menu item deleted');
  };

  // Handler for updating order status (CRUD UPDATE)
  const handleUpdateOrderStatus = async (id, newStatus) => {
    await api.updateOrderStatus(id, newStatus);
    setOrders((prev) => prev.map(o => (o._id || o.id) === id ? { ...o, status: newStatus } : o));
    showToast(`Order status updated to "${newStatus}"`);
  };

  // Handler for deleting an order (CRUD DELETE)
  const handleDeleteOrder = async (id) => {
    if (!window.confirm('Delete this order?')) return;
    await api.deleteOrder(id);
    setOrders((prev) => prev.filter(o => (o._id || o.id) !== id));
    showToast('Order removed');
  };

  return (
    <BrowserRouter>
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        {/* Navigation Bar */}
        <Navbar
          onOpenOrderModal={handleOpenOrder}
          orderCount={orders.filter(o => o.status !== 'Delivered' && o.status !== 'Cancelled').length}
          user={user}
          onLogout={handleLogout}
        />

        {/* Global Toast Notification */}
        {toastMessage && (
          <div style={{
            position: 'fixed',
            bottom: 24,
            right: 24,
            zIndex: 999,
            backgroundColor: 'var(--text-main)',
            color: '#ffffff',
            padding: '12px 20px',
            borderRadius: 8,
            boxShadow: 'var(--shadow-lg)',
            fontSize: '0.92rem',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            animation: 'fadeIn 0.2s ease-out'
          }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--success)' }}></span>
            {toastMessage}
          </div>
        )}

        {/* Main Content with React Router */}
        <main style={{ flex: 1, paddingBottom: 40 }}>
          {loading && menu.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '100px 0', color: 'var(--text-muted)' }}>
              <div style={{ fontSize: '1.2rem', fontWeight: 600 }}>Loading What's Fare Fair...</div>
              <p style={{ fontSize: '0.9rem', marginTop: 8 }}>Connecting to Express backend & MongoDB</p>
            </div>
          ) : (
            <Routes>
              <Route
                path="/"
                element={
                  <LandingPage
                    menu={menu}
                    onOrder={handleOpenOrder}
                    onOpenAddModal={() => setIsAddModalOpen(true)}
                  />
                }
              />

              <Route
                path="/menu"
                element={
                  <MenuPage
                    menu={menu}
                    onOrder={handleOpenOrder}
                    onOpenAddModal={() => setIsAddModalOpen(true)}
                  />
                }
              />

              <Route path="/hours" element={<HoursPage />} />

              <Route
                path="/orders"
                element={
                  <OrdersPage
                    orders={orders}
                    onRefresh={loadData}
                    onUpdateStatus={handleUpdateOrderStatus}
                    onDeleteOrder={handleDeleteOrder}
                  />
                }
              />

              <Route
                path="/admin"
                element={
                  <AdminPage
                    menu={menu}
                    orders={orders}
                    onDeleteMenuItem={handleDeleteMenuItem}
                    onOpenAddModal={() => setIsAddModalOpen(true)}
                    onRefreshAll={loadData}
                  />
                }
              />

              <Route
                path="/auth"
                element={<AuthPage onAuthSuccess={handleAuthSuccess} />}
              />
            </Routes>
          )}
        </main>

        {/* Footer */}
        <Footer />

        {/* Interactive Order Modal */}
        <OrderFormModal
          isOpen={isOrderModalOpen}
          onClose={() => setIsOrderModalOpen(false)}
          selectedFood={selectedFood}
          menu={menu}
          onOrderPlaced={handleOrderPlaced}
        />

        {/* Add Food Item Modal */}
        <ManageMenuModal
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          onAddMenuItem={handleAddMenuItem}
        />
      </div>
    </BrowserRouter>
  );
}
