import * as Yup from 'yup';
import { TASK_STATUS, TASK_TYPE } from '../configs/constant/task.constant';

// Create Task Schema
export const createTaskSchema = Yup.object()
    .shape({
        title: Yup.string()
            .required('Title is a required field.')
            .max(100, 'Title must be less than 100 characters.'),
        description: Yup.string()
            .required('Description is a required field.')
            .max(1000, 'Description must be less than 1000 characters.'),
        type: Yup.mixed()
            .oneOf(Object.values(TASK_TYPE), 'Invalid task type')
            .required('Type is required.'),
        points: Yup.number()
            .min(1, 'Points must be a positive number.')
            .max(1000000, 'Points must be less than 1000000.')
            .required('Points is a required field.')
            .typeError('Points must be a number.')
            .positive('Points must be a positive number.')
            .integer('Points must be an integer.'),
    })
    .noUnknown(true, 'Unexpected field detected.')
    .strict();
export const updateTaskSchema = Yup.object().shape({
    title: Yup.string()
        .max(100, 'Title must be less than 100 characters.')
        .required('Title is a required field.'),
    description: Yup.string()
        .max(1000, 'Description must be less than 1000 characters.')
        .required('Description is a required field.'),
    type: Yup.mixed()
        .oneOf(Object.values(TASK_TYPE), 'Invalid task type')
        .required('Type is required.'),
    points: Yup.number()
        .min(1, 'Points must be a positive number.')
        .max(1000000, 'Points must be less than 1000000.')
        .typeError('Points must be a number.')
        .positive('Points must be a positive number.')
        .integer('Points must be an integer.')
        .required('Points is a required field.'),
});
export const statusTaskSchema = Yup.object().shape({
    status: Yup.mixed()
        .nullable()
        .oneOf(Object.values(TASK_STATUS), 'Invalid task status')
        .optional(),
});
export const typeTaskSchema = Yup.object().shape({
    type: Yup.mixed()
        .nullable()
        .oneOf(Object.values(TASK_TYPE), 'Invalid task type')
        .nullable(),
});

export const taskQuerySchema = Yup.object().shape({
    status: Yup.array().of(
        Yup.string().oneOf(Object.values(TASK_STATUS), 'Invalid task status')
    ),
    assignedTo: Yup.array().of(Yup.string().optional()),
    createdBy: Yup.array().of(Yup.string().optional()),
    type: Yup.array().of(
        Yup.mixed()
            .oneOf(Object.values(TASK_TYPE), 'Invalid task type')
            .optional()
    ),
    points: Yup.number()
        .typeError('Points must be a number.')
        .positive('Points must be a positive number.')
        .integer('Points must be an integer.')
        .optional(),
});
