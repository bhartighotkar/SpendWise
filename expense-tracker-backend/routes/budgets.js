const router = require('express').Router();
const Budget = require('../models/Budget');
const auth = require('../middleware/auth');
router.use(auth);
router.get('/', async (req, res, next) => { try { res.json(await Budget.find({ userId: req.userId }).sort({ month: -1 })); } catch (e) { next(e); } });
router.put('/:month', async (req, res, next) => {
  try {
    const { month } = req.params; const amount = Number(req.body.amount);
    if (!/^\d{4}-\d{2}$/.test(month) || !Number.isFinite(amount) || amount < 0) return res.status(400).json({ message: 'Provide a valid month (YYYY-MM) and budget amount.' });
    const budget = await Budget.findOneAndUpdate({ userId: req.userId, month }, { amount }, { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true });
    res.json(budget);
  } catch (e) { next(e); }
});
module.exports = router;
