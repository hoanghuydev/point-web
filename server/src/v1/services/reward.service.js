import rewardRepository from '../repositories/reward.repository';
import googleDriveStorage from '../storages/googleDrive.storage';

class RewardService {
    async createReward(data, user, file) {
        data.createdBy = user._id;
        if (file) {
            const fileName = `${Date.now()}-${file.originalname}`;
            // const res = await googleDriveStorage.upload(
            //     file,
            //     fileName,
            //     'rewards'
            // );
            data.imageUrl = `${process.env.MEDIA_HOST}/media/${file.filename}`;
            data.imageId = file.filename
        }
        return await rewardRepository.create(data);
    }

    async getAvailableRewards(options = {}) {
        const query = { isActive: true};
        if (options.keyword)
            query.$text = {$search: options.keyword}
        return await rewardRepository.findPage( query, options);
    }

    async getRewardById(id) {
        return await rewardRepository.findById(id);
    }

    async delete(id) {
        return await rewardRepository.update(id, {deletedAt: new Date()})
    }

    async updateReward(rewardId, data, user, file) {
        data.updatedBy = user._id; // Track updater

        const reward = await rewardRepository.findById(rewardId);
        if (!reward) {
            throw new Error('Reward not found');
        }

        // Handle file update
        if (file) {
            const fileName = `${Date.now()}-${file.originalname}`;
            const res = await googleDriveStorage.upload(file, fileName, 'rewards');

            // Remove old file
            if (reward.imageId) {
                await googleDriveStorage.remove(reward.imageId);
            }

            data.imageUrl = res.url;
            data.imageId = res.id;
        }

        return await rewardRepository.update(rewardId, data);
    }
}
export default new RewardService();
