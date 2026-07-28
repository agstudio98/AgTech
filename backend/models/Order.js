const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true
    },
    title: { type: String, required: true },
    quantity: { type: Number, required: true, min: 1 },
    unitPurchaseCost: { type: Number, required: true, default: 0 },
    unitSellingPrice: { type: Number, required: true, default: 0 },
    subtotal: { type: Number, required: true, default: 0 }
  },
  { _id: false }
);

const customerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true },
    address: { type: String, required: true },
    city: { type: String, required: true },
    notes: { type: String, default: '' }
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    orderNumber: {
      type: String,
      unique: true,
      required: true
    },
    customer: {
      type: customerSchema,
      required: true
    },
    items: [orderItemSchema],
    paymentMethod: {
      type: String,
      enum: ['mercado_pago', 'transfer', 'cash_on_delivery'],
      required: true
    },
    shippingMethod: {
      type: String,
      enum: ['home_delivery', 'pickup'],
      default: 'home_delivery'
    },
    shippingCost: {
      type: Number,
      default: 0
    },
    totalAmount: {
      type: Number,
      required: true,
      default: 0
    },
    totalCostAmount: {
      type: Number,
      required: true,
      default: 0
    },
    totalProfit: {
      type: Number,
      required: true,
      default: 0
    },
    status: {
      type: String,
      enum: ['pending', 'paid', 'shipped', 'delivered', 'cancelled'],
      default: 'pending'
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Order', orderSchema);
