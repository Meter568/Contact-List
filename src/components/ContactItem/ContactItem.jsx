import { useDispatch } from 'react-redux';

import { selectContact } from '../../store/actions/contactActions';

import styles from './ContactItem.module.css';

function ContactItem({ contact, onDelete }) {
    const dispatch = useDispatch();

    const onContactSelect = () => {
        dispatch(selectContact(contact));
    };
    return (
        <div
            className={styles.contact}
            onDoubleClick={onContactSelect}
        >
            <span>
                {contact.firstName} {contact.lastName}
            </span>
            <button
                className={styles.btn}
                onClick={() => onDelete(contact.id)}
            >
                X
            </button>
        </div>
    );
}

export default ContactItem;
