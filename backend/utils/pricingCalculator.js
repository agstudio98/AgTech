/**
 * Financial pricing calculator for AG Tech products.
 * Calculates total cost, selling price, net profit, and ROI percentage.
 */
const calculatePricing = (purchasePrice, shippingCostOrigin = 0, marginType = 'percentage', marginValue = 0, customSellingPrice = null) => {
  const pPrice = Number(purchasePrice) || 0;
  const sCost = Number(shippingCostOrigin) || 0;
  const mValue = Number(marginValue) || 0;
  
  const totalCost = pPrice + sCost;
  let sellingPrice = 0;

  if (customSellingPrice && Number(customSellingPrice) > 0) {
    sellingPrice = Number(customSellingPrice);
  } else if (marginType === 'fixed') {
    sellingPrice = totalCost + mValue;
  } else if (marginType === 'percentage') {
    sellingPrice = totalCost * (1 + mValue / 100);
  }

  const netProfit = sellingPrice - totalCost;
  const roiPercentage = totalCost > 0 ? (netProfit / totalCost) * 100 : 0;

  return {
    totalCost: Math.round(totalCost),
    sellingPrice: Math.round(sellingPrice),
    netProfit: Math.round(netProfit),
    roiPercentage: parseFloat(roiPercentage.toFixed(2))
  };
};

module.exports = { calculatePricing };
