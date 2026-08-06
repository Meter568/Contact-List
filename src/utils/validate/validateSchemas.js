import * as yup from 'yup';

export const CONTACT_VALIDATION_SCHEMA = yup.object({
    firstName: yup.string().min(2, 'First name must be at least 2 characters!').required('First name is required'),
    lastName: yup.string().required('Last name is required'),
    email: yup.string().email('Invalid email format'),
    phone: yup.string().matches(/^\+\d{12}$/, 'Phone number must be plus and 12 digits'),
});
