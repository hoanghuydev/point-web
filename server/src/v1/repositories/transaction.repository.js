import transaction from '../models/transaction';
import AbstractRepository from './abstract.repository';

class TransactionRepository extends AbstractRepository {
    constructor() {
        super(transaction);
    }

    async findAllWithReward(query = {}, options = {}) {
        const {
            page = 1,
            limit = 10,
            select = '-__v',
            sort = { _id: -1 },
        } = options;
        console.log(query);
        const totalItems = await this.model.countDocuments(query);
        const data = await this.model
            .find(query)
            .select(select)
            .populate('rewardId', 'name points _id type')
            .sort(sort)
            .skip((page - 1) * limit)
            .limit(limit);
        const updatedData = data.map((item) => {
            const obj = item.toObject();
            obj.reward = obj.rewardId;
            delete obj.rewardId;
            return obj;
        });
        return {
            data: updatedData,
            paging: {
                current_page: page,
                total_items: totalItems,
                total_pages: Math.ceil(totalItems / limit),
                items_per_page: limit,
            },
        };
    }
}

export default new TransactionRepository();
