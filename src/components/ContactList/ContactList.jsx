import { BeatLoader } from 'react-spinners';
import ContactItem from '../ContactItem/ContactItem';

import styles from './ContactList.module.css';

function ContactList({ contacts, onDelete, onSelect }) {
    return (
        <div className={contacts.length > 0 ? styles.list : styles.loader}>
            {contacts.length > 0 ? (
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
                <BeatLoader />
            )}
        </div>
    );
}

export default ContactList;
