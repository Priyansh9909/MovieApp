/**
 * Movie Routes
 * Handles all movie-related operations
 */

const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Movie = require('../models/Movie');
const { isAuthenticated } = require('../middleware/auth');

// Available genres for form dropdown
const availableGenres = [
  'Action', 'Adventure', 'Animation', 'Biography', 'Comedy', 
  'Crime', 'Documentary', 'Drama', 'Family', 'Fantasy', 
  'Horror', 'Musical', 'Mystery', 'Romance', 'Sci-Fi', 
  'Sport', 'Thriller', 'War', 'Western'
];

// @route   GET /movies/search
// @desc    Search movies by name or description
// @access  Public
router.get('/search', async (req, res) => {
  try {
    const { q, genre } = req.query;
    let query = {};
    
    if (q && q.trim() !== '') {
      query.$or = [
        { name: { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } }
      ];
    }
    
    if (genre && genre !== 'all') {
      query.genres = { $in: [genre] };
    }
    
    const movies = await Movie.find(query)
      .populate('user', 'username')
      .sort({ createdAt: -1 });
    
    // Get all unique genres for filter dropdown
    const allMovies = await Movie.find();
    const allGenres = [...new Set(allMovies.flatMap(movie => movie.genres))].sort();
    
    // Get genre counts
    const genreCounts = {};
    allGenres.forEach(g => {
      genreCounts[g] = allMovies.filter(movie => movie.genres.includes(g)).length;
    });
    
    res.render('movies/index', {
      title: q ? `Search Results for "${q}"` : 'Search Movies',
      movies,
      availableGenres: allGenres,
      genreCounts,
      currentGenre: genre || 'all',
      searchQuery: q || '',
      isSearch: true
    });
  } catch (error) {
    console.error('Error searching movies:', error);
    req.flash('error', 'Error searching movies');
    res.redirect('/movies');
  }
});

// @route   GET /movies
// @desc    Display all movies with optional genre filtering
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { genre, sort } = req.query;
    let query = {};
    let sortOptions = {};
    
    // Filter by genre if specified
    if (genre && genre !== 'all') {
      query.genres = { $in: [genre] };
    }
    
    // Sort options
    switch (sort) {
      case 'name':
        sortOptions = { name: 1 };
        break;
      case 'year-desc':
        sortOptions = { year: -1 };
        break;
      case 'year-asc':
        sortOptions = { year: 1 };
        break;
      case 'rating-desc':
        sortOptions = { rating: -1 };
        break;
      case 'rating-asc':
        sortOptions = { rating: 1 };
        break;
      default:
        sortOptions = { createdAt: -1 };
    }
    
    const movies = await Movie.find(query)
      .populate('user', 'username')
      .sort(sortOptions);
    
    // Get all unique genres for filter dropdown
    const allMovies = await Movie.find();
    const allGenres = [...new Set(allMovies.flatMap(movie => movie.genres))].sort();
    
    // Get genre counts
    const genreCounts = {};
    allGenres.forEach(g => {
      genreCounts[g] = allMovies.filter(movie => movie.genres.includes(g)).length;
    });
    
    res.render('movies/index', {
      title: genre ? `${genre} Movies` : 'All Movies',
      movies,
      availableGenres: allGenres,
      genreCounts,
      currentGenre: genre || 'all',
      currentSort: sort || 'newest'
    });
  } catch (error) {
    console.error('Error fetching movies:', error);
    req.flash('error', 'Error loading movies');
    res.redirect('/');
  }
});

// @route   GET /movies/add
// @desc    Show add movie form
// @access  Private
router.get('/add', isAuthenticated, (req, res) => {
  res.render('movies/add', {
    title: 'Add New Movie',
    genres: availableGenres
  });
});

// @route   POST /movies/add
// @desc    Create new movie
// @access  Private
router.post('/add', [
  isAuthenticated,
  body('name')
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Movie name is required and must be less than 100 characters'),
  body('description')
    .trim()
    .isLength({ min: 10, max: 1000 })
    .withMessage('Description must be between 10 and 1000 characters'),
  body('year')
    .isInt({ min: 1900, max: new Date().getFullYear() + 5 })
    .withMessage('Please enter a valid year'),
  body('genres')
    .isArray({ min: 1 })
    .withMessage('Please select at least one genre'),
  body('rating')
    .isFloat({ min: 1, max: 10 })
    .withMessage('Rating must be between 1 and 10')
], async (req, res) => {
  const errors = validationResult(req);
  
  if (!errors.isEmpty()) {
    return res.render('movies/add', {
      title: 'Add New Movie',
      genres: availableGenres,
      errors: errors.array(),
      formData: req.body
    });
  }
  
  try {
    const { name, description, year, genres, rating } = req.body;
    
    const movie = new Movie({
      name,
      description,
      year: parseInt(year),
      genres: Array.isArray(genres) ? genres : [genres],
      rating: parseFloat(rating),
      user: req.session.userId
    });
    
    await movie.save();
    req.flash('success', 'Movie added successfully!');
    res.redirect('/movies');
  } catch (error) {
    console.error('Error creating movie:', error);
    req.flash('error', 'Error adding movie. Please try again.');
    res.render('movies/add', {
      title: 'Add New Movie',
      genres: availableGenres,
      formData: req.body
    });
  }
});

