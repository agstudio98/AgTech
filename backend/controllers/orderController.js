const mongoose = require('mongoose');
const Order = require('../models/Order');
const Product = require('../models/Product');

// Helper to generate readable sequential order numbers
const generateOrderNumber = async () => {
  const count = await Order.countDocuments();
  const nextNum = 1000 + count + 1;
  return `AG-${nextNum}`;
};

// @desc    Create new order from checkout
// @route   POST /api/orders
// @access  Public
const createOrder = async (req, res, next) => {
  try {
    const {
      customer,
      items,
      paymentMethod,
      shippingMethod = 'home_delivery',
      shippingCost = 0
    } = req.body;

    if (!customer || !items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'Datos incompletos: se requiere cliente e ítems de compra' });
    }

    let totalAmount = Number(shippingCost) || 0;
    let totalCostAmount = 0;
    let totalProfit = 0;
    const processedItems = [];

    // Process each order item, check stock, and snapshot financial costs
    for (const item of items) {
      const productId = item.productId || item.product || item.id;
      const quantity = Number(item.quantity) || 1;

      let product = null;
      if (productId && productId.toString().match(/^[0-9a-fA-F]{24}$/)) {
        product = await Product.findById(productId);
      }

      if (!product) {
        // Search by title if ID is temporary or mock
        product = await Product.findOne({ title: { $regex: item.title || item.name, $options: 'i' } });
      }

      if (!product) {
        return res.status(400).json({ message: `El producto "${item.title || item.name || 'desconocido'}" no se encuentra en catálogo.` });
      }

      if (product.stock < quantity) {
        return res.status(400).json({
          message: `Stock insuficiente para "${product.title}". Stock disponible: ${product.stock}, solicitado: ${quantity}`
        });
      }

      const unitSellingPrice = Number(item.price !== undefined ? item.price : product.sellingPrice);
      const unitPurchaseCost = Number(product.totalCost || product.purchasePrice || 0);
      const subtotal = unitSellingPrice * quantity;
      const itemCostTotal = unitPurchaseCost * quantity;
      const itemProfitTotal = subtotal - itemCostTotal;

      totalAmount += subtotal;
      totalCostAmount += itemCostTotal;
      totalProfit += itemProfitTotal;

      // Decrement stock
      product.stock -= quantity;
      await product.save();

      processedItems.push({
        product: product._id,
        title: product.title,
        quantity,
        unitPurchaseCost,
        unitSellingPrice,
        subtotal
      });
    }

    const orderNumber = await generateOrderNumber();

    const newOrder = new Order({
      orderNumber,
      customer: {
        name: customer.name,
        phone: customer.phone,
        email: customer.email,
        address: customer.address,
        city: customer.city || 'Buenos Aires',
        notes: customer.notes || ''
      },
      items: processedItems,
      paymentMethod: paymentMethod || 'transfer',
      shippingMethod: shippingMethod || 'home_delivery',
      shippingCost: Number(shippingCost) || 0,
      totalAmount: Math.round(totalAmount),
      totalCostAmount: Math.round(totalCostAmount),
      totalProfit: Math.round(totalProfit),
      status: 'pending'
    });

    const savedOrder = await newOrder.save();
    res.status(201).json(savedOrder);
  } catch (error) {
    next(error);
  }
};

// @desc    Get all orders for Admin Dashboard
// @route   GET /api/admin/orders
// @access  Private/Admin
const getAdminOrders = async (req, res, next) => {
  try {
    const { status, startDate, endDate } = req.query;
    const filter = {};

    if (status && status !== 'all') {
      filter.status = status;
    }

    if (startDate || endDate) {
      filter.createdAt = {};
      if (startDate) filter.createdAt.$gte = new Date(startDate);
      if (endDate) filter.createdAt.$lte = new Date(endDate);
    }

    const orders = await Order.find(filter)
      .populate('items.product', 'title images stock')
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    next(error);
  }
};

// @desc    Update order status
// @route   PATCH /api/admin/orders/:id/status
// @access  Private/Admin
const updateOrderStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const validStatuses = ['pending', 'paid', 'shipped', 'delivered', 'cancelled'];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Estado de orden no válido' });
    }

    let order;
    if (mongoose.Types.ObjectId.isValid(req.params.id)) {
      order = await Order.findById(req.params.id);
    } else {
      order = await Order.findOne({ orderNumber: req.params.id });
    }

    if (!order) {
      return res.status(404).json({ message: 'Orden no encontrada' });
    }

    const previousStatus = order.status;

    // Restock if order was cancelled from active state
    if (status === 'cancelled' && previousStatus !== 'cancelled') {
      for (const item of order.items) {
        if (item.product) {
          const prod = await Product.findById(item.product);
          if (prod) {
            prod.stock += item.quantity;
            await prod.save();
          }
        }
      }
    }

    // Re-deduct stock if un-cancelled
    if (previousStatus === 'cancelled' && status !== 'cancelled') {
      for (const item of order.items) {
        if (item.product) {
          const prod = await Product.findById(item.product);
          if (prod) {
            prod.stock = Math.max(0, prod.stock - item.quantity);
            await prod.save();
          }
        }
      }
    }

    order.status = status;
    const updatedOrder = await order.save();

    res.json(updatedOrder);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createOrder,
  getAdminOrders,
  updateOrderStatus
};
