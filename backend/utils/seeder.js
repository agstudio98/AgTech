const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/agtech_db');
    console.log('[Seeder]: Conectado a MongoDB...');

    // Clear existing products and orders so database starts clean
    await Product.deleteMany();
    await Order.deleteMany();

    // Create Admin User if not exists
    const adminExists = await User.findOne({ role: 'admin' });
    if (!adminExists) {
      await User.create({
        name: 'Admin AG Tech',
        email: 'admin@agtech.com',
        password: 'admin123',
        role: 'admin'
      });
      console.log(`[Seeder]: Usuario Administrador creado.`);
    }

    console.log(`[Seeder]: El catálogo de productos está limpio y listo para agregar nuevos productos.`);
    process.exit(0);
  } catch (error) {
    console.error(`[Seeder Error]: ${error.message}`);
    process.exit(1);
  }
};

seedData();
