class AbstractRepository {
    constructor(model) {
        if (!model) {
            throw new Error('Model is required');
        }
        this.model = model;
    }

    async create(data, options = {}) {
        console.log(data);
        return this.model.create(data, options);
    }

    async findById(id, options = {}) {
        return await this.model.findById(id, options).lean();
    }

    async findOne(query, options = {}) {
        return await this.model.findOne(query, options).lean();
    }

    async findAll(query = {}, options = {}) {
        const { page = 1, limit = 10, select = '-__v' } = options;

        const totalItems = await this.model.countDocuments(query);
        const data = await this.model
            .find(query)
            .select(select)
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

    async update(id, updateData, options = {}) {
        return await this.model.findByIdAndUpdate(id, updateData, {
            new: true,
            ...options,
        });
    }

    async delete(id, options = {}) {
        return await this.model.findByIdAndDelete(id, options);
    }
}

export default AbstractRepository;
