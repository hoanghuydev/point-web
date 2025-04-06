import * as Yup from 'yup';
import { REWARD_TYPE, TASK_TYPE } from '../configs/constant/task.constant';

export const createRewardSchema = Yup.object()
    .shape({
        name: Yup.string().required('Name is a required field.'),
        description: Yup.string().required('Description is a required field.'),
        points: Yup.number()
            .transform((value, originalValue) =>
                originalValue === '' ? undefined : Number(originalValue)
            )
            .required('Points is a required field.'),
        stock: Yup.number()
            .transform((value, originalValue) =>
                originalValue === '' ? undefined : Number(originalValue)
            )
            .required('Stock is a required field.'),
        type: Yup.mixed()
            .oneOf(Object.values(REWARD_TYPE), 'Invalid task type')
            .required('Type is required.'),
        code: Yup.array()
            .of(Yup.string())
            .optional(),
    })
    .noUnknown(true, 'Unexpected field detected.');

export const updateRewardSchema = Yup.object()
    .shape({
        name: Yup.string().optional().trim().min(1, 'Name cannot be empty.'),
        description: Yup.string()
            .optional()
            .trim()
            .min(1, 'Description cannot be empty.'),
        points: Yup.number()
            .transform((value, originalValue) =>
                originalValue === '' ? undefined : Number(originalValue)
            )
            .optional()
            .min(0, 'Points must be a positive number.'),
        stock: Yup.number()
            .transform((value, originalValue) =>
                originalValue === '' ? undefined : Number(originalValue)
            )
            .optional()
            .min(0, 'Stock must be a positive number.'),
        type: Yup.mixed()
            .oneOf(Object.values(REWARD_TYPE), 'Invalid task type')
            .optional(),
        code: Yup.string().optional(),
    })
    .noUnknown(true, 'Unexpected field detected.')
    .strict();
