import * as yup from 'yup';

    export const advertisementSchema = yup.object().shape({
        title: yup.string().required('Title is required'),
        content: yup.string().required('Content is required'),
        url: yup.string().matches(/https?:\/\/(www\.)?[a-zA-Z0-9\-_]+\.[a-zA-Z]{2,}(\.[a-zA-Z]{2,})?([\/a-zA-Z0-9\-\._~:?#[\]@!$&'()*+,;=]*)?/, "Invalid URL").required('Url is required'),
        priority: yup.number().transform((value, originalValue) => originalValue === '' ? undefined : Number(originalValue)).default(10).max(100).min(0).integer('Priority must be an integer'),
    })
    .noUnknown(true, 'Unexpected field detected.').strict();


export const advertisementUpdateSchema = yup.object().shape({
    title: yup.string().required('Title is required'),
    content: yup.string().required('Content is required'),
    url: yup.string().matches(/https?:\/\/(www\.)?[a-zA-Z0-9\-_]+\.[a-zA-Z]{2,}(\.[a-zA-Z]{2,})?([\/a-zA-Z0-9\-\._~:?#[\]@!$&'()*+,;=]*)?$/, "Invalid URL").required('Url is required'),
    priority: yup
        .number()
        .transform((value, originalValue) => originalValue === '' ? undefined : Number(originalValue))
        .max(100, 'Priority must be less than or equal to 100')
        .min(0, 'Priority must be greater than or equal to 0')
        .integer('Priority must be an integer'),
}).noUnknown(true, 'Unexpected field detected.');