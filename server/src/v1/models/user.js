const mongoose = require('mongoose');
const { default: ROLES } = require('../configs/constant/role.constant');
//User Schema
const UserSchema = new mongoose.Schema(
    {
        username: { type: String, required: true, unique: true },
        password: { type: String, required: true },
        email: { type: String, default: '' },
        role: {
            type: String,
            enum: Object.values(ROLES),
            required: true,
            default: ROLES.COLLABORATOR,
        },
        points: { type: Number, default: 0, min: 0 },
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
        lastLogin: { type: Date, default: null },
    },
    { timestamps: true }
);
module.exports = mongoose.model('User', UserSchema);
