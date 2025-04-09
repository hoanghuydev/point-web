import * as Yup from 'yup';

// Register Schema
export const registerSchema = Yup.object()
    .shape({
        fullname: Yup.string().max(100, 'Full name must be less than 100 characters.').required('Full name is a required field.'),
        username: Yup.string().min(6, "Username must be more than 6 characters.").max(320, 'Username must be less than 320 characters.').required('Username is a required field.'),
        email: Yup.string()
            .email('Invalid email address.')
            .max(320, 'Email must be less than 320 characters.')
            .required('Email is a required field.'),
        phoneNumber: Yup.string()
            .matches(
                /^(?:\+84|0)(?:3[2-9]|5[6|8|9]|7[0|6-9]|8[1-5]|9[0-9])[0-9]{7}$/,
                'Invalid Vietnamese phone number.'
            )
            .required('Phone number is a required field.'),
        password: Yup.string()
            .min(6, 'Password must be at least 6 characters long.')
            .max(100, 'Password must be less than 100 characters.')
            .required('Password is a required field.'),
        retypePassword: Yup.string().oneOf(
            [Yup.ref('password'), null],
            'Passwords must match.'
        ),
    })
    .noUnknown(true, 'Unexpected field detected.')
    .strict();

// Login Schema
export const loginSchema = Yup.object().shape({
    username: Yup.string().required('Email or username is a required field.'),
    password: Yup.string().required('Password is a required field.'),
});
