const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const Product = require('./models/Product'); 
const inventoryRoutes = require('./routes/inventory');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api', inventoryRoutes);


mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('✅ Connected to MongoDB');

    const count = await Product.countDocuments();
    if (count === 0) {
      const Products = [
        { name: "Hydraulic Pump", category: "Industrial", price: 1200, supplier: "Global Parts" },
        { name: "Solar Panel 400W", category: "Energy", price: 350, supplier: "EcoSource" },
        { name: "Industrial Drill", category: "Industrial", price: 85, supplier: "ToolMaster" },
        { name: "LED Work Light", category: "Electronics", price: 45, supplier: "BrightBeam" },
        { name: "Steel Girders (Batch)", category: "Construction", price: 5000, supplier: "IronWorks" },
        { name: "Copper Wiring 100m", category: "Construction", price: 120, supplier: "VoltWire" },
        { name: "Backup Generator", category: "Energy", price: 2100, supplier: "PowerGuard" },
        { name: "Digital Multimeter", category: "Electronics", price: 65, supplier: "TechCheck" },
        { name: "Pneumatic Valve", category: "Industrial", price: 210, supplier: "AirFlow" },
        { name: "Safety Helmet", category: "Safety", price: 25, supplier: "SafeGear" }
      ];
      await Product.insertMany(Products);
      console.log('Database updated');
    }
  })
  .catch(err => console.error('❌ MongoDB connection error:', err));

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});