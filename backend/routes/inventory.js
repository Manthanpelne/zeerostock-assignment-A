const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

router.get('/search', async (req, res) => {
  try {
    const { q, category, minPrice, maxPrice } = req.query;
    let filters = {};

    // Product Name partial match search param
    if (q) {
        filters.name = { $regex: q, $options: 'i' };
    }

    // category filter
    if (category){ 
        filters.category = category
    }

// Price Range Logic edge case handling
if (minPrice || maxPrice) {
  filters.price = {};
  if (minPrice) filters.price.$gte = Number(minPrice);
  if (maxPrice) filters.price.$lte = Number(maxPrice);
  
  // will only validate range if BOTH values exist and are valid numbers
  if (minPrice && maxPrice && Number(minPrice) > Number(maxPrice)) {
    return res.status(400).json({ message: "Min price cannot exceed Max price" });
  }
}

    const results = await Product.find(filters);
    res.json(results);
  } catch (err) {
    res.status(500).json({ message: "Server Error", error: err.message });
  }
});

module.exports = router;