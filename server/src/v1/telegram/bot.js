import TelegramBot from 'node-telegram-bot-api';
import telegramConfig from '../configs/telegram.config';
import registerCommands from './commands';

let bot = null;
let pollingErrorCount = 0;
const MAX_POLLING_ERRORS = 5;
const POLLING_RESTART_TIMEOUT = 10000; // 10 seconds

/**
 * Khởi tạo bot Telegram
 */
export function initializeTelegramBot() {
    if (bot) return bot;

    if (!telegramConfig.TELEGRAM_BOT_TOKEN) {
        console.error('Telegram bot token is not configured');
        return null;
    }

    try {
        const options = {
            ...telegramConfig.POLLING_OPTIONS,
            request: telegramConfig.REQUEST_OPTIONS,
        };
        bot = new TelegramBot(telegramConfig.TELEGRAM_BOT_TOKEN, options);

        registerCommands(bot);

        bot.on('error', (error) => {
            console.error('Telegram bot error:', error);
        });

        return bot;
    } catch (error) {
        console.error('Failed to initialize Telegram bot:', error);
        return null;
    }
}

/**
 * Gửi tin nhắn qua Telegram
 * @param {string} chatId - Chat ID của người nhận
 * @param {string} message - Nội dung tin nhắn
 * @param {object} options - Tùy chọn gửi tin nhắn
 */
export async function sendMessage(chatId, message, options = {}) {
    if (!bot) {
        console.error('Telegram bot is not initialized');
        return;
    }

    try {
        return await bot.sendMessage(chatId, message, options);
    } catch (error) {
        console.error('Failed to send Telegram message:', error);

        if (error.code === 'ETELEGRAM') {
            console.log('Retrying to send message after 2 seconds...');
            return new Promise((resolve) => {
                setTimeout(async () => {
                    try {
                        const result = await bot.sendMessage(
                            chatId,
                            message,
                            options
                        );
                        resolve(result);
                    } catch (retryError) {
                        console.error('Retry failed:', retryError);
                        resolve(null);
                    }
                }, 2000);
            });
        }
    }
}

/**
 * Lấy đối tượng bot
 * @returns {object} - Đối tượng bot
 */
export function getBot() {
    return bot;
}

export default { initializeTelegramBot, sendMessage, getBot };
