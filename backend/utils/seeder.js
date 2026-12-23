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
    const adminUsername = (process.env.ADMIN_USERNAME || 'adminagtech').trim().toLowerCase();
    const adminPassword = process.env.ADMIN_PASSWORD;
    if (adminPassword) {
      let adminUser = await User.findOne({ username: adminUsername }) || await User.findOne({ role: 'admin' });
      if (!adminUser) adminUser = new User({ name: 'Admin AG Tech', email: `${adminUsername}@admin.agtech.local` });
      adminUser.name = 'Admin AG Tech';
      adminUser.username = adminUsername;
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
