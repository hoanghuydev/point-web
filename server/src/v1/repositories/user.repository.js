import user from '../models/user';
import AbstractRepository from './abstract.repository';

class UserRepository extends AbstractRepository {
    constructor() {
        super(user);
    }
}

export default new UserRepository();
