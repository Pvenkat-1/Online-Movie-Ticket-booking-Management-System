const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Movie = require('../models/Movie');
const Show = require('../models/Show');
const Booking = require('../models/Booking');
const BankAccount = require('../models/BankAccount');
const { auth } = require('../middleware/auth');

// List movies
router.get('/movies', async (req, res) => {
  try {
    const movies = await Movie.find();
    res.json(movies);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error fetching movies' });
  }
});

// Get shows for a movie
router.get('/shows', async (req, res) => {
  try {
    const { movieId } = req.query;

    if (!mongoose.Types.ObjectId.isValid(movieId)) {
      return res.status(400).json({ message: 'Invalid movie ID' });
    }

    const shows = await Show.find({ movieId }).populate('theaterId');
    res.json(shows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error fetching shows' });
  }
});

// Book tickets (with money deduction ✅)
router.post('/bookings', auth, async (req, res) => {
  try {
    const { showId, seatsBooked } = req.body;
    const userId = req.user.id;

    if (!mongoose.Types.ObjectId.isValid(showId)) {
      return res.status(400).json({ message: 'Invalid show ID' });
    }

    const show = await Show.findById(showId);
    if (!show) {
      return res.status(404).json({ message: 'Show not found' });
    }

    if (show.availableSeats < seatsBooked) {
      return res.status(400).json({ message: 'Not enough seats available' });
    }

    const bookingCost = show.price * seatsBooked;

    const account = await BankAccount.findOne({ userId });
    if (!account) {
      return res.status(400).json({ message: 'No bank account found. Please create one and add money.' });
    }

    if (account.balance < bookingCost) {
      return res.status(400).json({ message: `Insufficient balance. You need ₹${bookingCost}, but have ₹${account.balance}.` });
    }

    account.balance -= bookingCost;
    await account.save();

    show.availableSeats -= seatsBooked;
    await show.save();

    const booking = new Booking({ userId, showId, seatsBooked });
    await booking.save();

    res.json({
      message: 'Booking successful',
      booking,
      remainingBalance: account.balance
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error booking tickets' });
  }
});

// Get user bookings
router.get('/bookings', auth, async (req, res) => {
  try {
    const userId = req.user.id;

    const bookings = await Booking.find({ userId }).populate({
      path: 'showId',
      populate: { path: 'theaterId movieId' }
    });
    res.json(bookings);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error fetching bookings' });
  }
});

module.exports = router;
