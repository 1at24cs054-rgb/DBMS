const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// helper function to sign token
const signToken = (id, name, email) => {
  return jwt.sign(
    { id, name, email },
    process.env.JWT_SECRET || 'super_secret_pastel_theme_key_12345',
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
};

// helper function to set token cookie
const setCookie = (res, token) => {
  res.cookie('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000
  });
};

/**
 * Register User
 * POST /api/auth/signup
 */
exports.signup = async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ success: false, message: 'All fields are required' });
  }

  const nameTrimmed = name.trim();
  const emailTrimmed = email.trim().toLowerCase();

  if (password.length < 6) {
    return res.status(400).json({ success: false, message: 'Password must be at least 6 characters long' });
  }

  try {
    const existingUser = await User.findOne({ email: emailTrimmed });
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'Email address is already registered' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      name: nameTrimmed,
      email: emailTrimmed,
      password: hashedPassword
    });

    const token = signToken(user._id, user.name, user.email);
    setCookie(res, token);

    return res.status(201).json({
      success: true,
      message: 'Registration successful! Welcome.',
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    console.error('Signup Controller Error:', error);

    if (error.code === 11000 && error.keyPattern && error.keyPattern.email) {
      return res.status(400).json({ success: false, message: 'Email address is already registered' });
    }

    return res.status(500).json({ success: false, message: 'Internal server error occurred during registration' });
  }
};

/**
 * Login User
 * POST /api/auth/login
 */
exports.login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Please provide both email and password' });
  }

  const emailTrimmed = email.trim().toLowerCase();

  try {
    const user = await User.findOne({ email: emailTrimmed });
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    const token = signToken(user._id, user.name, user.email);
    setCookie(res, token);

    return res.json({
      success: true,
      message: 'Login successful! Redirecting...',
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    console.error('Login Controller Error:', error);
    return res.status(500).json({ success: false, message: 'Internal server error occurred during login' });
  }
};

/**
 * Reset/Forgot Password
 * POST /api/auth/forgot-password
 */
exports.forgotPassword = async (req, res) => {
  const { email, newPassword } = req.body;

  if (!email || !newPassword) {
    return res.status(400).json({ success: false, message: 'Please provide email and new password' });
  }

  const emailTrimmed = email.trim().toLowerCase();

  if (newPassword.length < 6) {
    return res.status(400).json({ success: false, message: 'New password must be at least 6 characters long' });
  }

  try {
    const user = await User.findOne({ email: emailTrimmed });
    if (!user) {
      return res.status(404).json({ success: false, message: 'No registered account found with this email' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    user.password = hashedPassword;
    await user.save();

    res.clearCookie('token');

    return res.json({
      success: true,
      message: 'Password updated successfully! You can now login with your new password.'
    });
  } catch (error) {
    console.error('Forgot Password Controller Error:', error);
    return res.status(500).json({ success: false, message: 'Internal server error occurred during password update' });
  }
};

/**
 * Logout User
 * POST /api/auth/logout
 */
exports.logout = (req, res) => {
  res.clearCookie('token');
  return res.json({ success: true, message: 'Logged out successfully' });
};

/**
 * Get User Details (Authorized session check)
 * GET /api/auth/me
 */
exports.getMe = (req, res) => {
  if (!req.user) {
    return res.status(401).json({ success: false, message: 'Not authenticated' });
  }
  return res.json({
    success: true,
    user: req.user
  });
};
