import express from 'express';
import transactionController from '../controllers/transaction.controller';
import authMiddleware from '../middlewares/auth.middleware';
const transactionRouter = express.Router();

transactionRouter.post('/exchange/:id',  authMiddleware.optionalOrigin, transactionController.exchangeReward);
transactionRouter.get('/code/:id',  authMiddleware.optionalOrigin, transactionController.getRewardCode);
transactionRouter.get('/',  authMiddleware.optionalOrigin, transactionController.getTransactions);

export default transactionRouter;
    