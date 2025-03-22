const mongoose = require('mongoose');
//Transaction Schema
const TransactionSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        type: { type: String, enum: ['EARNED', 'REDEEMED'], required: true },
        points: { type: Number, required: true },
        details: { type: String },
        relatedTask: { type: mongoose.Schema.Types.ObjectId, ref: 'Task' },
        relatedReward: { type: mongoose.Schema.Types.ObjectId, ref: 'Reward' },
    },
    { timestamps: true }
);
module.exports = mongoose.model('Transaction', TransactionSchema);
