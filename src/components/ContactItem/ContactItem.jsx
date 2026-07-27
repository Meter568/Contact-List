import { useDispatch } from 'react-redux';

import { deleteContact, selectContact } from '../../store/slices/contactSlice';

import styles from './ContactItem.module.css';

function ContactItem({ contact }) {
    const dispatch = useDispatch();

    const onContactSelect = () => {
        dispatch(selectContact(contact));
    };

    const onContactDelete = () => {
        dispatch(deleteContact(contact.id));
    };

    return (
        <div className={styles.contact} onDoubleClick={onContactSelect}>
            <span>
                {contact.firstName} {contact.lastName}
            </span>
            <button className={styles.btn} onClick={() => onContactDelete(contact.id)}>
                X
            </button>
        </div>
    );
}

export default ContactItem;
