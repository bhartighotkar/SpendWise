const router = require('express').Router();
const mongoose = require('mongoose');
const Expense = require('../models/Expense');
const auth = require('../middleware/auth');
router.use(auth);
router.get('/', async (req, res, next) => {
  try {
    const { month, year, category, search } = req.query;
    const filter = { userId: req.userId };
    if (category) filter.category = category;
    if (search) filter.title = { $regex: String(search).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };
    if (month || year) {
      const y = Number(year || new Date().getFullYear()); const m = month ? Number(month) - 1 : 0;
      const start = month ? new Date(y, m, 1) : new Date(y, 0, 1);
      const end = month ? new Date(y, m + 1, 1) : new Date(y + 1, 0, 1);
      filter.date = { $gte: start, $lt: end };
    }
    res.json(await Expense.find(filter).sort({ date: -1, createdAt: -1 }));
  } catch (error) { next(error); }
});
router.post('/', async (req, res, next) => {
  try {
    const { title, amount, category, date, note } = req.body;
    if (!title?.trim() || !category?.trim() || !Number.isFinite(Number(amount)) || Number(amount) <= 0 || !date) return res.status(400).json({ message: 'Please provide a title, positive amount, category and date.' });
    res.status(201).json(await Expense.create({ userId: req.userId, title: title.trim(), amount: Number(amount), category, date, note }));
  } catch (error) { next(error); }
});
router.put('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid expense ID.' });
    const { title, amount, category, date, note } = req.body;
    const updated = await Expense.findOneAndUpdate({ _id: req.params.id, userId: req.userId }, { title, amount: Number(amount), category, date, note }, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ message: 'Expense not found.' });
    res.json(updated);
  } catch (error) { next(error); }
});
router.delete('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid expense ID.' });
    const deleted = await Expense.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    if (!deleted) return res.status(404).json({ message: 'Expense not found.' });
    res.json({ message: 'Expense deleted.' });
  } catch (error) { next(error); }
});
module.exports = router;
