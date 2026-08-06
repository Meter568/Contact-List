import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { CircleLoader } from 'react-spinners';
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';

import { getContacts } from '../../store/slices/contactSlice';

import ContactItem from '../ContactItem/ContactItem';

import styles from './ContactList.module.css';

function ContactList() {
    const { contacts, isFetching, error } = useSelector((state) => state.contactList);
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(getContacts());
    }, [dispatch]);

    return (
        <>
            {isFetching && (
                <Box className={styles.loader}>
                    <CircleLoader color="#3f50b5" />
                </Box>
            )}
            {error && <Box className={styles.error}>{error}</Box>}
            {!isFetching && !error && (
                <Box className={styles.list}>
                    {contacts.length > 0 ? (
                        <List sx={{ paddingBlockStart: '0px' }}>
                            {contacts.map((contact) => (
                                <ListItem
                                    key={contact.id}
                                    sx={{ paddingInline: '2px', paddingBlockStart: '0px', paddingBlockEnd: '15px' }}
                                >
                                    <ContactItem key={contact.id} contact={contact} />
                                </ListItem>
                            ))}
                        </List>
                    ) : (
                        <Box>No contacts</Box>
                    )}
                </Box>
            )}
        </>
    );
}

export default ContactList;
