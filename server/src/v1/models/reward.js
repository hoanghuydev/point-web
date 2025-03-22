const mongoose = require('mongoose');
//Reward Schema
const RewardSchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        description: { type: String },
        pointsRequired: { type: Number, required: true },
        stock: { type: Number, required: true },
        imageUrl: { type: String },
        isActive: { type: Boolean, default: true },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
    },
    { timestamps: true }
);
module.exports = mongoose.model('Reward', RewardSchema);
