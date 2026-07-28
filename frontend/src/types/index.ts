export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  category: 'Auriculares' | 'Smartwatches' | 'Audio Hi-Fi' | 'Carga & Cables' | 'Accesorios' | 'Gamer';
  price: number; // Precio efectivo / oferta
  listPrice: number; // Precio de lista
  costPrice: number; // Costo del producto de fábrica
  shippingCost: number; // Costo de flete/logística de origen
  stock: number;
  images: string[];
  tag?: 'MÁS VENDIDO' | 'OFERTA 24H' | 'NUEVO' | 'RECOMENDADO';
  isFullShipping: boolean;
  specs: ProductSpec[];
  rating: number;
  reviewsCount: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface PaymentMethodConfig {
  id: string;
  name: string;
  type: 'cash' | 'transfer' | 'qr' | 'card';
  discountPercentage: number; // Ej: 10% desc. en efectivo
  feePercentage: number; // Ej: 4.99% comisión pasarela
  fixedFee: number;
  isActive: boolean;
  badgeText: string;
  instructions: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  quantity: number;
  unitPrice: number;
  image?: string;
}

export interface OrderCustomer {
  name: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  notes?: string;
}

export type OrderStatus = 'Pendiente' | 'Pagado' | 'Enviado' | 'Entregado' | 'Cancelado';

export interface Order {
  id: string;
  date: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  items: OrderItem[];
  subtotal: number;
  paymentMethod: string;
  paymentAdjustment: number; // Descuento (-) o Recargo (+)
  shippingMethod: 'Express Moto (CABA/GBA)' | 'Envío Andreani/Correo Nacional' | 'Retiro en Showroom Directo';
  shippingCost: number;
  total: number;
  status: OrderStatus;
  notes?: string;
}

export const TYPES_VERSION = '1.0.0';

