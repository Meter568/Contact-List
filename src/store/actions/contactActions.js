import ACTIONS_TYPES from './actionsTypes';

export const getContacts = (contacts) => {
    return {
        type: ACTIONS_TYPES.GET_CONTACTS,
        payload: contacts,
    };
};

export const addContact = (contact) => {
    return {
        type: ACTIONS_TYPES.ADD_CONTACT,
        payload: contact,
    };
};

export const updateContact = (contact) => {
    return {
        type: ACTIONS_TYPES.UPDATE_CONTACT,
        payload: contact,
    };
};

export const deleteContact = (id) => {
    return {
        type: ACTIONS_TYPES.DELETE_CONTACT,
        payload: id,
    };
};

export const selectContact = (contact) => {
    return {
        type: ACTIONS_TYPES.SELECT_CONTACT,
        payload: contact,
    };
};

export const clearContact = () => {
    return {
        type: ACTIONS_TYPES.CLEAR_CONTACT,
    };
};
