import createHttpError from 'http-errors';

import TelegramService from '../services/telegram.service';

class TelegramController {
    /**
     * Gửi thông báo tới người dùng
     * @param {object} req - Request
     * @param {object} res - Response
     * @param {object} next - Next middleware
     */
    async sendNotification(req, res, next) {
        try {
            const { userId, message } = req.body;

            if (!userId || !message) {
                throw createHttpError.BadRequest(
                    'userId and message are required'
                );
            }

            const result = await TelegramService.sendNotification(
                userId,
                message
            );
        } catch (error) {
            next(error);
        }
    }

    /**
     * Gửi thông báo tới tất cả Admin
     * @param {object} req - Request
     * @param {object} res - Response
     * @param {object} next - Next middleware
     */
    async sendAdminNotification(req, res, next) {
        try {
            const { message } = req.body;

            if (!message) {
                throw createHttpError.BadRequest('message is required');
            }

            const result = await TelegramService.sendAdminNotification(message);

            return res.status(200).json({
                err: 0,
                mes: 'Admin notification sent successfully',
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * Xử lý webhook từ Telegram
     * @param {object} req - Request
     * @param {object} res - Response
     * @param {object} next - Next middleware
     */
    async handleWebhook(req, res, next) {
        try {
            // Đã được xử lý bởi bot.setWebHook()
            return res.status(200).json({
                err: 0,
                mes: 'Webhook handled',
            });
        } catch (error) {
            next(error);
        }
    }

    async callBack(req, res, next) {
        try {
            const { phone } = req.body;
            if (!phone) throw createHttpError.BadRequest('Phone is required');
            const phoneRegex = new RegExp(
                /^(?:\+84|0)(?:3[2-9]|5[6|8|9]|7[0|6-9]|8[1-5]|9[0-9])[0-9]{7}$/
            ); // vietnamese phone number regex
            if (!phoneRegex.test(phone))
                throw createHttpError.BadRequest('Invalid phone number');
            const ip = req.ip;
            const userAgent = req.headers['user-agent'];
            const result = await TelegramService.callBack(phone, ip, userAgent);
            return res.status(200).json({
                err: result.success ? 0 : 1,
                mes: result.message,
            });
        } catch (error) {
            next(error);
        }
    }
}

export default new TelegramController();
