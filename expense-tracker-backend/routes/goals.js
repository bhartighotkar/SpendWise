const router = require('express').Router();
const mongoose = require('mongoose');
const Goal = require('../models/Goal');
const auth = require('../middleware/auth');

router.use(auth);

router.get('/', async (req, res, next) => {
  try {
    res.json(await Goal.find({ userId: req.userId }).sort({ createdAt: -1 }));
  } catch (error) { next(error); }
});

router.post('/', async (req, res, next) => {
  try {
    const { title, target, targetDate } = req.body;
    const amount = Number(target);
    if (!title?.trim() || !Number.isFinite(amount) || amount <= 0) {
      return res.status(400).json({ message: 'Enter a goal name and a positive target.' });
    }
    const goal = await Goal.create({
      userId: req.userId,
      title: title.trim(),
      target: amount,
      targetDate
    });
    res.status(201).json(goal);
  } catch (error) { next(error); }
});

// Add a dated contribution to one specific goal. The wallet balance is not changed;
// goal contributions are tracked separately as progress towards that goal.
router.post('/:id/contributions', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid goal ID.' });
    }
    const amount = Number(req.body.amount);
    if (!Number.isFinite(amount) || amount <= 0) {
      return res.status(400).json({ message: 'Enter a contribution amount greater than zero.' });
    }
    const goal = await Goal.findOne({ _id: req.params.id, userId: req.userId });
    if (!goal) return res.status(404).json({ message: 'Goal not found.' });

    const remaining = Math.max(0, Number(goal.target) - Number(goal.saved || 0));
    if (amount > remaining) {
      return res.status(400).json({ message: `This goal has only ${remaining} remaining.` });
    }

    goal.contributions.push({
      amount,
      date: req.body.date ? new Date(req.body.date) : new Date(),
      note: String(req.body.note || '').trim()
    });
    goal.saved = Number(goal.saved || 0) + amount;
    await goal.save();
    res.status(201).json(goal);
  } catch (error) { next(error); }
});

router.patch('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid goal ID.' });
    }
    const goal = await Goal.findOne({ _id: req.params.id, userId: req.userId });
    if (!goal) return res.status(404).json({ message: 'Goal not found.' });

    if (req.body.title !== undefined) {
      const title = String(req.body.title).trim();
      if (!title) return res.status(400).json({ message: 'Goal name cannot be empty.' });
      goal.title = title;
    }
    if (req.body.target !== undefined) {
      const target = Number(req.body.target);
      if (!Number.isFinite(target) || target <= 0 || target < Number(goal.saved || 0)) {
        return res.status(400).json({ message: 'Target must be positive and cannot be less than the amount already saved.' });
      }
      goal.target = target;
    }
    // Keep support for older clients that used to set a saved total directly.
    if (req.body.saved !== undefined) {
      const saved = Number(req.body.saved);
      if (!Number.isFinite(saved) || saved < 0) {
        return res.status(400).json({ message: 'Saved amount must be zero or more.' });
      }
      goal.saved = saved;
    }
    await goal.save();
    res.json(goal);
  } catch (error) { next(error); }
});

router.delete('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid goal ID.' });
    }
    const goal = await Goal.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    if (!goal) return res.status(404).json({ message: 'Goal not found.' });
    res.json({ message: 'Goal and its contribution history deleted.' });
  } catch (error) { next(error); }
});

module.exports = router;
