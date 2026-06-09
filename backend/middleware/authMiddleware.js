const jwt = require('jsonwebtoken');

/**
 * Protect routes by verifying JWT cookie
 */
module.exports = (req, res, next) => {
  // Read token from cookies
  const token = req.cookies ? req.cookies.token : null;

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Access denied. Please sign in to continue.'
    });
  }

  try {
    // Verify token
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || 'super_secret_pastel_theme_key_12345'
    );
    
    // Attach decoded user info to the request object
    req.user = {
      id: decoded.id,
      name: decoded.name,
      email: decoded.email
    };
    
    next();
  } catch (error) {
    console.error('Auth Middleware JWT Error:', error.message);
    
    // Clear the invalid cookie
    res.clearCookie('token');
    
    return res.status(401).json({
      success: false,
      message: 'Session invalid or expired. Please login again.'
    });
  }
};
