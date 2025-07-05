const mongoose = require('mongoose');

const showSchema = new mongoose.Schema({
  movieId: { type: mongoose.Schema.Types.ObjectId, ref: 'Movie' },
  theaterId: { type: mongoose.Schema.Types.ObjectId, ref: 'Theater' },
  showTime: Date,
  price: Number,
  availableSeats: Number,
});

module.exports = mongoose.model('Show', showSchema);
