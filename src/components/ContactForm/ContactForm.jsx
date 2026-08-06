import { useDispatch, useSelector } from 'react-redux';
import { Button, Stack } from '@mui/material';
import { Form, Formik } from 'formik';

import { clearContact, createContact, deleteContact, updateContact } from '../../store/slices/contactSlice';
import { CONTACT_VALIDATION_SCHEMA } from '../../utils/validate/validateSchemas';

import Input from './Input';

import styles from './ContactForm.module.css';

function ContactForm() {
    const currentContact = useSelector((state) => state.contactList.currentContact);
    const dispatch = useDispatch();

    const onClearInput = (fieldName, setFieldValue) => {
        setFieldValue(fieldName, '');
    };

    const onFormNew = (resetForm) => {
        if (!currentContact.id) {
            resetForm();
        } else {
            dispatch(clearContact());
        }
    };

    const saveContact = (contact) => {
        if (!contact.id) {
            dispatch(createContact(contact));
        } else {
            dispatch(updateContact(contact));
        }
    };

    const onFormSubmit = (values, formikBag) => {
        saveContact(values);
        if (!values.id) {
            formikBag.resetForm();
        }
    };

    const onContactDelete = () => {
        dispatch(deleteContact(currentContact.id));
    };
    
    return (
        <Formik
            initialValues={currentContact}
            enableReinitialize
            onSubmit={onFormSubmit}
            validationSchema={CONTACT_VALIDATION_SCHEMA}
        >
            {({
                isValid,
                values: { id },
                resetForm,
                setFieldValue,
            }) => (
                <Form className={styles.form}>
                    <Input
                        size="small"
                        name="firstName"
                        label="First Name"
                        variant="outlined"
                        setFieldValue={setFieldValue}
                        onClearInput={onClearInput}
                    />
                    <Input
                        size="small"
                        name="lastName"
                        label="Last Name"
                        variant="outlined"
                        setFieldValue={setFieldValue}
                        onClearInput={onClearInput}
                    />
                    <Input
                        size="small"
                        name="email"
                        label="Email"
                        variant="outlined"
                        setFieldValue={setFieldValue}
                        onClearInput={onClearInput}
                    />
                    <Input
                        size="small"
                        name="phone"
                        label="Phone"
                        variant="outlined"
                        setFieldValue={setFieldValue}
                        onClearInput={onClearInput}
                    />
                    <Stack direction="row" sx={{ justifyContent: 'center', marginTop: '10px' }} spacing={3}>
                        <Button size="small" type="button" variant="contained" onClick={() => onFormNew(resetForm)}>
                            New
                        </Button>
                        <Button size="small" type="submit" disabled={!isValid} variant="contained">
                            Save
                        </Button>
                        {id && (
                            <Button size="small" type="button" variant="contained" onClick={onContactDelete}>
                                Delete
                            </Button>
                        )}
                    </Stack>
                </Form>
            )}
        </Formik>
    );
}

export default ContactForm;
