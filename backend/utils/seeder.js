const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');

dotenv.config({ path: path.join(__dirname, '..', '.env') });

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/agtech_db');
    console.log('[Seeder]: Conectado a MongoDB...');

    // Clear existing products and orders so database starts clean
    await Product.deleteMany();
    await Order.deleteMany();

    // Keep administrator credentials out of source control.
    const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    const adminPassword = process.env.ADMIN_PASSWORD;
    if (adminEmail && adminPassword) {
      let adminUser = await User.findOne({ email: adminEmail });
      if (!adminUser) adminUser = new User({ name: 'Admin AG Tech', email: adminEmail });
      adminUser.name = 'Admin AG Tech';
      adminUser.password = adminPassword;
      adminUser.role = 'admin';
      await adminUser.save();
    }

    console.log(`[Seeder]: El catálogo de productos está limpio y listo para agregar nuevos productos.`);
    process.exit(0);
  } catch (error) {
    console.error(`[Seeder Error]: ${error.message}`);
    process.exit(1);
  }
};

seedData();
