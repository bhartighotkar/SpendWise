const mongoose = require('mongoose');
const ExpenseSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  title: { type: String, required: true, trim: true, maxlength: 100 },
  amount: { type: Number, required: true, min: 0.01 },
  category: { type: String, required: true, trim: true },
  date: { type: Date, required: true },
  note: { type: String, trim: true, maxlength: 300, default: '' }
}, { timestamps: true });
ExpenseSchema.index({ userId: 1, date: -1 });
module.exports = mongoose.model('Expense', ExpenseSchema);
