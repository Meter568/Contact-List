import { useDispatch } from 'react-redux';

import { deleteContactAction, selectContact } from '../../store/actions/contactActions';

import styles from './ContactItem.module.css';

function ContactItem({ contact }) {
    const dispatch = useDispatch();

    const onContactSelect = () => {
        dispatch(selectContact(contact));
    };

    const onContactDelete = (id) => {
        dispatch(deleteContactAction(id));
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
                onClick={() => onContactDelete(contact.id)}
            >
                X
            </button>
        </div>
    );
}

export default ContactItem;
