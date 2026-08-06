import CloseIcon from '@mui/icons-material/Close';
import { Box, IconButton, TextField } from '@mui/material';
import { ErrorMessage, useField } from 'formik';

import styles from './ContactForm.module.css';

function Input({ setFieldValue, onClearInput, name, ...restProps }) {
    const [field, meta] = useField(name);
    return (
        <>
            <Box className={styles.inputs}>
                <TextField {...field} {...restProps} error={meta.touched && Boolean(meta.error)} />
                <IconButton color="error" onClick={() => onClearInput(name, setFieldValue)}>
                    <CloseIcon />
                </IconButton>
            </Box>
            <ErrorMessage name={name}>{(msg) => <Box className={styles.error}>{msg}</Box>}</ErrorMessage>
        </>
    );
}

export default Input;
