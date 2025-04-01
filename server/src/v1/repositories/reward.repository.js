import AbstractRepository from './abstract.repository';
import reward from '../models/reward';

class RewardRepository extends AbstractRepository {
    constructor() {
        super(reward);
    }
}
export default new RewardRepository();
