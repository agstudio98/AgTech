const User = require('../models/User');
const AuthSession = require('../models/AuthSession');
const crypto = require('crypto');
const { OAuth2Client } = require('google-auth-library');
const GOOGLE_CLIENT_ID = '179075373398-m4luve9oitf58ldl8ldu1ff84mk993b2.apps.googleusercontent.com';
const googleClient = new OAuth2Client(GOOGLE_CLIENT_ID);

const createSessionToken = async (userId) => {
  const token = crypto.randomBytes(32).toString('base64url');
  const tokenHash = crypto.createHash('sha256').update(token).digest('hex');
  await AuthSession.create({ user: userId, tokenHash, expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) });
  return token;
};

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res, next) => {
  try {
    const { email, username, password } = req.body;
    const loginName = typeof username === 'string' ? username.trim().toLowerCase() : '';
    const loginEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';

    if ((!loginName && !loginEmail) || !password) {
      return res.status(400).json({ message: 'Ingresá tu usuario y contraseña.' });
    }

    const user = await User.findOne(loginName ? { username: loginName } : { email: loginEmail });

    if (user && (await user.matchPassword(password))) {
      return res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: await createSessionToken(user._id)
      });
    } else {
      return res.status(401).json({ message: 'Usuario o contraseña incorrectos.' });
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
      token: await createSessionToken(user._id),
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
