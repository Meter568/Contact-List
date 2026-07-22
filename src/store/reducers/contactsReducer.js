import { createEmptyContact } from '../../utils/getEmptyContact';
import ACTIONS_TYPES from '../actions/actionsTypes';

const initialState = {
    contacts: [],
    currentContact: createEmptyContact(),
    isFetching: false,
    error: null,
};

export default function contactsReducer(state = initialState, { type, payload }) {
    switch (type) {
        // Request
        case ACTIONS_TYPES.GET_CONTACTS_REQUEST:
        case ACTIONS_TYPES.POST_CONTACT_REQUEST:
        case ACTIONS_TYPES.PUT_CONTACT_REQUEST:
        case ACTIONS_TYPES.DELETE_CONTACT_REQUEST:
            return {
                ...state,
                isFetching: true,
            };
        // Success
        case ACTIONS_TYPES.GET_CONTACTS_SUCCESS:
            return {
                ...state,
                contacts: payload,
                isFetching: false,
            };
        case ACTIONS_TYPES.POST_CONTACT_SUCCESS:
            return {
                ...state,
                contacts: [...state.contacts, payload],
                currentContact: createEmptyContact(),
                isFetching: false,
            };
        case ACTIONS_TYPES.PUT_CONTACT_SUCCESS:
            return {
                ...state,
                contacts: state.contacts.map((contact) => (contact.id === payload.id ? payload : contact)),
                currentContact: payload,
                isFetching: false,
            };
        case ACTIONS_TYPES.DELETE_CONTACT_SUCCESS:
            return {
                ...state,
                contacts: state.contacts.filter((contact) => contact.id !== payload),
                currentContact: createEmptyContact(),
                isFetching: false,
            };
        // Error
        case ACTIONS_TYPES.GET_CONTACTS_ERROR:
        case ACTIONS_TYPES.POST_CONTACT_ERROR:
        case ACTIONS_TYPES.PUT_CONTACT_ERROR:
        case ACTIONS_TYPES.DELETE_CONTACT_ERROR:
            return {
                ...state,
                isFetching: false,
                error: payload,
            };
        // Others
        case ACTIONS_TYPES.SELECT_CONTACT:
            return {
                ...state,
                currentContact: payload,
            };
        case ACTIONS_TYPES.CLEAR_CONTACT:
            return {
                ...state,
                currentContact: createEmptyContact(),
            };
        default:
            return state;
    }
}
