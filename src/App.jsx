import ContactList from './components/ContactList/ContactList';
import ContactForm from './components/ContactForm/ContactForm';

import styles from './App.module.css';

function App() {
    return (
        <>
            <div className={styles.header}>
                <h1>Contact list</h1>
            </div>
            <div className={styles.main}>
                <ContactList />
                <ContactForm />
            </div>
        </>
    );
}

export default App;
