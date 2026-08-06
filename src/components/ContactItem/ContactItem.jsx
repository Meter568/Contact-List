import { useDispatch } from 'react-redux';
import DeleteIcon from '@mui/icons-material/Delete';
import PersonIcon from '@mui/icons-material/Person';
import { Box } from '@mui/material';
import Avatar from '@mui/material/Avatar';
import IconButton from '@mui/material/IconButton';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemText from '@mui/material/ListItemText';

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
        <Box className={styles.contact} onDoubleClick={onContactSelect}>
            <ListItemAvatar>
                <Avatar sx={{ width: 35, height: 35 }}>
                    <PersonIcon />
                </Avatar>
            </ListItemAvatar>
            <ListItemText>
                {contact.firstName} {contact.lastName}
            </ListItemText>
            <IconButton color="error" onClick={() => onContactDelete(contact.id)}>
                <DeleteIcon />
            </IconButton>
        </Box>
    );
}

export default ContactItem;
