import googleDriveStorage from '../storages/googleDrive.storage';
import rewardRepository from '../repositories/reward.repository';
import adversitementRepository from '../repositories/adversitement.repository';
import createHttpError from 'http-errors';
import localServerStorage from '../storages/localServer.storage';

class AdvertisementService {
    async create(data, user, file){
        if (file) {
            if (process.env.STORAGE_PROVIDER === 'google-drive') {
                const fileName = `${Date.now()}-${file.originalname}`;
                const res = await googleDriveStorage.upload(file, fileName, 'rewards');
                data.imageId = res.id
                data.imageUrl = res.url;
            } else if (process.env.STORAGE_PROVIDER === 'local') {
                data.imageUrl = `${process.env.MEDIA_HOST}/media/${file.filename}`;
                data.imageId = file.filename;
            }
        }
        data.createdBy = user._id
        return await adversitementRepository.create(data);
    }

    async findAll(options){
        const query = { deletedAt: null };
        const sort = {priority: -1}
        return await adversitementRepository.findAll(query, {sort, ...options});
    }

    async findOne(id){
        const adv = adversitementRepository.findById(id);
        if (!adv)
            throw createHttpError.NotFound("Not found Advertisement with id " + id)
    }

    async update(id, data, file){
        const adv = await adversitementRepository.findById(id);

        if (!adv) {
            throw createHttpError.NotFound('Advertisement not found');
        }
        if (file) {
            if (process.env.STORAGE_PROVIDER === 'google-drive') {
                const fileName = `${Date.now()}-${file.originalname}`;
                const res = await googleDriveStorage.upload(file, fileName, 'rewards');
                data.imageId = res.id
                data.imageUrl = res.url;
                googleDriveStorage.deleteFile(adv.imageId);
            } else if (process.env.STORAGE_PROVIDER === 'local') {
                console.log(file);
                try{
                    localServerStorage.deleteFile(adv.imageId);
                }catch(err){
                    console.log(err);
                }
                data.imageUrl = `${process.env.MEDIA_HOST}/media/${file.filename}`;
                data.imageId = file.filename;
            }
        }
        return await adversitementRepository.update(id, data);
    }

    async delete(id){
        const adv = await adversitementRepository.findById(id);

        if (!adv) {
            throw createHttpError.NotFound('Advertisement not found');
        }

        return await adversitementRepository.update(id, {deletedAt: new Date()});
    }


}

export default new AdvertisementService();