/**
 * Movie Model
 * Defines movie schema with all required attributes
 */

const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Movie name is required'],
    trim: true,
    maxlength: [100, 'Movie name cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Movie description is required'],
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  year: {
    type: Number,
    required: [true, 'Release year is required'],
    min: [1900, 'Year must be after 1900'],
    max: [new Date().getFullYear() + 5, 'Year cannot be more than 5 years in the future']
  },
  genres: [{
    type: String,
    required: true,
    enum: {
      values: [
        'Action', 'Adventure', 'Animation', 'Biography', 'Comedy', 
        'Crime', 'Documentary', 'Drama', 'Family', 'Fantasy', 
        'Horror', 'Musical', 'Mystery', 'Romance', 'Sci-Fi', 
        'Sport', 'Thriller', 'War', 'Western'
      ],
      message: 'Please select valid genres'
    }
  }],
  rating: {
    type: Number,
    required: [true, 'Rating is required'],
    min: [1, 'Rating must be between 1 and 10'],
    max: [10, 'Rating must be between 1 and 10']
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

// Index for better search performance
movieSchema.index({ name: 'text', description: 'text' });

module.exports = mongoose.model('Movie', movieSchema);