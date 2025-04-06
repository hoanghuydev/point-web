import telegramConfig from '../configs/telegram.config';
import https from 'https';

const checkTelegramApiConnection = () => {
    const token = telegramConfig.TELEGRAM_BOT_TOKEN;

    if (!token) {
        console.error('TELEGRAM_BOT_TOKEN is not configured');
        return;
    }

    const apiUrl = `https://api.telegram.org/bot${token}/getMe`;

    console.log('Checking Telegram API connection...');

    https
        .get(apiUrl, (res) => {
            let data = '';

            res.on('data', (chunk) => {
                data += chunk;
            });

            res.on('end', () => {
                try {
                    const response = JSON.parse(data);
                    if (response.ok) {
                        console.log('✅ Telegram API connection successful!');
                        console.log('Bot info:', response.result);
                    } else {
                        console.error(
                            '❌ Telegram API response error:',
                            response
                        );
                    }
                } catch (error) {
                    console.error(
                        '❌ Failed to parse Telegram API response:',
                        error
                    );
                }
            });
        })
        .on('error', (error) => {
            console.error('❌ Telegram API connection error:', error);
        });
};

export default {
    execute: () => {
        checkTelegramApiConnection();
    },
};
