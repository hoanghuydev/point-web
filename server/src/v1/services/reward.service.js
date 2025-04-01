import rewardRepository from '../repositories/reward.repository';
import googleDriveStorage from '../storages/googleDrive.storage';

class RewardService {
    async createReward(data, user, file) {
        data.createdBy = user._id;
        if (file) {
            const fileName = `${Date.now()}-${file.originalname}`;
            const imageUrl = await googleDriveStorage.upload(
                file,
                fileName,
                'rewards'
            );
            data.imageUrl = imageUrl.url;
        }
        const reward = await rewardRepository.createReward(data);
        return reward;
    }
}
export default new RewardService();
