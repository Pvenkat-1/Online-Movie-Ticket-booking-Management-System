const express = require('express');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
const cors = require('cors');
require('dotenv').config();
const bankRoutes = require('./routes/bank');
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(
  cors({
    origin: 'http://localhost:5173', // your frontend URL
    credentials: true,
  })
);

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI )
  .then(() => console.log('✅ MongoDB connected'))
  .catch((err) => console.error('❌ MongoDB connection error:', err));

// Routes
app.use('/uploads', express.static('uploads'));
app.use('/api/auth', require('./routes/auth')); // login/register
app.use('/api/admin', require('./routes/admin')); // admin: add movies/theaters/shows
app.use('/api/user', require('./routes/user'));   // user: browse/bookings
app.use('/api/bank', bankRoutes);

// Default route
app.get('/', (req, res) => {
  res.send('🎬 Movie Ticket Booking Backend is running');
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server started on port ${PORT}`));
