import * as yup from 'yup';

export const advertisementSchema = yup.object().shape({
    title: yup.string().required('Title is required'),
    content: yup.string().required('Content is required'),
    url: yup.string().required('Url is required'),
    priority: yup
        .number()
        .transform((value, originalValue) =>
            originalValue === '' ? undefined : Number(originalValue)
        )
        .default(10)
        .max(100)
        .min(0)
        .integer('Priority must be an integer'),
});

export const advertisementUpdateSchema = yup.object().shape({
    title: yup.string().notRequired(), // Không bắt buộc
    content: yup.string().notRequired(), // Không bắt buộc
    url: yup.string().notRequired(), // Không bắt buộc
    priority: yup
        .number()
        .notRequired() // Không bắt buộc
        .transform((value, originalValue) =>
            originalValue === '' ? undefined : Number(originalValue)
        )
        .max(100, 'Priority must be less than or equal to 100')
        .min(0, 'Priority must be greater than or equal to 0')
        .integer('Priority must be an integer'),
});
