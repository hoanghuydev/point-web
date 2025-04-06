import rewardRepository from '../repositories/reward.repository';
import googleDriveStorage from '../storages/googleDrive.storage';
import localServerStorage from '../storages/localServer.storage';
import { REWARD_TYPE } from '../configs/constant/task.constant';
import createHttpError from 'http-errors';
class RewardService {
    async createReward(data, user, file) {
        if (data.type === REWARD_TYPE.VOUCHER) {
            if (data.code.length != data.stock)
                throw createHttpError.BadRequest(
                    'Code length must equal stock when type is Voucher.'
                );
        }

        data.createdBy = user._id;
        if (file) {
            if (process.env.STORAGE_PROVIDER === 'google-drive') {
                const fileName = `${Date.now()}-${file.originalname}`;
                const res = await googleDriveStorage.upload(
                    file,
                    fileName,
                    'rewards'
                );
                data.imageId = res.id;
                data.imageUrl = res.url;
            } else if (process.env.STORAGE_PROVIDER === 'local') {
                data.imageUrl = `${process.env.MEDIA_HOST}/media/${file.filename}`;
                data.imageId = file.filename;
            }
        }
        let rs = await rewardRepository.create({
            name: data.name,
            description: data.description,
            points: data.points,
            stock: data.stock,
            imageUrl: data.imageUrl,
            imageId: data.imageId,
            isActive: data.isActive,
            code: data.code,
            type: data.type,
            createdBy: data.createdBy,
        });
        console.log(rs);
        return rs;
    }

    async getAvailableRewards(options = {}) {
        const query = { isActive: true };
        if (options.keyword) query.$text = { $search: options.keyword };
        return await rewardRepository.findPage(query, options);
    }

    async getRewardById(id) {
        return await rewardRepository.findById(id);
    }

    async delete(id) {
        return await rewardRepository.update(id, { deletedAt: new Date() });
    }

    async updateReward(rewardId, data, user, file) {
        data.updatedBy = user._id; // Track updater

        const reward = await rewardRepository.findById(rewardId);
        if (data.stock && data.code && data.stock != data.code.length) {
            throw createHttpError.BadRequest(
                'Stock must equal code length when type is Voucher.'
            );
        }

        if (data.stock && !data.code && data.stock != reward.stock) {
            throw createHttpError.BadRequest(
                'Stock must equal code length when type is Voucher.'
            );
        }

        if (!data.stock && data.code && data.code.length != reward.stock) {
            throw createHttpError.BadRequest(
                'Stock must equal code length when type is Voucher.'
            );
        }

        if (!reward) {
            throw createHttpError.NotFound('Reward not found');
        }

        // Handle file update
        if (file) {
            if (process.env.STORAGE_PROVIDER === 'google-drive') {
                const fileName = `${Date.now()}-${file.originalname}`;
                const res = await googleDriveStorage.upload(
                    file,
                    fileName,
                    'rewards'
                );
                data.imageId = res.id;
                data.imageUrl = res.url;
                // Remove old file
                if (reward.imageId) {
                    await googleDriveStorage.remove(reward.imageId);
                }
            } else if (process.env.STORAGE_PROVIDER === 'local') {
                localServerStorage.deleteFile(reward.imageId);
                data.imageUrl = `${process.env.MEDIA_HOST}/media/${file.filename}`;
                data.imageId = file.filename;
            }
        }

        return await rewardRepository.update(rewardId, data);
    }
}

export default new RewardService();
