import user from '../models/user';
import AbstractRepository from './abstract.repository';

class UserRepository extends AbstractRepository {
    constructor() {
        super(user);
    }

    async findByEmail(username) {
        return await this.model.findOne({ username });
    }
}

export default new UserRepository();
