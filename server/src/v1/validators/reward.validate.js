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
            .min(1, 'Points must be a positive number.')
            .max(1000000, 'Points must be less than 1000000.')
            .required('Points is a required field.'),
        stock: Yup.number()
            .transform((value, originalValue) =>
                originalValue === '' ? undefined : Number(originalValue)
            )
            .min(1, 'Stock must be a positive number.')
            .max(1000000, 'Stock must be less than 1000000.')
            .required('Stock is a required field.'),
        type: Yup.mixed()
            .oneOf(Object.values(REWARD_TYPE), 'Invalid task type')
            .required('Type is required.'),
        code: Yup.array()
            .of(
                Yup.string()
                    .required('Code is required.')
                    .min(1, 'Code must be at least 1 character.')
                    .max(100, 'Code must be less than 100 characters.')
            )
            .transform((value) => {
                if (typeof value === 'string') {
                    return [value];
                }
                return value;
            })
            .optional(),
            isActive: Yup.boolean().required('Active is a required field.'),
    })
    
    .noUnknown(true, 'Unexpected field detected.');

export const updateRewardSchema = Yup.object()
    .shape({
        name: Yup.string().required('Name is a required field.'),
        description: Yup.string().required('Description is a required field.'),
        points: Yup.number()
            .transform((value, originalValue) =>
                originalValue === '' ? undefined : Number(originalValue)
            )
            .min(1, 'Points must be a positive number.')
            .max(1000000, 'Points must be less than 1000000.')
            .required('Points is a required field.'),
        stock: Yup.number()
            .transform((value, originalValue) =>
                originalValue === '' ? undefined : Number(originalValue)
            )
            .min(1, 'Stock must be a positive number.')
            .max(1000000, 'Stock must be less than 1000000.')
            .required('Stock is a required field.'),
        type: Yup.mixed()
            .oneOf(Object.values(REWARD_TYPE), 'Invalid task type')
            .required('Type is required.'),
        code: Yup.array()
            .of(
                Yup.string()
                    .required('Code is required.')
                    .min(1, 'Code must be at least 1 character.')
                    .max(100, 'Code must be less than 100 characters.')
            )
            .transform((value, originalValue) => {
                if (typeof originalValue === 'string') {
                    return [originalValue];
                }
                return originalValue;
            })
            .optional(),
        isActive: Yup.boolean().required('Active is a required field.'),
    })
    .noUnknown(true, 'Unexpected field detected.');
