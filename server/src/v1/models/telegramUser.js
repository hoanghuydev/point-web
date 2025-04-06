const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const telegramUserSchema = new Schema(
    {
        userId: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        chatId: {
            type: String,
            required: true,
            unique: true,
        },
        telegramUsername: {
            type: String,
        },
        lastInteraction: {
            type: Date,
            default: Date.now,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model('TelegramUser', telegramUserSchema);
