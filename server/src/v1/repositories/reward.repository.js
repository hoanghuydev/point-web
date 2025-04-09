import AbstractRepository from './abstract.repository';
import reward from '../models/reward';

class RewardRepository extends AbstractRepository {
    constructor() {
        super(reward);
    }

    async findPage(query = {}, options = {}) {
        // Exclude soft deleted rewards
        query.deletedAt = null;
        const { page = 1, limit = 10, select = '-__v -code' , sort = {createdAt: -1}} = options;

        const totalItems = await this.model.countDocuments(query);
        const data = await this.model
            .find(query)
            .select(select)
            .sort(sort)
            .skip((page - 1) * limit)
            .limit(limit);

        return {
            data,
            paging: {
                current_page: page,
                total_items: totalItems,
                total_pages: Math.ceil(totalItems / limit),
                items_per_page: limit,
            },
        };
    }
}

export default new RewardRepository();
