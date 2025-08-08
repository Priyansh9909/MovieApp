# 🎬 Movie Management App

A full-stack web application for managing movies built with Express.js, MongoDB, and Pug templates.

## 📋 Features

- **User Authentication** - Register, login, logout with session management
- **Movie CRUD Operations** - Create, read, update, delete movies
- **Advanced Search & Filtering** - Filter by genre, sort by rating/year/name
- **User Authorization** - Users can only edit/delete their own movies
- **Professional UI** - Responsive design with Bootstrap and custom CSS
- **Input Validation** - Server-side validation with error handling
- **Database Integration** - MongoDB with Mongoose ODM

## 🛠️ Technology Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB, Mongoose
- **Template Engine**: Pug
- **Authentication**: bcryptjs, express-session
- **Validation**: express-validator
- **Styling**: Bootstrap 5, Custom CSS
- **Development**: Nodemon

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- Git

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/Priyansh9909/MovieApp.git
   cd MovieApp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   MONGODB_URI=mongodb://localhost:27017/movieapp
   SESSION_SECRET=your-super-secret-session-key-here
   PORT=3000
   NODE_ENV=development
   ```

4. **Start MongoDB**
   ```bash
   # On macOS with Homebrew
   brew services start mongodb-community
   
   # Or start manually
   mongod
   ```

5. **Seed the database (optional)**
   ```bash
   npm run seed
   ```

6. **Start the application**
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

7. **Access the application**
   Open your browser and visit `http://localhost:3000`

## Sample Login Credentials

After running the seed script:
- Email: `moviefan@example.com` | Password: `password123`
- Email: `cinephile@example.com` | Password: `password123`

## Project Structure

```
movie-app/
├── app.js                 # Main application file
├── package.json           # Dependencies and scripts
├── Procfile              # Heroku deployment configuration
├── config/
│   └── database.js       # MongoDB connection
├── models/
│   ├── User.js           # User model
│   └── Movie.js          # Movie model
├── routes/
│   ├── auth.js           # Authentication routes
│   └── movies.js         # Movie CRUD routes
├── middleware/
│   └── auth.js           # Authentication middleware
├── views/
│   ├── layout.pug        # Base template
│   ├── index.pug         # Home page
│   ├── error.pug         # Error page
│   ├── auth/
│   │   ├── login.pug     # Login form
│   │   └── register.pug  # Registration form
│   └── movies/
│       ├── index.pug     # Movies listing
│       ├── show.pug      # Movie details
│       ├── add.pug       # Add movie form
│       └── edit.pug      # Edit movie form
├── public/
│   ├── css/
│   │   └── style.css     # Custom styles
│   └── js/
│       └── app.js        # Client-side JavaScript
└── seedData.js           # Database seeding script
```

## API Routes

### Authentication Routes
- `GET /auth/register` - Registration form
- `POST /auth/register` - Create new user
- `GET /auth/login` - Login form
- `POST /auth/login` - Authenticate user
- `POST /auth/logout` - Logout user

### Movie Routes
- `GET /movies` - List all movies
- `GET /movies/add` - Add movie form (authenticated)
- `POST /movies/add` - Create new movie (authenticated)
- `GET /movies/:id` - View movie details
- `GET /movies/:id/edit` - Edit movie form (owner only)
- `PUT /movies/:id` - Update movie (owner only)
- `DELETE /movies/:id` - Delete movie (owner only)

## Deployment to Heroku

1. **Install Heroku CLI**
   Visit [Heroku CLI](https://devcenter.heroku.com/articles/heroku-cli) for installation instructions.

2. **Login to Heroku**
   ```bash
   heroku login
   ```

3. **Create Heroku app**
   ```bash
   heroku create your-movie-app-name
   ```

4. **Set environment variables**
   ```bash
   heroku config:set NODE_ENV=production
   heroku config:set SESSION_SECRET=your_production_secret_key
   heroku config:set MONGODB_URI=your_mongodb_atlas_connection_string
   ```

5. **Deploy to Heroku**
   ```bash
   git add .
   git commit -m "Deploy to Heroku"
   git push heroku main
   ```

6. **Open your app**
   ```bash
   heroku open
   ```

## Features Implemented

### ✅ Express app with Pug templates (20 points)
- Complete Express.js application setup
- Pug template engine integration
- MongoDB connection with Mongoose

### ✅ Add, edit, and delete movie (20 points)
- Full CRUD operations for movies
- Form validation and error handling
- Movie model with name, description, year, genres, rating

### ✅ Login and Logout (20 points)
- User authentication with sessions
- Password hashing with bcrypt
- Secure login/logout functionality

### ✅ User Registration and Route restriction (20 points)
- User registration with validation
- Route protection middleware
- Owner-only access for edit/delete operations

### ✅ Heroku Deployment (20 points)
- Heroku-ready configuration
- Procfile for deployment
- Environment variable management

## License

This project is licensed under the MIT License.