const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const fs = require('fs');
const connectDB = require('./config/db');

// Route imports
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');
const adminRoutes = require('./routes/adminRoutes');

// Middleware imports
const { errorHandler, notFound } = require('./middleware/errorHandler');

// Load environment variables
dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();

// Global Middlewares
app.use(
  cors({
    origin: true, // Allow any requesting origin
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
  })
);
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Root welcome endpoint (Fixes Render 404 on GET /)
app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    message: 'AG Tech API E-Commerce Running on Render',
    health: '/api/health',
    timestamp: new Date()
  });
});

// Favicon handler (Fixes Render 404 on GET /favicon.ico)
app.get('/favicon.ico', (req, res) => res.status(204).end());

// API Health Check
app.get('/api/health', (req, res) => {
  const databaseReady = require('mongoose').connection.readyState === 1;
  res.status(databaseReady ? 200 : 503).json({
    status: databaseReady ? 'ok' : 'unavailable',
    message: databaseReady ? 'AG Tech API E-Commerce Running' : 'Base de datos no conectada',
    timestamp: new Date()
  });
});

// API Routes Mount
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/admin', adminRoutes);

// Static file serving for Production if frontend build exists
const frontendBuildPath = path.join(__dirname, '../frontend/dist');
if (fs.existsSync(frontendBuildPath)) {
  app.use(express.static(frontendBuildPath));

  app.get('/{*path}', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(frontendBuildPath, 'index.html'), (err) => {
      if (err && !res.headersSent) {
        next();
      }
    });
  });
}

// Error Handling Middlewares
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`===========================================`);
      console.log(` AG TECH API Server Running on Port ${PORT}`);
      console.log(` Environment: ${process.env.NODE_ENV || 'development'}`);
      console.log(`===========================================`);
    });
  } catch (error) {
    console.error(`[Startup Error] MongoDB connection failed: ${error.message}`);
    process.exitCode = 1;
  }
};

if (require.main === module) void startServer();

module.exports = app;
