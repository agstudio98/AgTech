const mongoose = require('mongoose');
const User = require('../models/User');

const initAdminUser = async () => {
  try {
    const username = (process.env.ADMIN_USERNAME || 'adminagtech').trim().toLowerCase();
    const password = process.env.ADMIN_PASSWORD;
    if (!password) {
      console.warn('[Admin Init]: Configurá ADMIN_PASSWORD para inicializar el acceso administrador.');
      return;
    }
    let adminUser = await User.findOne({ username });
    if (!adminUser) adminUser = await User.findOne({ role: 'admin' });
    if (!adminUser) adminUser = new User({ name: 'Admin AG Tech', email: `${username}@admin.agtech.local` });
    adminUser.name = 'Admin AG Tech';
    adminUser.username = username;
    adminUser.password = password;
    adminUser.role = 'admin';
    await adminUser.save();
    await User.updateMany({ role: 'admin', _id: { $ne: adminUser._id } }, { $set: { role: 'customer' } });
    console.log(`[System]: Usuario Administrador inicializado -> Usuario: ${username}`);
  } catch (err) {
    console.error('[Admin Init Warning]:', err.message);
  }
};

const connectDB = async () => {
  if (process.env.NODE_ENV === 'production' && !process.env.MONGO_URI) {
    throw new Error('MONGO_URI no está configurado en el entorno de producción.');
  }

  const conn = await mongoose.connect(
    process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/agtech_db',
    { serverSelectionTimeoutMS: 10000 }
  );
  console.log(`[MongoDB Connected]: ${conn.connection.host}`);
  await initAdminUser();
  return conn;
};

module.exports = connectDB;

