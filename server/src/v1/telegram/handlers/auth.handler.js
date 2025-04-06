import TelegramService from '../../services/telegram.service';
import { TELEGRAM_MESSAGES } from '../../configs/constant/telegram.constant';

export default {
    /**
     * Xử lý lệnh /start
     * @param {object} bot - Đối tượng bot
     * @param {object} msg - Thông tin tin nhắn
     */
    handleStart: async (bot, msg) => {
        const chatId = msg.chat.id;
        bot.sendMessage(chatId, TELEGRAM_MESSAGES.WELCOME);
    },

    /**
     * Xử lý lệnh /login
     * @param {object} bot - Đối tượng bot
     * @param {object} msg - Thông tin tin nhắn
     * @param {Array} args - Các tham số của lệnh
     */
    handleLogin: async (bot, msg, args) => {
        const chatId = msg.chat.id;

        // Kiểm tra số lượng tham số
        if (args.length < 2) {
            bot.sendMessage(chatId, TELEGRAM_MESSAGES.LOGIN_SYNTAX);
            return;
        }

        // Kiểm tra xem đã đăng nhập chưa
        const loginStatus = await TelegramService.checkLoggedIn(chatId);
        if (loginStatus.loggedIn) {
            bot.sendMessage(
                chatId,
                `${TELEGRAM_MESSAGES.ALREADY_LOGGED_IN} (${loginStatus.user.username})`
            );
            return;
        }

        const username = args[0];
        const password = args[1];

        // Thông tin từ Telegram
        const telegramInfo = {
            chatId: chatId.toString(),
            firstName: msg.from.first_name || '',
            lastName: msg.from.last_name || '',
            telegramUsername: msg.from.username || '',
        };

        // Xác thực người dùng
        const result = await TelegramService.authenticateUser(
            username,
            password,
            telegramInfo
        );

        bot.sendMessage(chatId, result.message);
    },

    /**
     * Xử lý lệnh /logout
     * @param {object} bot - Đối tượng bot
     * @param {object} msg - Thông tin tin nhắn
     */
    handleLogout: async (bot, msg) => {
        const chatId = msg.chat.id;

        // Kiểm tra xem đã đăng nhập chưa
        const loginStatus = await TelegramService.checkLoggedIn(chatId);
        if (!loginStatus.loggedIn) {
            bot.sendMessage(chatId, TELEGRAM_MESSAGES.NOT_LOGGED_IN);
            return;
        }

        // Thực hiện đăng xuất
        const result = await TelegramService.logoutUser(chatId.toString());
        bot.sendMessage(chatId, result.message);
    },

    /**
     * Xử lý lệnh /status
     * @param {object} bot - Đối tượng bot
     * @param {object} msg - Thông tin tin nhắn
     */
    handleStatus: async (bot, msg) => {
        const chatId = msg.chat.id;

        // Kiểm tra trạng thái đăng nhập
        const loginStatus = await TelegramService.checkLoggedIn(chatId);

        if (loginStatus.loggedIn) {
            const user = loginStatus.user;
            const statusMessage = `${TELEGRAM_MESSAGES.STATUS_LOGGED_IN}${user.fullName} (${user.username})`;
            bot.sendMessage(chatId, statusMessage);
        } else {
            bot.sendMessage(chatId, TELEGRAM_MESSAGES.STATUS_NOT_LOGGED_IN);
        }
    },

    /**
     * Xử lý lệnh /help
     * @param {object} bot - Đối tượng bot
     * @param {object} msg - Thông tin tin nhắn
     */
    handleHelp: (bot, msg) => {
        const chatId = msg.chat.id;
        bot.sendMessage(chatId, TELEGRAM_MESSAGES.HELP);
    },

    handleInvalidCommand: (bot, msg) => {
        const chatId = msg.chat.id;
        bot.sendMessage(chatId, TELEGRAM_MESSAGES.INVALID_COMMAND);
    },
};
