import rewardRepository from '../repositories/reward.repository';
import createHttpError from 'http-errors';
import { REWARD_TYPE } from '../configs/constant/task.constant';
import { TRANSACTION_TYPE, TRANSACTION_STATUS } from '../configs/constant/transaction.constant';
import transactionRepository from '../repositories/transaction.repository';
import userRepository from '../repositories/user.repository';

class TransactionService {

    MUST_SPENDING = [REWARD_TYPE.PHYSICAL]

    async exchangeReward(rewardId, user){
        const reward = await rewardRepository.findById(rewardId);
        user = await userRepository.findById(user._id);
        console.log(reward.isActive);
        if (!reward) throw createHttpError.NotFound('Reward not found');
        if(!reward.isActive) throw createHttpError.BadRequest('Reward is not active');
        if(reward.stock <= 0) throw createHttpError.BadRequest('Reward is out of stock');
        if(reward.points > user.points) throw createHttpError.BadRequest('You do not have enough points');
        if(reward.code.length === 0) throw createHttpError.BadRequest('Reward is out of stock');

        console.log(user.points, reward.points);
        const session = await transactionRepository.startSession();
        session.startTransaction();
        try {
            let code = null;
            if(reward.type === REWARD_TYPE.VOUCHER){
                code = reward.code.shift();
                await rewardRepository.update(rewardId, {
                    code: reward.code,
                });
            }
            await userRepository.update(user._id, {
                $inc: {
                    points: -reward.points,
                },
            });
            await rewardRepository.update(rewardId, {
                $inc: {
                    stock: -1,
                },
            });

            const type = this.MUST_SPENDING.includes(reward.type) ? TRANSACTION_TYPE.REDEEM : TRANSACTION_TYPE.EARNED;
            const status = this.MUST_SPENDING.includes(reward.type) ? TRANSACTION_STATUS.PENDING : TRANSACTION_STATUS.SUCCESS;


            const transaction = await transactionRepository.create({
                userId: user._id,
                rewardId: rewardId,
                points: reward.points,
                type: type,
                status: status,
                code: code,
            });
            await session.commitTransaction();
            return transaction;
        } catch (error) {
            console.log(error);
            await session.abortTransaction();
            throw error;
        }
    }

    async getRewardCode(transactionId, user){
        const transaction = await transactionRepository.findById(transactionId);
        if(!transaction) throw createHttpError.NotFound('Transaction not found');
        if(transaction.userId.toString() !== user._id.toString()) throw createHttpError.Forbidden('You are not authorized to access this transaction');
        const reward = await rewardRepository.findById(transaction.rewardId);
        if(!reward) throw createHttpError.NotFound('Reward not found');
        if(transaction.status !== TRANSACTION_STATUS.SUCCESS) throw createHttpError.BadRequest('Transaction is not successful');
        if(reward.type === REWARD_TYPE.PHYSICAL) throw createHttpError.BadRequest('Reward is not has code');
        return reward.code;
    }

    async getAllTransaction(user, options, query){
        const transactions = await transactionRepository.findAllWithReward({userId: user._id, ...query}, options);
        return transactions;
    }
}

export default new TransactionService();
