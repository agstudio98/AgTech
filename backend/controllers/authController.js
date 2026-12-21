const User = require('../models/User');
const jwt = require('jsonwebtoken');
const { OAuth2Client } = require('google-auth-library');
const GOOGLE_CLIENT_ID = '179075373398-m4luve9oitf58ldl8ldu1ff84mk993b2.apps.googleusercontent.com';
const googleClient = new OAuth2Client(GOOGLE_CLIENT_ID);

const generateToken = (id) => {
  if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET no está configurado');
  return jwt.sign(
    { id },
    process.env.JWT_SECRET,
    { expiresIn: '30d' }
  );
};

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Por favor ingrese email y contraseña' });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });

    if (user && (await user.matchPassword(password))) {
      return res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id)
      });
    } else {
      return res.status(401).json({ message: 'Credenciales inválidas (email o contraseña incorrectos)' });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Get current user profile
// @route   GET /api/auth/me
// @access  Private
const getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }
    return res.json(user);
  } catch (error) {
    next(error);
  }
};

const googleLoginUser = async (req, res, next) => {
  try {
    if (typeof req.body.credential !== 'string') {
      return res.status(400).json({ message: 'Google no devolvió una credencial válida' });
    }
    const ticket = await googleClient.verifyIdToken({ idToken: req.body.credential, audience: GOOGLE_CLIENT_ID });
    const profile = ticket.getPayload();
    if (!profile?.email || profile.email_verified !== true) {
      return res.status(401).json({ message: 'Google no confirmó la dirección de correo' });
    }
    const user = await User.findOne({ email: profile.email.trim().toLowerCase() });
    if (!user || user.role !== 'admin') {
      return res.status(403).json({ message: 'Esta cuenta de Google no tiene acceso de administrador' });
    }
    return res.json({
      _id: user._id, name: user.name, email: user.email, role: user.role,
      token: generateToken(user._id),
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  loginUser,
  googleLoginUser,
  getMe
};
