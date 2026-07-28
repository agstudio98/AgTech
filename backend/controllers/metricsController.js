const Order = require('../models/Order');
const Product = require('../models/Product');

// @desc    Get dashboard summary metrics overview
// @route   GET /api/admin/metrics/overview
// @access  Private/Admin
const getOverviewMetrics = async (req, res, next) => {
  try {
    // Non-cancelled orders for financial totals
    const validOrders = await Order.find({ status: { $ne: 'cancelled' } });
    const allProducts = await Product.find({ active: true });

    let totalRevenue = 0;
    let totalProfit = 0;

    validOrders.forEach((o) => {
      totalRevenue += o.totalAmount || 0;
      totalProfit += o.totalProfit || 0;
    });

    const totalOrders = validOrders.length;

    // Inventory value = sum of (totalCost * stock) for all active products
    let inventoryValue = 0;
    let totalROI = 0;
    let productCountWithCost = 0;

    allProducts.forEach((p) => {
      const cost = p.totalCost || p.purchasePrice || 0;
      inventoryValue += cost * (p.stock || 0);

      if (p.roiPercentage && p.roiPercentage > 0) {
        totalROI += p.roiPercentage;
        productCountWithCost++;
      }
    });

    const averageROI = productCountWithCost > 0
      ? parseFloat((totalROI / productCountWithCost).toFixed(2))
      : totalRevenue > 0 && (totalRevenue - totalProfit) > 0
      ? parseFloat(((totalProfit / (totalRevenue - totalProfit)) * 100).toFixed(2))
      : 0;

    res.json({
      totalRevenue: Math.round(totalRevenue),
      totalProfit: Math.round(totalProfit),
      totalOrders,
      inventoryValue: Math.round(inventoryValue),
      averageROI
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get sales & profit analytics chart data grouped by date
// @route   GET /api/admin/metrics/sales-chart
// @access  Private/Admin
const getSalesChartData = async (req, res, next) => {
  try {
    const orders = await Order.find({ status: { $ne: 'cancelled' } }).sort({ createdAt: 1 });

    // Group by Date YYYY-MM-DD
    const chartMap = {};

    orders.forEach((order) => {
      const dateStr = new Date(order.createdAt).toISOString().split('T')[0];
      if (!chartMap[dateStr]) {
        chartMap[dateStr] = { date: dateStr, ventas: 0, ganancia: 0, ordenes: 0 };
      }
      chartMap[dateStr].ventas += order.totalAmount || 0;
      chartMap[dateStr].ganancia += order.totalProfit || 0;
      chartMap[dateStr].ordenes += 1;
    });

    const chartData = Object.values(chartMap);

    res.json(chartData);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getOverviewMetrics,
  getSalesChartData
};
