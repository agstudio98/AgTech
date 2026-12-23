const mongoose = require('mongoose');
const User = require('../models/User');

const initAdminUser = async () => {
  try {
    const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    const password = process.env.ADMIN_PASSWORD;
    if (!email || !password) {
      console.warn('[Admin Init]: Configurá ADMIN_EMAIL y ADMIN_PASSWORD para inicializar el acceso administrador.');
      return;
    }
    if (email !== 'admin@agtech.com') {
      await User.updateOne({ email: 'admin@agtech.com', role: 'admin' }, { $set: { role: 'customer' } });
    }
    let adminUser = await User.findOne({ email });
    if (!adminUser) adminUser = new User({ name: 'Admin AG Tech', email });
    adminUser.name = 'Admin AG Tech';
    adminUser.password = password;
    adminUser.role = 'admin';
    await adminUser.save();
    console.log(`[System]: Usuario Administrador inicializado -> Email: ${email}`);
  } catch (err) {
    console.error('[Admin Init Warning]:', err.message);
  }
};

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(
      process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/agtech_db',
      {
        serverSelectionTimeoutMS: 5000
      }
    );
    console.log(`[MongoDB Connected]: ${conn.connection.host}`);
    await initAdminUser();
  } catch (error) {
    console.error(`[MongoDB Connection Error]: ${error.message}`);
    console.error(
      `MongoDB no esta activo en 127.0.0.1:27017. Por favor inicie el servicio MongoDB o verifique el MONGO_URI en su archivo .env.`
    );
  }
};

module.exports = connectDB;

