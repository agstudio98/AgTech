/**
 * Format currency in Argentine Pesos (ARS)
 */
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  }).format(amount);
};

/**
 * Format percentage
 */
export const formatPercent = (value: number): string => {
  return `${value >= 0 ? '+' : ''}${value.toFixed(1)}%`;
};

export const STORE_WHATSAPP_NUMBER = '5493516137059';

/**
 * Generate direct WhatsApp purchase URL for a specific product
 */
export const buildProductWhatsAppUrl = (productName: string, paymentMethod: string = 'Efectivo / Transferencia'): string => {
  const text = `Hola, quiero ${productName} con este método de pago: ${paymentMethod}`;
  return `https://wa.me/${STORE_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
};

/**
 * Generate structured WhatsApp order URL
 */
export const buildWhatsAppUrl = (
  phone: string = STORE_WHATSAPP_NUMBER,
  orderId: string,
  customerName: string,
  items: { name: string; quantity: number; unitPrice: number }[],
  paymentMethod: string,
  shippingMethod: string,
  total: number
): string => {
  const targetPhone = STORE_WHATSAPP_NUMBER;
  const productList = items.map((i) => i.name).join(', ');
  const text = `Hola, quiero ${productList} con este método de pago: ${paymentMethod}. Total: ${formatCurrency(total)}. Orden #${orderId}`;

  return `https://wa.me/${targetPhone}?text=${encodeURIComponent(text)}`;
};

