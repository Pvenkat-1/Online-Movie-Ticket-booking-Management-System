const express = require('express');
const router = express.Router();
const multer = require('multer');
const mongoose = require('mongoose');
const Movie = require('../models/Movie');
const Theater = require('../models/Theater');
const Show = require('../models/Show');

// Multer setup for file uploads
const storage = multer.diskStorage({
  destination: './uploads/',
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage });

// ✅ GET all movies (for admin dashboard)
router.get('/movies', async (req, res) => {
  try {
    const movies = await Movie.find();
    res.json(movies);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ GET all theaters (for admin dashboard)
router.get('/theaters', async (req, res) => {
  try {
    const theaters = await Theater.find();
    res.json(theaters);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add movie
router.post('/movies', upload.single('poster'), async (req, res) => {
  try {
    const movie = new Movie({
      name: req.body.name,
      description: req.body.description,
      poster: req.file.filename,
    });
    await movie.save();
    res.json(movie);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add theater
router.post('/theaters', async (req, res) => {
  try {
    const theater = new Theater(req.body);
    await theater.save();
    res.json(theater);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add show with ID validation
router.post('/shows', async (req, res) => {
  try {
    const { movieId, theaterId, showTime, price } = req.body;

    if (!mongoose.Types.ObjectId.isValid(movieId)) {
      return res.status(400).json({ message: 'Invalid movie ID' });
    }

    if (!mongoose.Types.ObjectId.isValid(theaterId)) {
      return res.status(400).json({ message: 'Invalid theater ID' });
    }

    const theater = await Theater.findById(theaterId);
    if (!theater) {
      return res.status(404).json({ message: 'Theater not found' });
    }

    const show = new Show({
      movieId,
      theaterId,
      showTime,
      price,
      availableSeats: theater.totalSeats,
    });

    await show.save();
    res.json(show);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
