const mongoose = require('mongoose');

const bankAccountSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', unique: true, required: true },
  accountNumber: { type: String, unique: true, required: true },
  cvv: { type: String, required: true },
  expiry: { type: String, required: true },
  balance: { type: Number, default: 0 },
});

module.exports = mongoose.model('BankAccount', bankAccountSchema);
