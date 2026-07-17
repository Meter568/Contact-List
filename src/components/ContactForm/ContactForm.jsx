import { useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { addContact, clearContact, deleteContact, updateContact } from '../../store/actions/contactActions';
import contactApi from '../../api/contact-service';

import styles from './ContactForm.module.css';

function ContactForm() {
    const currentContact = useSelector((state) => state.currentContact);
    const dispatch = useDispatch();

    const prevContactId = useRef(currentContact.id);
    const [contact, setContact] = useState(currentContact);

    if (currentContact.id !== prevContactId.current) {
        prevContactId.current = currentContact.id;
        setContact(currentContact);
    }

    const onInputChange = (event) => {
        setContact((prevContact) => ({
            ...prevContact,
            [event.target.name]: event.target.value,
        }));
    };

    const clearState = () => {
        setContact({
            id: null,
            firstName: '',
            lastName: '',
            email: '',
            phone: '',
        });
    };

    const onClearInput = (event) => {
        event.preventDefault();
        event.stopPropagation();
        const sibling = event.target.parentNode.firstChild;
        setContact((prevContact) => ({
            ...prevContact,
            [sibling.name]: '',
        }));
    };

    const onFormNew = (event) => {
        event.preventDefault();
        if (!contact.id) {
            clearState();
        } else {
            dispatch(clearContact());
        }
    };

    const saveContact = (contact) => {
        if (!contact.id) {
            contactApi
                .post('/', contact)
                .then(({ data }) => dispatch(addContact(data)))
                .catch((error) => console.log(error));
        } else {
            contactApi
                .put(`/${contact.id}`, contact)
                .then(({ data }) => dispatch(updateContact(data)))
                .catch((error) => console.log(error));
        }
    };

    const onFormSave = (event) => {
        event.preventDefault();
        saveContact({
            ...contact,
        });
        if (!contact.id) {
            clearState();
        }
    };

    const onContactDelete = (event) => {
        event.preventDefault();
        event.stopPropagation();
        contactApi
            .delete(`/${currentContact.id}`)
            .then(({ data }) => dispatch(deleteContact(data.id)))
            .catch((error) => console.log(error));
    };

    return (
        <form
            className={styles.form}
            onSubmit={onFormSave}
        >
            <div className={styles.inputs}>
                <input
                    type="text"
                    name="firstName"
                    placeholder="First name"
                    value={contact.firstName}
                    onChange={onInputChange}
                    required
                />
                <button
                    className={styles['btn-clear']}
                    onClick={onClearInput}
                >
                    X
                </button>
            </div>
            <div className={styles.inputs}>
                <input
                    type="text"
                    name="lastName"
                    placeholder="Last name"
                    value={contact.lastName}
                    onChange={onInputChange}
                    required
                />
                <button
                    className={styles['btn-clear']}
                    onClick={onClearInput}
                >
                    X
                </button>
            </div>
            <div className={styles.inputs}>
                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={contact.email}
                    onChange={onInputChange}
                />
                <button
                    className={styles['btn-clear']}
                    onClick={onClearInput}
                >
                    X
                </button>
            </div>
            <div className={styles.inputs}>
                <input
                    type="tel"
                    name="phone"
                    placeholder="Phone"
                    value={contact.phone}
                    onChange={onInputChange}
                />
                <button
                    className={styles['btn-clear']}
                    onClick={onClearInput}
                >
                    X
                </button>
            </div>
            <div className={styles.btns}>
                <button
                    className={styles.btn}
                    onClick={onFormNew}
                >
                    New
                </button>
                <button className={styles.btn}>Save</button>
                {contact.id && (
                    <button
                        className={styles.btn}
                        onClick={onContactDelete}
                    >
                        Delete
                    </button>
                )}
            </div>
        </form>
    );
}

export default ContactForm;
