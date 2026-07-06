import { useEffect, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

import ContactList from './components/ContactList/ContactList';
import ContactForm from './components/ContactForm/ContactForm';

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

    const clearContact = () => {
        setCurrentContact(createEmptyContact());
    };

    useEffect(() => {
        const contacts = JSON.parse(localStorage.getItem('contacts'));
        if (!contacts) {
            setContacts([]);
        } else {
            setContacts([...contacts]);
        }
    }, []);

    const addContact = (contact) => {
        contact.id = uuidv4();
        setContacts((prevContacts) => {
            const contacts = [...prevContacts, contact];
            saveToStorage(contacts);
            return contacts;
        });
        setCurrentContact(createEmptyContact());
    };

    const updateContact = (contact) => {
        setContacts((prevContacts) => {
            const contacts = prevContacts.map((item) => (item.id === contact.id ? contact : item));
            saveToStorage(contacts);
            setCurrentContact(contact);
            return contacts;
        });
    };

    const saveContact = (contact) => {
        if (!contact.id) {
            addContact(contact);
        } else {
            updateContact(contact);
        }
    };

    const deleteContact = (id) => {
        setContacts((prevContacts) => {
            const contacts = prevContacts.filter((contact) => contact.id !== id);
            saveToStorage(contacts);
            return contacts;
        });
        setCurrentContact(createEmptyContact());
    };

    const saveToStorage = (arrContacts) => {
        localStorage.setItem('contacts', JSON.stringify(arrContacts));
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
