const rawBaseUrl = (import.meta.env.VITE_API_URL || '').trim().replace(/\/+$/, '');
export const API_BASE = rawBaseUrl
  ? (rawBaseUrl.endsWith('/api') ? rawBaseUrl : `${rawBaseUrl}/api`)
  : '/api';

const TOKEN_KEY = 'wff_token';
const USER_KEY = 'wff_user';

export const authStorage = {
  getToken: () => localStorage.getItem(TOKEN_KEY),
  getUser: () => {
    try {
      const raw = localStorage.getItem(USER_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },
  saveSession: (user, token) => {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  },
  clearSession: () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  }
};

function getHeaders(hasBody = false) {
  const headers = {};
  if (hasBody) headers['Content-Type'] = 'application/json';
  const token = authStorage.getToken();
  if (token) headers['Authorization'] = `Bearer ${token}`;
  return headers;
}

async function request(path, options = {}) {
  const hasBody = Boolean(options.body);
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: { ...getHeaders(hasBody), ...(options.headers || {}) }
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || `Request failed (${res.status})`);
  }
  return data;
}

export const api = {
  // Auth Endpoints
  async register(payload) {
    return request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  },

  async login(payload) {
    return request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  },

  async getMe() {
    return request('/auth/me');
  },

  // Menu Endpoints (collection: menu_data)
  async getMenu() {
    const data = await request('/menu');
    return data.data;
  },

  async createMenuItem(itemData) {
    const data = await request('/menu', {
      method: 'POST',
      body: JSON.stringify(itemData)
    });
    return data.data;
  },

  async updateMenuItem(id, itemData) {
    const data = await request(`/menu/${id}`, {
      method: 'PUT',
      body: JSON.stringify(itemData)
    });
    return data.data;
  },

  async deleteMenuItem(id) {
    return request(`/menu/${id}`, {
      method: 'DELETE'
    });
  },

  // Orders Endpoints
  async getOrders() {
    const data = await request('/orders');
    return data.data;
  },

  async createOrder(orderData) {
    const data = await request('/orders', {
      method: 'POST',
      body: JSON.stringify(orderData)
    });
    return data.data;
  },

  async updateOrderStatus(id, status) {
    const data = await request(`/orders/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status })
    });
    return data.data;
  },

  async deleteOrder(id) {
    return request(`/orders/${id}`, {
      method: 'DELETE'
    });
  },

  // Customers Endpoints
  async getCustomers() {
    const data = await request('/customers');
    return data.data;
  },

  // Health / Status
  async getStatus() {
    return request('/status');
  },

  async resetDemo() {
    return request('/reset-demo', { method: 'POST' });
  }
};
