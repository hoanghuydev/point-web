class AbstractRepository {
    constructor(model) {
        if (!model) {
            throw new Error('Model is required');
        }
        this.model = model;

        return new Proxy(this, {
            get: function (target, prop) {
                if (prop in target && typeof target[prop] === 'function') {
                    return target[prop];
                }
                if (typeof target.model[prop] === 'function') {
                    return async function (...args) {
                        return await target.model[prop](...args);
                    };
                }
                return target.model[prop];
            },
        });
    }

    async create(data, options = {}) {
        if (Object.keys(options).length > 0) {
            const doc = await this.model.create(data, options);
            return doc.toObject();
        } else {
            const doc = await this.model.create(data);
            return doc.toObject();
        }
    }

    async findById(id, options = {}) {
        if (Object.keys(options).length > 0) {
            return await this.model.findById(id, options).lean();
        } else {
            return await this.model.findById(id).lean();
        }
    }

    async findOne(query, options = {}) {
        const { populate, ...restOptions } = options;

        let queryBuilder = this.model.findOne(query);

        if (populate) {
            if (Array.isArray(populate)) {
                populate.forEach(
                    (field) => (queryBuilder = queryBuilder.populate(field))
                );
            } else {
                queryBuilder = queryBuilder.populate(populate);
            }
        }

        if (Object.keys(restOptions).length > 0) {
            queryBuilder = queryBuilder.select(restOptions.select);
        }

        return await queryBuilder.lean();
    }

    async findAll(query = {}, options = {}) {
        const {
            page = 1,
            limit = 10,
            select = '-__v',
            sort = { _id: -1 },
            populate,
        } = options;

        const totalItems = await this.model.countDocuments(query);
        let queryBuilder = this.model
            .find(query)
            .select(select)
            .sort(sort)
            .skip((page - 1) * limit)
            .limit(limit);

        if (populate) {
            if (Array.isArray(populate)) {
                populate.forEach((field) => {
                    queryBuilder = queryBuilder.populate(field);
                });
            } else {
                queryBuilder = queryBuilder.populate(populate);
            }
        }

        const data = await queryBuilder.exec();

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
        if (Object.keys(options).length > 0) {
            return await this.model.findByIdAndDelete(id, options);
        } else {
            return await this.model.findByIdAndDelete(id);
        }
    }
}

export default AbstractRepository;
