import ROLES from '../configs/constant/role.constant';
import * as Yup from 'yup';
export const updateUserSchema = Yup.object()
    .shape({
        fullname: Yup.string(),
        username: Yup.string(),
        email: Yup.string().email('Invalid email address.'),
        phoneNumber: Yup.string().matches(
            /^(?:\+84|0)(?:3[2-9]|5[6|8|9]|7[0|6-9]|8[1-5]|9[0-9])[0-9]{7}$/,
            'Invalid Vietnamese phone number.'
        ),
        password: Yup.string().min(
            6,
            'Password must be at least 6 characters long.'
        ),
        role: Yup.string().oneOf(Object.values(ROLES), 'Invalid role.'),
    })
    .test(
        'at-least-one-field',
        'At least one field must be provided for update',
        (value) => {
            return Object.keys(value).some((key) => value[key] !== undefined);
        }
    );
