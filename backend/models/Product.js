const mongoose = require('mongoose');
const { calculatePricing } = require('../utils/pricingCalculator');
const { slugify } = require('../utils/slugify');

const specSchema = new mongoose.Schema(
  {
    label: { type: String, required: true },
    value: { type: String, required: true }
  },
  { _id: false }
);

const productSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'El título del producto es obligatorio'],
      trim: true
    },
    slug: {
      type: String,
      unique: true
    },
    description: {
      type: String,
      default: ''
    },
    category: {
      type: String,
      required: [true, 'La categoría es obligatoria'],
      default: 'Auriculares'
    },
    images: {
      type: [String],
      default: []
    },
    featured: {
      type: Boolean,
      default: false
    },
    active: {
      type: Boolean,
      default: true
    },
    stock: {
      type: Number,
      required: [true, 'El stock es obligatorio'],
      default: 0
    },

    // Financial Structure
    purchasePrice: {
      type: Number,
      required: [true, 'El precio de compra es obligatorio'],
      default: 0
    },
    shippingCostOrigin: {
      type: Number,
      default: 0
    },
    totalCost: {
      type: Number,
      default: 0
    },
    marginType: {
      type: String,
      enum: ['fixed', 'percentage'],
      default: 'percentage'
    },
    marginValue: {
      type: Number,
      default: 30
    },
    sellingPrice: {
      type: Number,
      required: [true, 'El precio de venta es obligatorio'],
      default: 0
    },
    listPrice: {
      type: Number,
      default: 0
    },
    netProfit: {
      type: Number,
      default: 0
    },
    roiPercentage: {
      type: Number,
      default: 0
    },

    // Additional Storefront details
    tag: {
      type: String,
      default: ''
    },
    isFullShipping: {
      type: Boolean,
      default: true
    },
    rating: {
      type: Number,
      default: 5.0
    },
    reviewsCount: {
      type: Number,
      default: 0
    },
    specs: [specSchema]
  },
  {
    timestamps: true
  }
);

// Pre-save hook to calculate slug and financial metrics automatically
productSchema.pre('save', function () {
  if (this.isModified('title') || !this.slug) {
    this.slug = slugify(this.title) + '-' + Math.floor(1000 + Math.random() * 9000);
  }

  const pricing = calculatePricing(
    this.purchasePrice,
    this.shippingCostOrigin,
    this.marginType,
    this.marginValue,
    this.sellingPrice
  );

  this.totalCost = pricing.totalCost;
  this.sellingPrice = pricing.sellingPrice;
  this.netProfit = pricing.netProfit;
  this.roiPercentage = pricing.roiPercentage;
});

module.exports = mongoose.model('Product', productSchema);
