const mongoose = require('mongoose');
const schema = new mongoose.Schema({ userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true }, type: { type: String, enum: ['deposit', 'withdrawal'], required: true }, amount: { type: Number, required: true, min: 0.01 }, date: { type: Date, required: true, default: Date.now }, note: { type: String, trim: true, maxlength: 200, default: '' } }, { timestamps: true });
module.exports = mongoose.model('WalletEntry', schema);
