import * as Yup from 'yup';
export const pageSchema = Yup.object().shape({
    page: Yup.number()
        .typeError('Page must be a number.')
        .positive('Page must be a positive number.')
        .integer('Page must be an integer.')
        .min(1, 'Page must be at least 1.')
        .default(1),
    limit: Yup.number()
        .typeError('Limit must be a number.')
        .positive('Limit must be a positive number.')
        .integer('Limit must be an integer.')
        .max(100, 'Limit must be at most 100.')
        .default(10),
});
