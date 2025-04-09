import createHttpError from 'http-errors';

export const validateSchema = async (schema, data) => {
    try {
        await schema.validate(data, { abortEarly: false });
    } catch (error) {
        const validationErrors = error.inner.map((err) => ({
            field: err.path,
            message: err.message,
        }));

        // Ném lỗi với chi tiết validation
        throw createHttpError(400, {
            message: validationErrors[0].message,
        });
    }
};

export const validateAndCastSchema = async (schema, data) => {
    try {
        return await schema.validate(data, { abortEarly: false, stripUnknown: true });
    } catch (error) {
        const validationErrors = error.inner.map((err) => ({
            field: err.path,
            message: err.message,
        }));

        // Ném lỗi với chi tiết validation
        throw createHttpError(400, {
            message: validationErrors[0].message,
        });
    }
};
