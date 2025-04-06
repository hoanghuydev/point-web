const mongoose = require('mongoose');
const { TRANSACTION_TYPE, TRANSACTION_STATUS } = require('../configs/constant/transaction.constant');
//Transaction Schema
const TransactionSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        code: { type: String},
        type: { type: String, enum: Object.values(TRANSACTION_TYPE), required: true },
        points: { type: Number, required: true },
        details: { type: String },
        rewardId: { type: mongoose.Schema.Types.ObjectId, ref: 'Reward' },
        status: { type: String, enum: Object.values(TRANSACTION_STATUS), default: TRANSACTION_STATUS.PENDING },
    },
    { timestamps: true }
);
module.exports = mongoose.model('Transaction', TransactionSchema);
