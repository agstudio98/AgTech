const mongoose = require('mongoose');
const User = require('../models/User');

const initAdminUser = async () => {
  try {
    const adminExists = await User.findOne({ role: 'admin' });
    if (!adminExists) {
      await User.create({
        name: 'Admin AG Tech',
        email: 'admin@agtech.com',
        password: 'admin123',
        role: 'admin'
      });
      console.log('[System]: Usuario Administrador inicializado -> Email: admin@agtech.com | Password: admin123');
    }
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

