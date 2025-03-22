const mongoose = require('mongoose');
//User Schema
const UserSchema = new mongoose.Schema(
    {
        username: { type: String, required: true, unique: true },
        password: { type: String, required: true },
        email: { type: String, default: '' },
        role: {
            type: String,
            enum: [
                'COLLABORATOR',
                'SETTLEMENT_COLLABORATOR',
                'SETTLEMENT_AGENT',
                'POINT_AGENT',
                'ADMIN',
            ],
            required: true,
            default: 'COLLABORATOR',
        },
        points: { type: Number, default: 0 },
        verified: { type: Boolean, default: false },
        fullName: { type: String },
        address: { type: String },
        zalo: { type: String },
        facebook: { type: String },
        tiktok: { type: String },
        shopee: { type: String },
        telegram: { type: String },
        viber: { type: String },
        phone: { type: String },
    },
    { timestamps: true }
);
module.exports = mongoose.model('User', UserSchema);
