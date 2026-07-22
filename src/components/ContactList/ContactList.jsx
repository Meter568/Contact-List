import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { BeatLoader } from 'react-spinners';

import ContactItem from '../ContactItem/ContactItem';
import { getContactsAction } from '../../store/actions/contactActions';

import styles from './ContactList.module.css';

function ContactList() {
    const contacts = useSelector((state) => state.contacts);
    const [isLoading, setIsLoading] = useState(false);
    const dispatch = useDispatch();

    useEffect(() => {
        setIsLoading(true);
        dispatch(getContactsAction());
        setIsLoading(false);
    }, [dispatch]);

    return (
        <div className={isLoading ? styles.loader : styles.list}>
            {!isLoading ? (
                contacts.length > 0 ? (
                    contacts.map((contact) => {
                        return (
                            <ContactItem
                                key={contact.id}
                                contact={contact}
                            />
                        );
                    })
                ) : (
                    <div>No contacts</div>
                )
            ) : (
                <BeatLoader />
            )}
        </div>
    );
}

export default ContactList;
