import { BeatLoader } from 'react-spinners';
import ContactItem from '../ContactItem/ContactItem';

import styles from './ContactList.module.css';

function ContactList({ contacts, isLoading, onDelete, onSelect }) {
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
                                onSelect={onSelect}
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
