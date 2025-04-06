import TelegramService from '../../services/telegram.service';
import { TELEGRAM_MESSAGES } from '../../configs/constant/telegram.constant';

/**
 * Middleware xác thực người dùng cho bot Telegram
 * @param {object} bot - Đối tượng bot
 * @param {object} msg - Thông tin tin nhắn
 * @param {function} next - Callback tiếp theo
 */
export default async (bot, msg, next) => {
    const chatId = msg.chat.id;
    const loginStatus = await TelegramService.checkLoggedIn(chatId);

    if (!loginStatus.loggedIn) {
        bot.sendMessage(chatId, TELEGRAM_MESSAGES.NOT_LOGGED_IN);
        return;
    }

    next();
};
