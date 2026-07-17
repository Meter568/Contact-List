import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { BeatLoader } from 'react-spinners';

import ContactItem from '../ContactItem/ContactItem';
import contactApi from '../../api/contact-service';
import { deleteContact, getContacts } from '../../store/actions/contactActions';

import styles from './ContactList.module.css';

function ContactList() {
    const contacts = useSelector((state) => state.contacts);
    const [isLoading, setIsLoading] = useState(false);
    const dispatch = useDispatch();

    useEffect(() => {
        setIsLoading(true);
        contactApi
            .get('/')
            .then(({ data }) => {
                if (!data) {
                    dispatch(getContacts([]));
                } else {
                    dispatch(getContacts(data));
                }
            })
            .catch((error) => console.log(error))
            .finally(() => setIsLoading(false));
    }, [dispatch]);

    const onDelete = (id) => {
        contactApi
            .delete(`/${id}`)
            .then(({ data }) => dispatch(deleteContact(data.id)))
            .catch((error) => console.log(error));
    };

    return (
        <div className={isLoading ? styles.loader : styles.list}>
            {!isLoading ? (
                contacts.length > 0 ? (
                    contacts.map((contact) => {
                        return (
                            <ContactItem
                                key={contact.id}
                                contact={contact}
                                onDelete={onDelete}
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
