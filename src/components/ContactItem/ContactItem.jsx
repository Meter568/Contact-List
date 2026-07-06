import styles from './ContactItem.module.css';

function ContactItem({ contact, onDelete, onSelect }) {
    const onContactDelete = () => {
        onDelete(contact.id);
    };
    return (
        <div
            className={styles.contact}
            onDoubleClick={() => onSelect(contact)}
        >
            <span>
                {contact.firstName} {contact.lastName}
            </span>
            <button
                className={styles.btn}
                onClick={onContactDelete}
            >
                X
            </button>
        </div>
    );
}

export default ContactItem;
