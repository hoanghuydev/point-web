const mongoose = require('mongoose');
const { REWARD_TYPE } = require('../configs/constant/task.constant');
//Reward Schema
const RewardSchema = new mongoose.Schema(
    {
        name: { type: String},
        description: { type: String },
        points: { type: Number, min: 0},
        stock: { type: Number, min: 0, default: 0 }, // Ensure stock is never negative
        imageUrl: { type: String },
        imageId: { type: String },
        isActive: { type: Boolean, default: true },
        code: [{ type: String }], // Mảng chuỗi        
        deletedAt: { type: Date, default: null },
        type: { type: String, enum: Object.values(REWARD_TYPE)},
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        }
    },
    { timestamps: true }
);
RewardSchema.index({ name: "text", description: "text" });
module.exports = mongoose.model('Reward', RewardSchema);
