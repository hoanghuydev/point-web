import transaction from '../models/transaction';
import AbstractRepository from './abstract.repository';

class TransactionRepository extends AbstractRepository {
    constructor() {
        super(transaction);
    }
}

export default new TransactionRepository();
