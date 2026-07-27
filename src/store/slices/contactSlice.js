import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import contactApi from '../../api/contact-service';
import { CONTACT_SLICE_NAME } from '../../constants/constants';
import { createEmptyContact } from '../../utils/getEmptyContact';

const initialState = {
    contacts: [],
    currentContact: createEmptyContact(),
    isFetching: false,
    error: null,
};

export const getContacts = createAsyncThunk(`${CONTACT_SLICE_NAME}/getContacts`, async (_, { rejectWithValue }) => {
    try {
        const response = await contactApi.get('/');
        if (response.status >= 400) throw new Error(`Can not get contacts. Error status is ${response.status}`);
        return response.data;
    } catch (error) {
        return rejectWithValue(error.message);
    }
});

export const createContact = createAsyncThunk(
    `${CONTACT_SLICE_NAME}/createContact`,
    async (contact, { rejectWithValue }) => {
        try {
            const response = await contactApi.post('/', contact);
            if (response.status >= 400)
                throw new Error(`Can not create new contact. Error status is ${response.status}`);
            return response.data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    },
);

export const updateContact = createAsyncThunk(
    `${CONTACT_SLICE_NAME}/updateContact`,
    async (contact, { rejectWithValue, dispatch }) => {
        try {
            const response = await contactApi.put(`/${contact.id}`, contact);
            if (response.status >= 400)
                throw new Error(`Can not update existing contact. Error status is ${response.status}`);
            const { data } = response;
            dispatch(selectContact(data));
            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    },
);

export const deleteContact = createAsyncThunk(
    `${CONTACT_SLICE_NAME}/deleteContact`,
    async (id, { rejectWithValue, dispatch }) => {
        try {
            const response = await contactApi.delete(`/${id}`);
            if (response.status >= 400) throw new Error(`Can not delete contact. Error status is ${response.status}`);
            dispatch(clearContact());
            return response.data.id;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    },
);

const setFetching = (state) => {
    state.isFetching = true;
    state.error = null;
};

const setError = (state, action) => {
    state.isFetching = false;
    state.error = action.payload;
};

const contactSlice = createSlice({
    name: CONTACT_SLICE_NAME,
    initialState,
    reducers: {
        selectContact: (state, { payload }) => {
            state.currentContact = payload;
        },
        clearContact: (state) => {
            state.currentContact = createEmptyContact();
        },
    },
    extraReducers: (builder) => {
        // Get all
        builder.addCase(getContacts.pending, setFetching);
        builder.addCase(getContacts.fulfilled, (state, { payload }) => {
            state.isFetching = false;
            state.contacts = payload;
            state.error = null;
        });
        builder.addCase(getContacts.rejected, setError);
        // Create
        builder.addCase(createContact.pending, setFetching);
        builder.addCase(createContact.fulfilled, (state, { payload }) => {
            state.isFetching = false;
            state.contacts.push(payload);
            state.error = null;
        });
        builder.addCase(createContact.rejected, setError);
        // Update
        builder.addCase(updateContact.pending, setFetching);
        builder.addCase(updateContact.fulfilled, (state, { payload }) => {
            state.isFetching = false;
            state.contacts = state.contacts.map((contact) => (contact.id === payload.id ? payload : contact));
            state.error = null;
        });
        builder.addCase(updateContact.rejected, setError);
        // Delete
        builder.addCase(deleteContact.pending, setFetching);
        builder.addCase(deleteContact.fulfilled, (state, { payload }) => {
            state.isFetching = false;
            state.contacts = state.contacts.filter((contact) => contact.id !== payload);
            state.error = null;
        });
        builder.addCase(deleteContact.rejected, setError);
    },
});

const { reducer, actions } = contactSlice;

export const { selectContact, clearContact } = actions;

export default reducer;
