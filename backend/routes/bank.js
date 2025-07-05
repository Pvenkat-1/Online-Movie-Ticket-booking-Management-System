const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const BankAccount = require('../models/BankAccount');

// GET current user's account
router.get('/account', auth, async (req, res) => {
  const account = await BankAccount.findOne({ userId: req.user.id });
  if (!account) return res.status(404).json({ message: 'No account found' });
  res.json(account);
});

// Create account with user-provided details
router.post('/create-account', auth, async (req, res) => {
  const { accountNumber, cvv, expiry } = req.body;

  if (!accountNumber || !cvv || !expiry) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  const existing = await BankAccount.findOne({ userId: req.user.id });
  if (existing) return res.status(400).json({ message: 'Account already exists' });

  const account = new BankAccount({
    userId: req.user.id,
    accountNumber,
    cvv,
    expiry,
    balance: 0
  });

  await account.save();

  res.json({ message: 'Account created', account });
});

// Add money
router.post('/add-money', auth, async (req, res) => {
  const { accountNumber, cvv, expiry, amount } = req.body;

  const account = await BankAccount.findOne({ userId: req.user.id });
  if (!account) return res.status(404).json({ message: 'No account found' });

  if (
    account.accountNumber !== accountNumber ||
    account.cvv !== cvv ||
    account.expiry !== expiry
  ) {
    return res.status(400).json({ message: 'Invalid account details' });
  }

  account.balance += amount;
  await account.save();

  res.json({ message: 'Money added', balance: account.balance });
});

module.exports = router;
