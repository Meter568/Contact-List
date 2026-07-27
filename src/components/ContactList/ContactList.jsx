import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { MoonLoader } from 'react-spinners';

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
                <div className={styles.loader}>
                    <MoonLoader />
                </div>
            )}
            {error && <div className={styles.error}>{error}</div>}
            {!isFetching && !error && (
                <div className={styles.list}>
                    {contacts.length > 0 ? (
                        contacts.map((contact) => {
                            return <ContactItem key={contact.id} contact={contact} />;
                        })
                    ) : (
                        <div>No contacts</div>
                    )}
                </div>
            )}
        </>
    );
}

export default ContactList;
