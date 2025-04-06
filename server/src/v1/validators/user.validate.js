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
            .max(320, 'Email must be less than 320 characters.'),
        phone: Yup.string().matches(
            /^(?:\+84|0)(?:3[2-9]|5[6|8|9]|7[0|6-9]|8[1-5]|9[0-9])[0-9]{7}$/,
            'Invalid Vietnamese phone number.'
        ),
        address: Yup.string(),
        zalo: Yup.string().matches(
            /^(?:https?:\/\/)?(?:www\.)?zalo\.me\/[a-zA-Z0-9_-]+$/,
            'Invalid Zalo URL.'
        ),
        facebook: Yup.string().matches(
            /^(?:https?:\/\/)?(?:www\.)?facebook\.com\/[a-zA-Z0-9._-]+(?:\/)?(?:\?.*)?$/,
            'Invalid Facebook URL.'
        ),
        tiktok: Yup.string().matches(
            /^(?:https?:\/\/)?(?:www\.)?tiktok\.com\/(?:@)?[a-zA-Z0-9._-]+(?:\/)?(?:\?.*)?$/,
            'Invalid TikTok URL.'
        ),
        shopee: Yup.string().matches(
            /^(?:https?:\/\/)?(?:www\.)?shopee\.vn\/[a-zA-Z0-9_-]+$/,
            'Invalid Shopee URL.'
        ),
        telegram: Yup.string().matches(
            /^(?:https?:\/\/)?(?:www\.)?t\.me\/[a-zA-Z0-9_-]+$/,
            'Invalid Telegram URL.'
        ),
        viber: Yup.string().matches(
            /^(?:https?:\/\/)?(?:www\.)?viber\.com\/[a-zA-Z0-9_-]+$/,
            'Invalid Viber URL.'
        ),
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
