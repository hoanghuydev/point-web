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
        if (telegramConfig.TELEGRAM_WEBHOOK_URL) {
            bot = new TelegramBot(telegramConfig.TELEGRAM_BOT_TOKEN, {
                webHook: {
                    port: process.env.PORT || 9000,
                },
            });

            bot.setWebHook(telegramConfig.TELEGRAM_WEBHOOK_URL);
            console.log(
                `Telegram bot webhook set to ${telegramConfig.TELEGRAM_WEBHOOK_URL}`
            );
        } else {
            bot = new TelegramBot(
                telegramConfig.TELEGRAM_BOT_TOKEN,
                telegramConfig.POLLING_OPTIONS
            );
            console.log('Telegram bot started with long polling');
        }

        registerCommands(bot);

        bot.on('error', (error) => {
            console.error('Telegram bot error:', error);
        });

        bot.on('polling_error', (error) => {
            console.error('Telegram polling error:', error);

            if (error.code) {
                console.error('Error code:', error.code);
            }

            if (error.response) {
                console.error('Response status:', error.response.statusCode);
                console.error('Response body:', error.response.body);
            }

            if (error.cause) {
                console.error('Error cause:', error.cause);
            }

            if (
                error.code === 'ETIMEDOUT' ||
                error.code === 'ECONNRESET' ||
                error.code === 'ENOTFOUND'
            ) {
                console.log(
                    'Network connection issues detected, will retry automatically...'
                );
            }

            pollingErrorCount++;

            if (pollingErrorCount >= MAX_POLLING_ERRORS) {
                console.log('Too many polling errors, restarting polling...');
                restartPolling();
            }
        });

        bot.on('webhook_error', (error) => {
            console.error('Telegram webhook error:', error);
        });

        return bot;
    } catch (error) {
        console.error('Failed to initialize Telegram bot:', error);
        return null;
    }
}

/**
 * Khởi động lại chế độ polling khi gặp nhiều lỗi
 */
function restartPolling() {
    try {
        if (bot) {
            bot.stopPolling();

            setTimeout(() => {
                console.log('Restarting Telegram bot polling...');

                bot.startPolling({
                    restart: true,
                    ...telegramConfig.POLLING_OPTIONS.polling,
                });

                pollingErrorCount = 0;
            }, POLLING_RESTART_TIMEOUT);
        }
    } catch (error) {
        console.error('Error restarting polling:', error);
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
