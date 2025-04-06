import dotenv from 'dotenv';
dotenv.config();

const telegramConfig = {
    TELEGRAM_BOT_TOKEN: process.env.TELEGRAM_BOT_TOKEN,
    TELEGRAM_WEBHOOK_URL: process.env.TELEGRAM_WEBHOOK_URL,
    TELEGRAM_ADMIN_CHAT_IDS: process.env.TELEGRAM_ADMIN_CHAT_IDS
        ? process.env.TELEGRAM_ADMIN_CHAT_IDS.split(',')
        : [],
    POLLING_OPTIONS: {
        polling: {
            interval: 2000,
            timeout: 10,
            limit: 100,
            retryTimeout: 5000,
            autoStart: true,
        },
    },
};

export default telegramConfig;
