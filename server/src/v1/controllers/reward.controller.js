import rewardService from '../services/reward.service';
import { validateSchema } from '../utils/validate.util';
import { createRewardSchema } from '../validators/reward.validate';

class RewardController {
    async createReward(req, res, next) {
        try {
            await validateSchema(createRewardSchema, req.body);
            const reward = await rewardService.createReward(
                req.body,
                req.user,
                req.file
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
}

export default new RewardController();
