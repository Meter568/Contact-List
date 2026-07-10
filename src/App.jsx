import { useEffect, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

import ContactList from './components/ContactList/ContactList';
import ContactForm from './components/ContactForm/ContactForm';
import contactApi from './api/contact-service';

import styles from './App.module.css';

const createEmptyContact = () => {
    return {
        id: null,
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
    };
};

function App() {
    const [contacts, setContacts] = useState([]);
    const [currentContact, setCurrentContact] = useState(createEmptyContact());
    const [isLoading, setIsLoading] = useState(false);

    const clearContact = () => {
        setCurrentContact(createEmptyContact());
    };

    useEffect(() => {
        setIsLoading(true);
        contactApi
            .get('/')
            .then(({ data }) => {
                if (!data) {
                    setContacts([]);
                } else {
                    setContacts(data);
                }
            })
            .catch((error) => console.log(error))
            .finally(() => setIsLoading(false));
    }, []);

    const addContact = (contact) => {
        contact.id = uuidv4();
        contactApi
            .post('/', contact)
            .then(({ data }) => setContacts((prevContacts) => [...prevContacts, data]))
            .catch((error) => console.log(error));
        setCurrentContact(createEmptyContact());
    };

    const updateContact = (contact) => {
        contactApi
            .put(`/${contact.id}`, contact)
            .then(({ data }) =>
                setContacts((prevContacts) => prevContacts.map((item) => (item.id === data.id ? data : item))),
            )
            .catch((error) => console.log(error));
        setCurrentContact(contact);
    };

    const saveContact = (contact) => {
        if (!contact.id) {
            addContact(contact);
        } else {
            updateContact(contact);
        }
    };

    const deleteContact = (id) => {
        contactApi
            .delete(`/${id}`)
            .then(({ data }) => setContacts((prevContacts) => prevContacts.filter((contact) => contact.id !== data.id)))
            .catch((error) => console.log(error));
        setCurrentContact(createEmptyContact());
    };

    const selectContact = (contact) => {
        setCurrentContact(contact);
    };

    return (
        <>
            <div className={styles.header}>
                <h1>Contact list</h1>
            </div>
            <div className={styles.main}>
                <ContactList
                    contacts={contacts}
                    isLoading={isLoading}
                    onDelete={deleteContact}
                    onSelect={selectContact}
                />
                <ContactForm
                    currentContact={currentContact}
                    onSave={saveContact}
                    onDelete={deleteContact}
                    clearContact={clearContact}
                />
            </div>
        </>
    );
}

export default App;
