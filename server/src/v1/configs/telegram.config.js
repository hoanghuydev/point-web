import dotenv from 'dotenv';
dotenv.config();

const telegramConfig = {
    TELEGRAM_BOT_TOKEN: process.env.TELEGRAM_BOT_TOKEN,
    TELEGRAM_ADMIN_CHAT_IDS: process.env.TELEGRAM_ADMIN_CHAT_IDS
        ? process.env.TELEGRAM_ADMIN_CHAT_IDS.split(',')
        : [],
    OPTIONS: {
        polling: true,
        request: {
            agentOptions: {
                keepAlive: true,
                family: 4,
            },
        },
    },
};

export default telegramConfig;
