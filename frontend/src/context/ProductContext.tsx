import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import type { Product, Order, PaymentMethodConfig, OrderStatus } from '../types';
import { INITIAL_PRODUCTS } from '../data/initialProducts';
import { INITIAL_ORDERS } from '../data/mockOrders';
import { INITIAL_PAYMENT_METHODS } from '../data/paymentMethods';
import {
  getPublicProducts,
  createAdminProductApi,
  updateAdminProductApi,
  deleteAdminProductApi,
  createOrderApi,
  updateOrderStatusApi
} from '../services/api';

const LOCAL_PRODUCTS_KEY = 'agtech_local_products';

const getStoredProducts = (): Product[] => {
  try {
    const saved = localStorage.getItem(LOCAL_PRODUCTS_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (_) {
    return [];
  }
};

const saveStoredProducts = (prods: Product[]) => {
  try {
    localStorage.setItem(LOCAL_PRODUCTS_KEY, JSON.stringify(prods));
  } catch (_) {}
};

interface ProductContextType {
  products: Product[];
  orders: Order[];
  paymentMethods: PaymentMethodConfig[];
  addProduct: (product: Omit<Product, 'id'>) => Promise<void>;
  updateProduct: (id: string, updated: Partial<Product>) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  addOrder: (order: Omit<Order, 'id' | 'date'>) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  updatePaymentMethod: (id: string, updated: Partial<PaymentMethodConfig>) => void;
  metrics: {
    totalSales: number;
    totalProfit: number;
    totalOrdersCount: number;
    averageRoi: number;
    inventoryCost: number;
  };
  refreshProducts: () => Promise<void>;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const ProductProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(() => {
    const stored = getStoredProducts();
    return stored.length > 0 ? stored : INITIAL_PRODUCTS;
  });
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethodConfig[]>(INITIAL_PAYMENT_METHODS);

  const refreshProducts = async () => {
    try {
      const apiProducts = await getPublicProducts();
      if (Array.isArray(apiProducts) && apiProducts.length > 0) {
        const map = new Map<string, Product>();

        // Store API products
        apiProducts.forEach((p) => {
          const key = p.id || (p as any)._id;
          if (key) map.set(key, { ...p, id: key });
        });

        const merged = Array.from(map.values());
        setProducts(merged);
        saveStoredProducts(merged);
      }
    } catch (err) {
      console.warn('[ProductContext] Error fetching products from backend:', err);
    }
  };

  useEffect(() => {
    refreshProducts();
  }, []);

  // CRUD Product Actions
  const addProduct = async (productData: Omit<Product, 'id'>) => {
    const tempId = `prod-${Date.now().toString().slice(-4)}`;
    const newProduct: Product = {
      ...productData,
      id: tempId
    };

    setProducts((prev) => {
      const updated = [newProduct, ...prev];
      saveStoredProducts(updated);
      return updated;
    });

    try {
      const created = await createAdminProductApi(productData);
      if (created && (created.id || (created as any)._id)) {
        const finalId = created.id || (created as any)._id.toString();
        const savedProductObj: Product = {
          ...created,
          id: finalId,
          name: created.name || (created as any).title || productData.name,
          price: created.price || (created as any).sellingPrice || productData.price,
          costPrice: created.costPrice || (created as any).purchasePrice || productData.costPrice,
          shippingCost: created.shippingCost || (created as any).shippingCostOrigin || productData.shippingCost
        };
        setProducts((prev) => {
          const updated = prev.map((p) => (p.id === tempId ? savedProductObj : p));
          saveStoredProducts(updated);
          return updated;
        });
      }
    } catch (err) {
      console.warn('[ProductContext] Error saving product to backend:', err);
    }
  };

  const updateProduct = async (id: string, updated: Partial<Product>) => {
    setProducts((prev) => {
      const nextProds = prev.map((p) => (p.id === id ? { ...p, ...updated } : p));
      saveStoredProducts(nextProds);
      return nextProds;
    });

    try {
      if (!id.startsWith('prod-')) {
        await updateAdminProductApi(id, updated);
      }
    } catch (err) {
      console.warn('[ProductContext] Updated product locally:', err);
    }
  };

  const deleteProduct = async (id: string) => {
    setProducts((prev) => {
      const nextProds = prev.filter((p) => p.id !== id);
      saveStoredProducts(nextProds);
      return nextProds;
    });

    try {
      if (!id.startsWith('prod-')) {
        await deleteAdminProductApi(id);
      }
    } catch (err) {
      console.warn('[ProductContext] Deleted product locally:', err);
    }
  };

  // Order Actions
  const addOrder = (orderData: Omit<Order, 'id' | 'date'>): Order => {
    const newId = `AG-${Math.floor(1000 + Math.random() * 9000)}`;
    const now = new Date();
    const formattedDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const newOrder: Order = {
      ...orderData,
      id: newId,
      date: formattedDate
    };

    // Deduct stock for ordered items locally
    setProducts((prev) => {
      const updated = prev.map((prod) => {
        const orderedItem = orderData.items.find((i) => i.productId === prod.id);
        if (orderedItem) {
          return {
            ...prod,
            stock: Math.max(0, prod.stock - orderedItem.quantity)
          };
        }
        return prod;
      });
      saveStoredProducts(updated);
      return updated;
    });

    setOrders((prev) => [newOrder, ...prev]);

    // Send order to backend asynchronously
    createOrderApi({
      customer: {
        name: orderData.customerName,
        phone: orderData.customerPhone,
        email: 'cliente@agtech.com',
        address: orderData.customerAddress,
        city: 'Showroom'
      },
      items: orderData.items.map((item) => ({
        id: item.productId,
        name: item.name,
        price: item.unitPrice,
        quantity: item.quantity
      })),
      paymentMethod: orderData.paymentMethod,
      shippingMethod: orderData.shippingMethod,
      shippingCost: orderData.shippingCost
    }).catch((err) => console.warn('[ProductContext] Async order error:', err));

    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );

    updateOrderStatusApi(orderId, status).catch((err) =>
      console.warn('[ProductContext] Async update order status warning:', err)
    );
  };

  // Payment Method Config Actions
  const updatePaymentMethod = (id: string, updated: Partial<PaymentMethodConfig>) => {
    setPaymentMethods((prev) =>
      prev.map((pm) => (pm.id === id ? { ...pm, ...updated } : pm))
    );
  };

  // Compute Dashboard Metrics
  const metrics = useMemo(() => {
    const validOrders = orders.filter((o) => o.status !== 'Cancelado');
    const totalSales = validOrders.reduce((sum, o) => sum + o.total, 0);

    let totalProfit = 0;
    validOrders.forEach((o) => {
      o.items.forEach((item) => {
        const prod = products.find((p) => p.id === item.productId);
        const itemCost = prod ? (prod.costPrice || 0) + (prod.shippingCost || 0) : item.unitPrice * 0.4;
        totalProfit += (item.unitPrice - itemCost) * item.quantity;
      });
      totalProfit += o.paymentAdjustment;
    });

    const inventoryCost = products.reduce(
      (sum, p) => sum + ((p.costPrice || 0) + (p.shippingCost || 0)) * (p.stock || 0),
      0
    );

    const totalCatalogCost = products.reduce(
      (sum, p) => sum + ((p.costPrice || 0) + (p.shippingCost || 0)),
      0
    );
    const totalCatalogProfit = products.reduce(
      (sum, p) => sum + (p.price - ((p.costPrice || 0) + (p.shippingCost || 0))),
      0
    );
    const averageRoi = totalCatalogCost > 0 ? (totalCatalogProfit / totalCatalogCost) * 100 : 0;

    return {
      totalSales,
      totalProfit,
      totalOrdersCount: orders.length,
      averageRoi,
      inventoryCost
    };
  }, [orders, products]);

  return (
    <ProductContext.Provider
      value={{
        products,
        orders,
        paymentMethods,
        addProduct,
        updateProduct,
        deleteProduct,
        addOrder,
        updateOrderStatus,
        updatePaymentMethod,
        metrics,
        refreshProducts
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export const useProductContext = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProductContext must be used within a ProductProvider');
  }
  return context;
};
