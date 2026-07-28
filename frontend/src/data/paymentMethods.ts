import type { PaymentMethodConfig } from '../types';

export const INITIAL_PAYMENT_METHODS: PaymentMethodConfig[] = [
  {
    id: 'pm-transfer',
    name: 'Transferencia Bancaria / CVU Directo',
    type: 'transfer',
    discountPercentage: 10, // 10% OFF
    feePercentage: 0,
    fixedFee: 0,
    isActive: true,
    badgeText: '10% OFF AUTOMÁTICO ⚡',
    instructions: 'Acreditación instantánea. Te mostraremos los datos CBU/ALIAS al confirmar tu pedido.'
  },
  {
    id: 'pm-cash',
    name: 'Efectivo Contra Entrega (Moto Mensajería / Showroom)',
    type: 'cash',
    discountPercentage: 10,
    feePercentage: 0,
    fixedFee: 0,
    isActive: true,
    badgeText: '10% OFF 💵',
    instructions: 'Pagas cuando recibes en tu domicilio o al retirar en nuestro showroom.'
  },
  {
    id: 'pm-mp',
    name: 'Mercado Pago / Mercado Crédito / QR',
    type: 'qr',
    discountPercentage: 0,
    feePercentage: 4.99,
    fixedFee: 0,
    isActive: true,
    badgeText: 'Dinero en cuenta o QR 📱',
    instructions: 'Paga con tarjeta de débito, crédito o saldo en Mercado Pago en segundos.'
  },
  {
    id: 'pm-card',
    name: 'Tarjetas de Crédito (Hasta 3 o 6 Cuotas)',
    type: 'card',
    discountPercentage: 0,
    feePercentage: 8.5, // 8.5% recargo de cuotas
    fixedFee: 0,
    isActive: true,
    badgeText: 'Cuotas Fijas 💳',
    instructions: 'Visa, Mastercard, American Express. Procesado de forma 100% encriptada.'
  }
];
