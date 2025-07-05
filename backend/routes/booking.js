const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');

const Booking = require('../models/Booking');
const Show = require('../models/Show');
const BankAccount = require('../models/BankAccount');

// POST /api/user/bookings — create booking
router.post('/bookings', auth, async (req, res) => {
  try {
    const { showId, seatsBooked } = req.body;

    if (!showId || !seatsBooked || seatsBooked <= 0) {
      return res.status(400).json({ message: 'Invalid booking details' });
    }

    // Fetch show
    const show = await Show.findById(showId);
    if (!show) {
      return res.status(404).json({ message: 'Show not found' });
    }

    // Check available seats
    if (show.availableSeats < seatsBooked) {
      return res.status(400).json({ message: 'Not enough seats available' });
    }

    // Calculate booking cost
    const bookingCost = show.price * seatsBooked;

    // Fetch user's bank account
    let account = await BankAccount.findOne({ userId: req.user.id });
    if (!account) {
      return res.status(400).json({ message: 'No bank account found. Please add money first.' });
    }

    // Check balance
    if (account.balance < bookingCost) {
      return res.status(400).json({ message: `Insufficient balance. You need ₹${bookingCost}, but you have ₹${account.balance}.` });
    }

    // Deduct amount from balance
    account.balance -= bookingCost;
    await account.save();

    // Deduct seats from show
    show.availableSeats -= seatsBooked;
    await show.save();

    // Create booking
    const booking = new Booking({
      userId: req.user.id,
      showId,
      seatsBooked,
    });
    await booking.save();

    res.json({
      message: 'Booking successful',
      booking,
      remainingBalance: account.balance
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Something went wrong' });
  }
});

// GET /api/user/bookings — get current user's bookings
router.get('/bookings', auth, async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.user.id }).populate({
      path: 'showId',
      populate: { path: 'theaterId movieId' }
    });
    res.json(bookings);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Something went wrong' });
  }
});

module.exports = router;
