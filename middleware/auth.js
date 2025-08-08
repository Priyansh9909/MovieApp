/**
 * Authentication Middleware
 * Protects routes and manages user sessions
 */

// Middleware to check if user is authenticated
const isAuthenticated = (req, res, next) => {
  if (req.session && req.session.userId) {
    return next();
  }
  req.flash('error', 'Please log in to access this page');
  res.redirect('/auth/login');
};

// Middleware to check if user is not authenticated (for login/register pages)
const isNotAuthenticated = (req, res, next) => {
  if (!req.session || !req.session.userId) {
    return next();
  }
  res.redirect('/movies');
};

// Middleware to add user info to all templates
const addUserToLocals = async (req, res, next) => {
  if (req.session && req.session.userId) {
    try {
      const User = require('../models/User');
      const user = await User.findById(req.session.userId).select('-password');
      res.locals.user = user;
    } catch (error) {
      console.error('Error fetching user:', error);
    }
  }
  next();
};

module.exports = {
  isAuthenticated,
  isNotAuthenticated,
  addUserToLocals
};