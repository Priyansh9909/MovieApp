/**
 * Movie Management Application
 * Main application file with Express, Pug, and MongoDB
 */

const express = require('express');
const path = require('path');
const session = require('express-session');
const flash = require('connect-flash');
const methodOverride = require('method-override');
require('dotenv').config();

// Import database connection
const connectDB = require('./config/database');

// Import middleware
const { addUserToLocals } = require('./middleware/auth');

// Import routes
const movieRoutes = require('./routes/movies');
const authRoutes = require('./routes/auth');

// Create Express app
const app = express();

// Connect to database
connectDB();

// View engine setup (Pug)
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Body parsing middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Method override for PUT and DELETE requests
app.use(methodOverride('_method'));

// Session configuration
app.use(session({
  secret: process.env.SESSION_SECRET || 'your-secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 24 * 60 * 60 * 1000 // 24 hours
  }
}));

// Flash messages
app.use(flash());

// Global middleware for flash messages and user info
app.use((req, res, next) => {
  res.locals.success = req.flash('success');
  res.locals.error = req.flash('error');
  next();
});

// Add user info to all templates
app.use(addUserToLocals);

// Routes
app.use('/movies', movieRoutes);
app.use('/auth', authRoutes);

// Home route
app.get('/', (req, res) => {
  res.render('index', {
    title: 'Movie Management App'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).render('error', {
    title: 'Page Not Found',
    message: 'The page you are looking for does not exist.',
    status: 404
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.status || 500).render('error', {
    title: 'Server Error',
    message: err.message || 'Internal Server Error',
    status: err.status || 500
  });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🎬 Movie App running on port ${PORT}`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🗄️  Database: MongoDB`);
});

module.exports = app;