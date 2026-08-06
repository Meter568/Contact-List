import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import ContactForm from './components/ContactForm/ContactForm';
import ContactList from './components/ContactList/ContactList';

import styles from './App.module.css';

function App() {
    return (
        <>
            <Box className={styles.header}>
                <Typography variant="h1" align="center" sx={{ fontSize: '22px', fontWeight: 'bold' }}>
                    Contact list 
                </Typography>
            </Box>
            <Box className={styles.main}>
                <ContactList />
                <ContactForm />
            </Box>
        </>
    );
}

export default App;
