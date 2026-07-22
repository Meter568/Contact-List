import ACTIONS_TYPES from './actionsTypes';

// Getting
export const getContactsAction = () => {
    return {
        type: ACTIONS_TYPES.GET_CONTACTS_ACTION,
    };
};
export const getContactsRequest = () => {
    return {
        type: ACTIONS_TYPES.GET_CONTACTS_REQUEST,
    };
};
export const getContactsSuccess = (contacts) => {
    return {
        type: ACTIONS_TYPES.GET_CONTACTS_SUCCESS,
        payload: contacts,
    };
};
export const getContactsError = (error) => {
    return {
        type: ACTIONS_TYPES.GET_CONTACTS_ERROR,
        payload: error,
    };
};

// Creating
export const addContactAction = (contact) => {
    return {
        type: ACTIONS_TYPES.POST_CONTACT_ACTION,
        payload: contact,
    };
};
export const addContactRequest = () => {
    return {
        type: ACTIONS_TYPES.POST_CONTACT_REQUEST,
    };
};
export const addContactSuccess = (contact) => {
    return {
        type: ACTIONS_TYPES.POST_CONTACT_SUCCESS,
        payload: contact,
    };
};
export const addContactError = (error) => {
    return {
        type: ACTIONS_TYPES.POST_CONTACT_ERROR,
        payload: error,
    };
};

// Updating
export const updateContactAction = (contact) => {
    return {
        type: ACTIONS_TYPES.PUT_CONTACT_ACTION,
        payload: contact,
    };
};
export const updateContactRequest = () => {
    return {
        type: ACTIONS_TYPES.PUT_CONTACT_REQUEST,
    };
};
export const updateContactSuccess = (contact) => {
    return {
        type: ACTIONS_TYPES.PUT_CONTACT_SUCCESS,
        payload: contact,
    };
};
export const updateContactError = (error) => {
    return {
        type: ACTIONS_TYPES.PUT_CONTACT_ERROR,
        payload: error,
    };
};

// Deleting
export const deleteContactAction = (id) => {
    return {
        type: ACTIONS_TYPES.DELETE_CONTACT_ACTION,
        payload: id,
    };
};
export const deleteContactRequest = () => {
    return {
        type: ACTIONS_TYPES.DELETE_CONTACT_REQUEST,
    };
};
export const deleteContactSuccess = (id) => {
    return {
        type: ACTIONS_TYPES.DELETE_CONTACT_SUCCESS,
        payload: id,
    };
};
export const deleteContactError = () => {
    return {
        type: ACTIONS_TYPES.DELETE_CONTACT_ERROR,
        payload: error,
    };
};

// Others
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
