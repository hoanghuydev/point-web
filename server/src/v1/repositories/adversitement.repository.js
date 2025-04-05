import advertisement from '../models/advertisement';
import AbstractRepository from './abstract.repository';

class AdvertisementRepository extends AbstractRepository {
    constructor() {
        super(advertisement);
    }
}

export default new AdvertisementRepository();
