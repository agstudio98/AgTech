const express = require('express');
const router = express.Router();
const { getPublicProducts, getProductBySlug } = require('../controllers/productController');

router.get('/', getPublicProducts);
router.get('/:slug', getProductBySlug);

module.exports = router;
