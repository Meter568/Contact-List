import { createEmptyContact } from '../../utils/getEmptyContact';
import ACTIONS_TYPES from '../actions/actionsTypes';

const initialState = {
    contacts: [],
    currentContact: createEmptyContact(),
};

export default function contactsReducer(state = initialState, { type, payload }) {
    switch (type) {
        case ACTIONS_TYPES.GET_CONTACTS:
            return {
                ...state,
                contacts: payload,
            };
        case ACTIONS_TYPES.ADD_CONTACT:
            return {
                ...state,
                contacts: [...state.contacts, payload],
                currentContact: createEmptyContact(),
            };
        case ACTIONS_TYPES.UPDATE_CONTACT:
            return {
                ...state,
                contacts: state.contacts.map((contact) => (contact.id === payload.id ? payload : contact)),
                currentContact: payload,
            };
        case ACTIONS_TYPES.DELETE_CONTACT:
            return {
                ...state,
                contacts: state.contacts.filter((contact) => contact.id !== payload),
                currentContact: createEmptyContact(),
            };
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
