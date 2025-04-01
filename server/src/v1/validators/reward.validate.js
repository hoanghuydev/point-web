import * as Yup from 'yup';

export const createRewardSchema = Yup.object()
    .shape({
        name: Yup.string().required('Name is a required field.'),
        description: Yup.string().required('Description is a required field.'),
        points: Yup.number().required('Points is a required field.'),
        stock: Yup.number().required('Stock is a required field.'),
    })
    .noUnknown(true, 'Unexpected field detected.')
    .strict();
