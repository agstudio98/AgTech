const mongoose = require('mongoose');
const Product = require('../models/Product');
const { calculatePricing } = require('../utils/pricingCalculator');
const { slugify } = require('../utils/slugify');

// Helper to sanitize public product fields (hide financial secrets)
const sanitizePublicProduct = (prod) => {
  const p = prod.toObject ? prod.toObject() : { ...prod };
  delete p.purchasePrice;
  delete p.shippingCostOrigin;
  delete p.totalCost;
  delete p.netProfit;
  delete p.roiPercentage;
  delete p.marginType;
  delete p.marginValue;
  delete p.__v;
  // Map title to name for frontend compatibility if needed
  p.name = p.title;
  p.price = p.sellingPrice;
  p.id = p._id.toString();
  return p;
};

// Helper to format admin product response with frontend-friendly aliases
const formatAdminProduct = (prod) => {
  const p = prod.toObject ? prod.toObject() : { ...prod };
  p.id = p._id.toString();
  p.name = p.title;
  p.price = p.sellingPrice;
  p.costPrice = p.purchasePrice;
  p.shippingCost = p.shippingCostOrigin;
  return p;
};

// @desc    Get all active products for public store
// @route   GET /api/products
// @access  Public
const getPublicProducts = async (req, res, next) => {
  try {
    const { category, search, sort } = req.query;

    const query = { active: true };

    if (category && category !== 'Todos') {
      query.category = category;
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    let sortOptions = { createdAt: -1 };
    if (sort === 'price-asc') sortOptions = { sellingPrice: 1 };
    if (sort === 'price-desc') sortOptions = { sellingPrice: -1 };
    if (sort === 'rating') sortOptions = { rating: -1 };

    const products = await Product.find(query).sort(sortOptions);
    const sanitized = products.map(sanitizePublicProduct);

    res.json(sanitized);
  } catch (error) {
    next(error);
  }
};

// @desc    Get single product by slug or ID for public store
// @route   GET /api/products/:slug
// @access  Public
const getProductBySlug = async (req, res, next) => {
  try {
    const { slug } = req.params;
    let product = await Product.findOne({ slug, active: true });

    if (!product) {
      // Fallback lookup by ObjectId if slug matches ID format
      if (mongoose.Types.ObjectId.isValid(slug)) {
        product = await Product.findById(slug);
      }
    }

    if (!product) {
      return res.status(404).json({ message: 'Producto no encontrado' });
    }

    res.json(sanitizePublicProduct(product));
  } catch (error) {
    next(error);
  }
};

// @desc    Get all products with full financial metrics for Admin
// @route   GET /api/admin/products
// @access  Private/Admin
const getAdminProducts = async (req, res, next) => {
  try {
    const products = await Product.find({}).sort({ createdAt: -1 });

    const formatted = products.map(formatAdminProduct);

    res.json(formatted);
  } catch (error) {
    next(error);
  }
};

// @desc    Create new product
// @route   POST /api/admin/products
// @access  Private/Admin
const createProduct = async (req, res, next) => {
  try {
    const {
      title,
      name, // frontend alias
      description,
      category,
      images,
      featured,
      active,
      stock,
      purchasePrice,
      costPrice, // frontend alias
      shippingCostOrigin,
      shippingCost, // frontend alias
      marginType,
      marginValue,
      sellingPrice,
      price, // frontend alias
      listPrice,
      tag,
      isFullShipping,
      specs
    } = req.body;

    const productTitle = title || name;
    if (!productTitle) {
      return res.status(400).json({ message: 'El nombre o título del producto es obligatorio' });
    }

    const pPrice = Number(purchasePrice !== undefined ? purchasePrice : costPrice) || 0;
    const sCost = Number(shippingCostOrigin !== undefined ? shippingCostOrigin : shippingCost) || 0;
    const selPrice = Number(sellingPrice !== undefined ? sellingPrice : price) || 0;

    const pricing = calculatePricing(pPrice, sCost, marginType || 'percentage', marginValue || 30, selPrice);

    const newProduct = new Product({
      title: productTitle,
      description: description || '',
      category: category || 'Auriculares',
      images: Array.isArray(images) ? images : images ? [images] : [],
      featured: Boolean(featured),
      active: active !== undefined ? Boolean(active) : true,
      stock: Number(stock) || 0,
      purchasePrice: pPrice,
      shippingCostOrigin: sCost,
      marginType: marginType || 'percentage',
      marginValue: Number(marginValue) || 30,
      sellingPrice: pricing.sellingPrice,
      listPrice: Number(listPrice) || Math.round(pricing.sellingPrice * 1.3),
      totalCost: pricing.totalCost,
      netProfit: pricing.netProfit,
      roiPercentage: pricing.roiPercentage,
      tag: tag || '',
      isFullShipping: isFullShipping !== undefined ? Boolean(isFullShipping) : true,
      specs: specs || []
    });

    const savedProduct = await newProduct.save();
    res.status(201).json(formatAdminProduct(savedProduct));
  } catch (error) {
    next(error);
  }
};

// @desc    Update product
// @route   PUT /api/admin/products/:id
// @access  Private/Admin
const updateProduct = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(404).json({ message: 'Producto no encontrado o ID de producto no válido' });
    }

    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Producto no encontrado' });
    }

    const {
      title,
      name,
      description,
      category,
      images,
      featured,
      active,
      stock,
      purchasePrice,
      costPrice,
      shippingCostOrigin,
      shippingCost,
      marginType,
      marginValue,
      sellingPrice,
      price,
      listPrice,
      tag,
      isFullShipping,
      specs
    } = req.body;

    if (title || name) product.title = title || name;
    if (description !== undefined) product.description = description;
    if (category !== undefined) product.category = category;
    if (images !== undefined) product.images = Array.isArray(images) ? images : [images];
    if (featured !== undefined) product.featured = Boolean(featured);
    if (active !== undefined) product.active = Boolean(active);
    if (stock !== undefined) product.stock = Number(stock);
    if (tag !== undefined) product.tag = tag;
    if (isFullShipping !== undefined) product.isFullShipping = Boolean(isFullShipping);
    if (specs !== undefined) product.specs = specs;

    const pPrice = Number(purchasePrice !== undefined ? purchasePrice : costPrice !== undefined ? costPrice : product.purchasePrice);
    const sCost = Number(shippingCostOrigin !== undefined ? shippingCostOrigin : shippingCost !== undefined ? shippingCost : product.shippingCostOrigin);
    const selPrice = Number(sellingPrice !== undefined ? sellingPrice : price !== undefined ? price : product.sellingPrice);
    const mType = marginType || product.marginType;
    const mValue = marginValue !== undefined ? Number(marginValue) : product.marginValue;

    product.purchasePrice = pPrice;
    product.shippingCostOrigin = sCost;
    product.marginType = mType;
    product.marginValue = mValue;
    product.sellingPrice = selPrice;
    if (listPrice !== undefined) product.listPrice = Number(listPrice);

    const updatedProduct = await product.save();
    res.json(formatAdminProduct(updatedProduct));
  } catch (error) {
    next(error);
  }
};

// @desc    Delete product
// @route   DELETE /api/admin/products/:id
// @access  Private/Admin
const deleteProduct = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(404).json({ message: 'Producto no encontrado o ID de producto no válido' });
    }

    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Producto no encontrado' });
    }

    await product.deleteOne();
    res.json({ message: 'Producto eliminado correctamente' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getPublicProducts,
  getProductBySlug,
  getAdminProducts,
  createProduct,
  updateProduct,
  deleteProduct
};
