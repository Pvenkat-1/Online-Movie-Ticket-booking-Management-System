const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
  name: String,
  description: String,
  poster: String, // filename
});

module.exports = mongoose.model('Movie', movieSchema);
