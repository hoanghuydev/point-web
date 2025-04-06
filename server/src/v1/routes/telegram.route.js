import express from 'express';
import telegramController from '../controllers/telegram.controller';
import authMiddleware from '../middlewares/auth.middleware';

const telegramRouter = express.Router();

telegramRouter.post(
    '/callback',
    authMiddleware.optionalOrigin,
    telegramController.callBack
);

// telegramRouter.post(
//     '/notification',
//     authMiddleware.optionalOrigin,
//     telegramController.sendNotification
// );

// telegramRouter.post(
//     '/admin-notification',
//     authMiddleware.optionalOrigin,
//     telegramController.sendAdminNotification
// );

// telegramRouter.post('/webhook', telegramController.handleWebhook);

export default telegramRouter;
