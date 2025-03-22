class AbstractRepository {
    constructor(model) {
        if (!model) {
            throw new Error('Model is required');
        }
        this.model = model;
    }

    async create(data) {
        return await this.model.create(data);
    }

    async findById(id) {
        return await this.model.findById(id).lean();
    }

    async findOne(query) {
        return await this.model.findOne(query).lean();
    }

    async findAll(query = {}, options = {}) {
        const { page = 1, limit = 10 } = options;
    
        const totalItems = await this.model.countDocuments(query); // Đếm tổng số item
        const data = await this.model
            .find(query)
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

    async update(id, updateData) {
        return await this.model.findByIdAndUpdate(id, updateData, {
            new: true,
        });
    }

    async delete(id) {
        return await this.model.findByIdAndDelete(id);
    }
}

export default AbstractRepository;
