import type { Product, Order, OrderCustomer } from '../types';
import { INITIAL_PRODUCTS } from '../data/initialProducts';

const API_BASE_URL =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV ? '/api' : 'https://agtech-backend.onrender.com/api');

/**
 * Helper to execute fetch with JSON headers and error handling.
 */
async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };

  const response = await fetch(url, {
    ...options,
    headers
  });

  if (!response.ok) {
    let errorMessage = `HTTP Error ${response.status}: ${response.statusText}`;
    try {
      const data = await response.json();
      if (data && data.message) errorMessage = data.message;
    } catch (_) {}
    throw new Error(errorMessage);
  }

  return response.json();
}

/**
 * PUBLIC API METHODS
 */

export async function getPublicProducts(category?: string, search?: string, sort?: string): Promise<Product[]> {
  try {
    const queryParams = new URLSearchParams();
    if (category && category !== 'Todos') queryParams.append('category', category);
    if (search) queryParams.append('search', search);
    if (sort) queryParams.append('sort', sort);

    const queryStr = queryParams.toString() ? `?${queryParams.toString()}` : '';
    const products = await request<Product[]>(`/products${queryStr}`);
    return products;
  } catch (error) {
    console.warn('[API Warning] Could not fetch products from backend:', error);
    return INITIAL_PRODUCTS;
  }
}


export async function createOrderApi(orderData: {
  customer: OrderCustomer;
  items: Array<{ id: string; name: string; price: number; quantity: number }>;
  paymentMethod: string;
  shippingMethod?: string;
  shippingCost?: number;
}): Promise<any> {
  try {
    const formattedItems = orderData.items.map((i) => ({
      productId: i.id,
      title: i.name,
      price: i.price,
      quantity: i.quantity
    }));

    return await request('/orders', {
      method: 'POST',
      body: JSON.stringify({
        customer: orderData.customer,
        items: formattedItems,
        paymentMethod: orderData.paymentMethod,
        shippingMethod: orderData.shippingMethod || 'home_delivery',
        shippingCost: orderData.shippingCost || 0
      })
    });
  } catch (error) {
    console.warn('[API Warning] Creating order locally fallback:', error);
    return {
      _id: `ord-local-${Date.now()}`,
      orderNumber: `AG-${Math.floor(1000 + Math.random() * 9000)}`,
      customer: orderData.customer,
      items: orderData.items,
      paymentMethod: orderData.paymentMethod,
      status: 'pending',
      totalAmount: orderData.items.reduce((acc, curr) => acc + curr.price * curr.quantity, 0)
    };
  }
}

/**
 * AUTH API METHODS
 */

export async function loginAdminApi(username: string, password: string): Promise<{ token: string; user: any }> {
  const data = await request<{ _id: string; name: string; email: string; username: string; role: string; token: string }>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ username, password })
  });

  if (data.token) {
    localStorage.setItem('agtech_token', data.token);
  }

  return {
    token: data.token,
    user: { _id: data._id, name: data.name, email: data.email, role: data.role }
  };
}

export async function loginAdminWithGoogleApi(credential: string): Promise<{ token: string; user: any }> {
  const data = await request<{ _id: string; name: string; email: string; role: string; token: string }>('/auth/google', {
    method: 'POST', body: JSON.stringify({ credential })
  });
  if (data.token) localStorage.setItem('agtech_token', data.token);
  return { token: data.token, user: { _id: data._id, name: data.name, email: data.email, role: data.role } };
}

/**
 * ADMIN API METHODS (Requires an authenticated session token)
 */

export async function getAdminProductsApi(token?: string): Promise<Product[]> {
  const authToken = token || localStorage.getItem('agtech_token');
  return request<Product[]>('/admin/products', {
    headers: { Authorization: `Bearer ${authToken}` }
  });
}

export async function createAdminProductApi(productData: Partial<Product>, token?: string): Promise<Product> {
  const authToken = token || localStorage.getItem('agtech_token');
  return request<Product>('/admin/products', {
    method: 'POST',
    headers: { Authorization: `Bearer ${authToken}` },
    body: JSON.stringify(productData)
  });
}

export async function updateAdminProductApi(id: string, productData: Partial<Product>, token?: string): Promise<Product> {
  const authToken = token || localStorage.getItem('agtech_token');
  return request<Product>(`/admin/products/${id}`, {
    method: 'PUT',
    headers: { Authorization: `Bearer ${authToken}` },
    body: JSON.stringify(productData)
  });
}

export async function deleteAdminProductApi(id: string, token?: string): Promise<{ message: string }> {
  const authToken = token || localStorage.getItem('agtech_token');
  return request<{ message: string }>(`/admin/products/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${authToken}` }
  });
}

export async function getAdminOrdersApi(token?: string): Promise<Order[]> {
  const authToken = token || localStorage.getItem('agtech_token');
  return request<Order[]>('/admin/orders', {
    headers: { Authorization: `Bearer ${authToken}` }
  });
}

export async function updateOrderStatusApi(id: string, status: string, token?: string): Promise<Order> {
  const authToken = token || localStorage.getItem('agtech_token');
  return request<Order>(`/admin/orders/${id}/status`, {
    method: 'PATCH',
    headers: { Authorization: `Bearer ${authToken}` },
    body: JSON.stringify({ status })
  });
}

export async function getAdminOverviewMetricsApi(token?: string): Promise<{
  totalRevenue: number;
  totalProfit: number;
  totalOrders: number;
  inventoryValue: number;
  averageROI: number;
}> {
  const authToken = token || localStorage.getItem('agtech_token');
  return request('/admin/metrics/overview', {
    headers: { Authorization: `Bearer ${authToken}` }
  });
}

export async function getAdminSalesChartApi(token?: string): Promise<Array<{ date: string; ventas: number; ganancia: number; ordenes: number }>> {
  const authToken = token || localStorage.getItem('agtech_token');
  return request('/admin/metrics/sales-chart', {
    headers: { Authorization: `Bearer ${authToken}` }
  });
}
