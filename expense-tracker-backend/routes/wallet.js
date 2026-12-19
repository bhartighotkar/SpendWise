const router = require('express').Router();
const WalletEntry = require('../models/WalletEntry');
const auth = require('../middleware/auth');
router.use(auth);
router.get('/', async (req, res, next) => { try { const entries = await WalletEntry.find({ userId: req.userId }).sort({ date: -1, createdAt: -1 }); const balance = entries.reduce((sum, e) => sum + (e.type === 'deposit' ? e.amount : -e.amount), 0); res.json({ balance, entries }); } catch (e) { next(e); } });
router.post('/', async (req, res, next) => {
  try { const { type, amount, date, note } = req.body; const value = Number(amount); if (!['deposit', 'withdrawal'].includes(type) || !Number.isFinite(value) || value <= 0) return res.status(400).json({ message: 'Choose a valid transaction type and positive amount.' }); const current = await WalletEntry.find({ userId: req.userId }); const balance = current.reduce((s, e) => s + (e.type === 'deposit' ? e.amount : -e.amount), 0); if (type === 'withdrawal' && value > balance) return res.status(400).json({ message: 'Withdrawal cannot be greater than your recorded savings.' }); const entry = await WalletEntry.create({ userId: req.userId, type, amount: value, date: date || new Date(), note }); res.status(201).json(entry); } catch (e) { next(e); }
});
module.exports = router;
