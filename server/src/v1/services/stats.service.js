import ROLES from '../configs/constant/role.constant';
import adversitementRepository from '../repositories/adversitement.repository';
import rewardRepository from '../repositories/reward.repository';
import taskRepository from '../repositories/task.repository';
import transactionRepository from '../repositories/transaction.repository';
import userRepository from '../repositories/user.repository';

class StatsService {
    async homePageStats(user) {
        if (user.role === ROLES.ADMIN) {
            const countUser = await userRepository.countDocuments();
            const countTask = await taskRepository.countDocuments();
            const countAdvertisement =
                await adversitementRepository.countDocuments();
            const countReward = await rewardRepository.countDocuments();
            return { countUser, countTask, countAdvertisement, countReward };
        }
        if (user.role === ROLES.SETTLEMENT_AGENT) {
            const countTask = await taskRepository.countDocuments({
                createdBy: user._id,
            });
            const countTaskPending = await taskRepository.countDocuments({
                createdBy: user._id,
                status: TASK_STATUS.PENDING,
            });
            const countTaskPendingReview = await taskRepository.countDocuments({
                createdBy: user._id,
                status: TASK_STATUS.PENDING_REVIEW,
            });
            const countTaskCompleted = await taskRepository.countDocuments({
                createdBy: user._id,
                status: TASK_STATUS.COMPLETED,
            });
            return {
                countTask,
                countTaskPending,
                countTaskPendingReview,
                countTaskCompleted,
            };
        }
        if (user.role === ROLES.POINT_AGENT) {
            const countReward = await rewardRepository.countDocuments({
                createdBy: user._id,
            });

            const redeemedStats = await transactionRepository.aggregate([
                {
                    $lookup: {
                        from: 'rewards',
                        localField: 'relatedReward',
                        foreignField: '_id',
                        as: 'rewardInfo',
                    },
                },
                {
                    $match: {
                        'rewardInfo.createdBy': user._id,
                        type: 'REDEEMED',
                    },
                },
                {
                    $count: 'redeemedCount',
                },
            ]);

            const countRewardRedeemed =
                redeemedStats.length > 0 ? redeemedStats[0].redeemedCount : 0;

            return { countReward, countRewardRedeemed };
        }
    }
}
export default new StatsService();
