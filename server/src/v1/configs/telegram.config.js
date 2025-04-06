import dotenv from 'dotenv';
import https from 'https';
dotenv.config();

const telegramConfig = {
    TELEGRAM_BOT_TOKEN: process.env.TELEGRAM_BOT_TOKEN,
    TELEGRAM_ADMIN_CHAT_IDS: process.env.TELEGRAM_ADMIN_CHAT_IDS
        ? process.env.TELEGRAM_ADMIN_CHAT_IDS.split(',')
        : [],
    POLLING_OPTIONS: {
        polling: {
            interval: 1000,
            autoStart: true,
            params: {
                timeout: 60, // Long polling timeout
            },
        },
    },
    REQUEST_OPTIONS: {
        agentOptions: {
            keepAlive: true,
            family: 4,
        },
    },
};

export default telegramConfig;
