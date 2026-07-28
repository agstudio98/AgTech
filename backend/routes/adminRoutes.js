const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/authMiddleware');
const {
  getAdminProducts,
  createProduct,
  updateProduct,
  deleteProduct
} = require('../controllers/productController');
const {
  getAdminOrders,
  updateOrderStatus
} = require('../controllers/orderController');
const {
  getOverviewMetrics,
  getSalesChartData
} = require('../controllers/metricsController');

// All routes here are protected with JWT & Admin role middleware
router.use(protect, admin);

// Product CRUD
router.get('/products', getAdminProducts);
router.post('/products', createProduct);
router.put('/products/:id', updateProduct);
router.delete('/products/:id', deleteProduct);

// Orders Management
router.get('/orders', getAdminOrders);
router.patch('/orders/:id/status', updateOrderStatus);

// Dashboard Metrics
router.get('/metrics/overview', getOverviewMetrics);
router.get('/metrics/sales-chart', getSalesChartData);

module.exports = router;
