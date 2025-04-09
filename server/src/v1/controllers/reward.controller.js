import rewardService from '../services/reward.service';
import { validateAndCastSchema, validateSchema } from '../utils/validate.util';
import { createRewardSchema, updateRewardSchema } from '../validators/reward.validate';
import { pageSchema } from '../validators/page.validate';

class RewardController {
    async createReward(req, res, next) {
        try {
            const body = await validateAndCastSchema(createRewardSchema, req.body);            
            const reward = await rewardService.createReward(
                body,
                req.user,
                req.file,
            );
            return res.status(201).json({
                err: 0,
                mes: 'Reward created successfully',
                data: reward,
            });
        } catch (error) {
            next(error);
        }
    }

    async getAvailableRewards(req, res, next) {
        try {
            await validateSchema(pageSchema, req.body);
            const rewards = await rewardService.getAvailableRewards(req.query, req.user);
            return res.status(200).json({
                err: 0,
                mes: 'Rewards fetched successfully',
                data: rewards,
            });
        } catch (error) {
            next(error);
        }
    }

    async getRewardById(req, res, next) {
        try {
            const reward = await rewardService.getRewardById(req.params.id, req.user);
            if (!reward) {
                return res.status(404).json({
                    err: 1,
                    mes: 'Reward not found',
                });
            }
            return res.status(200).json({
                err: 0,
                mes: 'Reward fetched successfully',
                data: reward,
            });
        } catch (error) {
            next(error);
        }
    }

    async updateReward(req, res, next) {
        try {
           const body = await validateAndCastSchema(updateRewardSchema, req.body);

            const updatedReward = await rewardService.updateReward(
                req.params.id,
                body,
                req.user,
                req.file,
            );
            return res.status(200).json({
                err: 0,
                mes: 'Reward updated successfully',
                data: updatedReward,
            });
        } catch (error) {
            next(error);
        }
    }

    async deleteReward(req, res, next) {
        try {
            await rewardService.delete(req.params.id);
            return res.status(200).json({
                err: 0,
                mes: 'Reward deleted successfully',
            });
        } catch (error) {
            next(error);
        }
    }
}

export default new RewardController();
