import transactionService from '../services/transaction.service';
import { validateSchema } from '../utils/validate.util';
import { pageSchema } from '../validators/page.validate';

class TransactionController {
    async exchangeReward(req, res, next) {
        try {
            const transaction = await transactionService.exchangeReward(
                req.params.id,
                req.user
            );
            return res.status(200).json({
                err: 0,
                mes: 'Reward exchanged successfully',
                data: transaction,
            });
        } catch (error) {
            next(error);
        }
    }

    async getRewardCode(req, res, next) {
        try {
            const rewardCode = await transactionService.getRewardCode(
                req.params.id,
                req.user
            );
            return res.status(200).json({
                err: 0,
                mes: 'Reward code retrieved successfully',
                data: rewardCode,
            });
        } catch (error) {
            next(error);
        }
    }

    async getTransactions(req, res, next) {
        await validateSchema(pageSchema, req.body);
        try {
            const { user } = req;
            const { page, limit, type, status } = req.query;
            let query = {};
            if (type) query.type = type;
            if (status) query.status = status;
            const transactions = await transactionService.getAllTransaction(
                user,
                { page, limit },
                query
            );
            return res.status(200).json({
                err: 0,
                mes: 'Transactions retrieved successfully',
                data: transactions,
            });
        } catch (error) {
            next(error);
        }
    }
}

export default new TransactionController();
