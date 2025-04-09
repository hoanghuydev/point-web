import ROLES from '../configs/constant/role.constant';
import * as Yup from 'yup';
import { USER_STATUS } from '../configs/constant/user.constant';
export const updateUserSchema = Yup.object()
    .shape({
        fullName: Yup.string().max(
            100,
            'Full name must be less than 100 characters.'
        ),
        email: Yup.string()
            .email('Invalid email address.')
            .max(320, 'Email must be less than 320 characters.')
            .required('Email is required.'),
        username: Yup.string().max(
            100,
            'Username must be less than 100 characters.'),
        phone: Yup.string().matches(
            /^(?:\+84|0)(?:3[2-9]|5[6|8|9]|7[0|6-9]|8[1-5]|9[0-9])[0-9]{7}$/,
            'Invalid Vietnamese phone number.'
        ),
        address: Yup.string(),
        zalo: Yup.string(),
        facebook: Yup.string(),
        tiktok: Yup.string(),
        shopee: Yup.string(),
        telegram: Yup.string(),
        viber: Yup.string(),
        status: Yup.string().oneOf(
            Object.values(USER_STATUS),
            'Invalid status.'
        ),
        role: Yup.string().oneOf(Object.values(ROLES), 'Invalid role.'),
    })
    .test(
        'at-least-one-field',
        'At least one field must be provided for update',
        (value) => {
            return Object.keys(value).some((key) => value[key] !== undefined);
        }
    )
    .noUnknown(true, 'Unknown field')
    .strict();

    export const userQuerySchema = Yup.object().shape({
        role: Yup.array().of(
            Yup.string().oneOf(Object.values(ROLES), 'Invalid role.')
        ),
        status: Yup.array().of(
            Yup.string().oneOf(Object.values(USER_STATUS), 'Invalid status.')
        ),
        points: Yup.number().min(0, 'Points must be greater than 0.').optional(),
        username: Yup.string().optional(),
        email: Yup.string().email('Invalid email address.').optional(),
        fullName: Yup.string().optional(),
    });