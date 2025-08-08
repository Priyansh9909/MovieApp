/**
 * Enhanced Seed Data Script
 * Populates the database with comprehensive sample users and movies
 */

const mongoose = require('mongoose');
const User = require('./models/User');
const Movie = require('./models/Movie');
require('dotenv').config();

const sampleUsers = [
  {
    username: 'moviefan',
    email: 'moviefan@example.com',
    password: 'password123'
  },
  {
    username: 'cinephile',
    email: 'cinephile@example.com',
    password: 'password123'
  },
  {
    username: 'filmcritic',
    email: 'critic@example.com',
    password: 'password123'
  },
  {
    username: 'hollywoodlover',
    email: 'hollywood@example.com',
    password: 'password123'
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Movie.deleteMany({});
    console.log('Cleared existing data');

    // Insert sample users
    const users = await User.insertMany(sampleUsers);
    console.log(`Inserted ${users.length} users`);

    // Comprehensive sample movies with detailed descriptions
    const sampleMovies = [
      {
        name: 'The Godfather',
        description: 'The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son. A masterpiece of cinema that explores themes of power, family, and moral corruption in post-war America.',
        year: 1972,
        genres: ['Crime', 'Drama'],
        rating: 9.2,
        user: users[0]._id
      },
      {
        name: 'Inception',
        description: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O. Christopher Nolan\'s mind-bending thriller that questions the nature of reality.',
        year: 2010,
        genres: ['Action', 'Sci-Fi', 'Thriller'],
        rating: 8.8,
        user: users[0]._id
      },
      {
        name: 'The Dark Knight',
        description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
        year: 2008,
        genres: ['Action', 'Crime', 'Drama'],
        rating: 9.0,
        user: users[1]._id
      },
      {
        name: 'Pulp Fiction',
        description: 'The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption. Tarantino\'s iconic non-linear narrative redefined modern cinema.',
        year: 1994,
        genres: ['Crime', 'Drama'],
        rating: 8.9,
        user: users[1]._id
      },
      {
        name: 'Schindler\'s List',
        description: 'In German-occupied Poland during World War II, industrialist Oskar Schindler gradually becomes concerned for his Jewish workforce after witnessing their persecution by the Nazis.',
        year: 1993,
        genres: ['Biography', 'Drama', 'War'],
        rating: 9.0,
        user: users[2]._id
      },
      {
        name: 'The Lord of the Rings: The Fellowship of the Ring',
        description: 'A meek Hobbit from the Shire and eight companions set out on a journey to destroy the powerful One Ring and save Middle-earth from the Dark Lord Sauron.',
        year: 2001,
        genres: ['Adventure', 'Drama', 'Fantasy'],
        rating: 8.8,
        user: users[2]._id
      },
      {
        name: 'Forrest Gump',
        description: 'The presidencies of Kennedy and Johnson, the Vietnam War, the Watergate scandal and other historical events unfold from the perspective of an Alabama man with an IQ of 75.',
        year: 1994,
        genres: ['Drama', 'Romance'],
        rating: 8.8,
        user: users[3]._id
      },
      {
        name: 'Goodfellas',
        description: 'The story of Henry Hill and his life in the mob, covering his relationship with his wife Karen Hill and his mob partners Jimmy Conway and Tommy DeVito.',
        year: 1990,
        genres: ['Biography', 'Crime', 'Drama'],
        rating: 8.7,
        user: users[3]._id
      },
      {
        name: 'The Matrix',
        description: 'A computer programmer is led to fight an underground war against powerful computers who have constructed his entire reality with a system called the Matrix.',
        year: 1999,
        genres: ['Action', 'Sci-Fi'],
        rating: 8.7,
        user: users[0]._id
      },
      {
        name: 'Star Wars: Episode IV - A New Hope',
        description: 'Luke Skywalker joins forces with a Jedi Knight, a cocky pilot, a Wookiee and two droids to save the galaxy from the Empire\'s world-destroying battle station.',
        year: 1977,
        genres: ['Action', 'Adventure', 'Fantasy'],
        rating: 8.6,
        user: users[1]._id
      },
      {
        name: 'Casablanca',
        description: 'A cynical expatriate American cafe owner struggles to decide whether or not to help his former lover and her fugitive husband escape the Nazis in French Morocco.',
        year: 1942,
        genres: ['Drama', 'Romance', 'War'],
        rating: 8.5,
        user: users[2]._id
      },
      {
        name: 'Parasite',
        description: 'A poor family schemes to become employed by a wealthy family by infiltrating their household and posing as unrelated, highly qualified individuals.',
        year: 2019,
        genres: ['Comedy', 'Drama', 'Thriller'],
        rating: 8.5,
        user: users[3]._id
      },
      {
        name: 'Interstellar',
        description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival when Earth faces environmental collapse.',
        year: 2014,
        genres: ['Adventure', 'Drama', 'Sci-Fi'],
        rating: 8.6,
        user: users[0]._id
      },
      {
        name: 'The Shawshank Redemption',
        description: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency. A story about hope, friendship, and the human spirit.',
        year: 1994,
        genres: ['Drama'],
        rating: 9.3,
        user: users[1]._id
      },
      {
        name: 'Titanic',
        description: 'A seventeen-year-old aristocrat falls in love with a kind but poor artist aboard the luxurious, ill-fated R.M.S. Titanic.',
        year: 1997,
        genres: ['Drama', 'Romance'],
        rating: 7.8,
        user: users[2]._id
      },
      {
        name: 'Avatar',
        description: 'A paraplegic Marine dispatched to the moon Pandora on a unique mission becomes torn between following his orders and protecting the world he feels is his home.',
        year: 2009,
        genres: ['Action', 'Adventure', 'Fantasy'],
        rating: 7.8,
        user: users[3]._id
      },
      {
        name: 'The Avengers',
        description: 'Earth\'s mightiest heroes must come together and learn to fight as a team if they are going to stop the mischievous Loki and his alien army from enslaving humanity.',
        year: 2012,
        genres: ['Action', 'Adventure', 'Sci-Fi'],
        rating: 8.0,
        user: users[0]._id
      },
      {
        name: 'Jurassic Park',
        description: 'A pragmatic paleontologist visiting an almost complete theme park is tasked with protecting a couple of kids after a power failure causes the park\'s cloned dinosaurs to run loose.',
        year: 1993,
        genres: ['Adventure', 'Sci-Fi', 'Thriller'],
        rating: 8.1,
        user: users[1]._id
      }
    ];

    const movies = await Movie.insertMany(sampleMovies);
    console.log(`Inserted ${movies.length} movies`);

    console.log('✅ Enhanced sample data inserted successfully');
    console.log('\n🎬 Sample Movie Collection Includes:');
    console.log('   • Classic films (Casablanca, The Godfather)');
    console.log('   • Modern blockbusters (Avengers, Avatar)');
    console.log('   • Award winners (Parasite, Schindler\'s List)');
    console.log('   • Different genres and decades');
    console.log('\n👥 Sample login credentials:');
    console.log('   Email: moviefan@example.com     | Password: password123');
    console.log('   Email: cinephile@example.com    | Password: password123');
    console.log('   Email: critic@example.com       | Password: password123');
    console.log('   Email: hollywood@example.com    | Password: password123');
    console.log('\n🚀 Start the app: npm run dev');
    console.log('🌐 Visit: http://localhost:3000');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();