// @route   GET /movies/:id
// @desc    Show movie details
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id)
      .populate('user', 'username');
    
    if (!movie) {
      req.flash('error', 'Movie not found');
      return res.redirect('/movies');
    }
    
    res.render('movies/show', {
      title: movie.name,
      movie
    });
  } catch (error) {
    console.error('Error fetching movie:', error);
    req.flash('error', 'Error loading movie details');
    res.redirect('/movies');
  }
});

// @route   GET /movies/:id/edit
// @desc    Show edit movie form
// @access  Private (only movie owner)
router.get('/:id/edit', isAuthenticated, async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    
    if (!movie) {
      req.flash('error', 'Movie not found');
      return res.redirect('/movies');
    }
    
    // Check if user owns this movie
    if (movie.user.toString() !== req.session.userId) {
      req.flash('error', 'You can only edit your own movies');
      return res.redirect('/movies');
    }
    
    res.render('movies/edit', {
      title: 'Edit Movie',
      movie,
      genres: availableGenres
    });
  } catch (error) {
    console.error('Error fetching movie for edit:', error);
    req.flash('error', 'Error loading movie for editing');
    res.redirect('/movies');
  }
});

// @route   PUT /movies/:id
// @desc    Update movie
// @access  Private (only movie owner)
router.put('/:id', [
  isAuthenticated,
  body('name')
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Movie name is required and must be less than 100 characters'),
  body('description')
    .trim()
    .isLength({ min: 10, max: 1000 })
    .withMessage('Description must be between 10 and 1000 characters'),
  body('year')
    .isInt({ min: 1900, max: new Date().getFullYear() + 5 })
    .withMessage('Please enter a valid year'),
  body('genres')
    .isArray({ min: 1 })
    .withMessage('Please select at least one genre'),
  body('rating')
    .isFloat({ min: 1, max: 10 })
    .withMessage('Rating must be between 1 and 10')
], async (req, res) => {
  const errors = validationResult(req);
  
  try {
    const movie = await Movie.findById(req.params.id);
    
    if (!movie) {
      req.flash('error', 'Movie not found');
      return res.redirect('/movies');
    }
    
    // Check if user owns this movie
    if (movie.user.toString() !== req.session.userId) {
      req.flash('error', 'You can only edit your own movies');
      return res.redirect('/movies');
    }
    
    if (!errors.isEmpty()) {
      return res.render('movies/edit', {
        title: 'Edit Movie',
        movie: { ...movie.toObject(), ...req.body },
        genres: availableGenres,
        errors: errors.array()
      });
    }
    
    const { name, description, year, genres, rating } = req.body;
    
    movie.name = name;
    movie.description = description;
    movie.year = parseInt(year);
    movie.genres = Array.isArray(genres) ? genres : [genres];
    movie.rating = parseFloat(rating);
    
    await movie.save();
    req.flash('success', 'Movie updated successfully!');
    res.redirect(`/movies/${movie._id}`);
  } catch (error) {
    console.error('Error updating movie:', error);
    req.flash('error', 'Error updating movie. Please try again.');
    res.redirect(`/movies/${req.params.id}/edit`);
  }
});

// @route   DELETE /movies/:id
// @desc    Delete movie
// @access  Private (only movie owner)
router.delete('/:id', isAuthenticated, async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    
    if (!movie) {
      return res.status(404).json({ success: false, message: 'Movie not found' });
    }
    
    // Check if user owns this movie
    if (movie.user.toString() !== req.session.userId) {
      return res.status(403).json({ success: false, message: 'You can only delete your own movies' });
    }
    
    await Movie.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Movie deleted successfully' });
  } catch (error) {
    console.error('Error deleting movie:', error);
    res.status(500).json({ success: false, message: 'Error deleting movie' });
  }
});

module.exports = router;