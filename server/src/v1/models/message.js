const mongoose = require('mongoose');
//Message Schema
const MessageSchema = new mongoose.Schema(
    {
        chatRoom: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'ChatRoom',
            required: true,
        },
        sender: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        content: { type: String, required: true },
        attachments: [
            {
                type: { type: String, enum: ['IMAGE', 'FILE', 'LINK'] },
                url: { type: String },
                name: { type: String },
            },
        ],
        readBy: [
            {
                user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
                readAt: { type: Date, default: Date.now },
            },
        ],
    },
    { timestamps: true }
);
module.exports = mongoose.model('Message', MessageSchema);
