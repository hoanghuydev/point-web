const mongoose = require('mongoose');
const { default: ROLES } = require('../configs/constant/role.constant');
const { USER_STATUS } = require('../configs/constant/user.constant');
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
        status: {
            type: String,
            enum: Object.values(USER_STATUS),
            required: true,
            default: USER_STATUS.ACTIVE,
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
        lastLogin: { type: Date, default: null },
    },
    { timestamps: true }
);
module.exports = mongoose.model('User', UserSchema);
