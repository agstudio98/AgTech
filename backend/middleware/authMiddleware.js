const crypto = require('crypto');
const User = require('../models/User');
const AuthSession = require('../models/AuthSession');

const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const tokenHash = crypto.createHash('sha256').update(token).digest('hex');
      const session = await AuthSession.findOne({ tokenHash, expiresAt: { $gt: new Date() } });
      req.user = session ? await User.findById(session.user).select('-password') : null;
      if (!req.user) {
        return res.status(401).json({ message: 'Usuario no encontrado' });
      }
      return next();
    } catch (error) {
      console.error('Session verification error:', error.message);
      return res.status(401).json({ message: 'No autorizado, sesión inválida o expirada' });
    }
  }

  if (!token) {
    return res.status(401).json({ message: 'No autorizado, sin token de acceso' });
  }
};

const admin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    return next();
  }
  return res.status(403).json({ message: 'Acceso denegado: requiere rol de Administrador' });
};

module.exports = { protect, admin };
