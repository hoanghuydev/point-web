import { TELEGRAM_COMMANDS } from '../configs/constant/telegram.constant';
import handlers from './handlers';

/**
 * Đăng ký các commands cho bot
 * @param {object} bot - Đối tượng bot
 */
export default function registerCommands(bot) {
    // Command không cần đăng nhập
    bot.onText(/\/start/, (msg) => {
        handlers.handleStart(bot, msg);
    });

    bot.onText(/\/login\s+(.+)/, (msg, match) => {
        const args = match[1].split(' ');
        handlers.handleLogin(bot, msg, args);
    });

    bot.onText(/\/help/, (msg) => {
        handlers.handleHelp(bot, msg);
    });

    // Commands cần đăng nhập
    bot.onText(/\/logout/, (msg) => {
        handlers.handleLogout(bot, msg);
    });

    bot.onText(/\/status/, (msg) => {
        handlers.handleStatus(bot, msg);
    });

    // Xử lý các tin nhắn khác
    bot.on('message', (msg) => {
        const text = msg.text;

        // Bỏ qua nếu là command đã được xử lý
        if (
            text === TELEGRAM_COMMANDS.START ||
            text.startsWith(TELEGRAM_COMMANDS.LOGIN) ||
            text === TELEGRAM_COMMANDS.LOGOUT ||
            text === TELEGRAM_COMMANDS.HELP ||
            text === TELEGRAM_COMMANDS.STATUS
        ) {
            return;
        }

        // TODO: Xử lý các tin nhắn không phải command
    });
}
