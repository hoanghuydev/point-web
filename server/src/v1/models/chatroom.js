const mongoose = require('mongoose');
//Chat Room Schema
const ChatRoomSchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        type: {
            type: String,
            enum: ['GENERAL', 'GROUP', 'SUPPORT'],
            default: 'GROUP',
        },
        description: { type: String },
        isActive: { type: Boolean, default: true },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        members: [
            {
                user: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: 'User',
                    required: true,
                },
                role: {
                    type: String,
                    enum: ['ADMIN', 'MEMBER'],
                    default: 'MEMBER',
                },
                joinedAt: { type: Date, default: Date.now },
            },
        ],
    },
    { timestamps: true }
);
module.exports = mongoose.model('ChatRoom', ChatRoomSchema);
