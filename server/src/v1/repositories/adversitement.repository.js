import advertisement from '../models/advertisement';
import AbstractRepository from './abstract.repository';

class AdversitementRepository extends AbstractRepository {
    constructor() {
        super(advertisement);
    }
}

export default new AdversitementRepository();
