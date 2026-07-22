import { put } from 'redux-saga/effects';

import contactApi from '../api/contact-service';
import {
    addContactError,
    addContactRequest,
    addContactSuccess,
    deleteContactError,
    deleteContactRequest,
    deleteContactSuccess,
    getContactsError,
    getContactsRequest,
    getContactsSuccess,
    updateContactError,
    updateContactRequest,
    updateContactSuccess,
} from '../store/actions/contactActions';

export function* getContactsSaga() {
    yield put(getContactsRequest());
    try {
        const contacts = yield contactApi.get('/').then(({ data }) => data);
        yield put(getContactsSuccess(contacts));
    } catch (error) {
        yield put(getContactsError(error));
    }
}

export function* addContactSaga({ payload }) {
    yield put(addContactRequest());
    try {
        const newContact = yield contactApi.post('/', payload).then(({ data }) => data);
        yield put(addContactSuccess(newContact));
    } catch (error) {
        yield put(addContactError(error));
    }
}

export function* updateContactSaga({ payload }) {
    yield put(updateContactRequest());
    try {
        const updatedContact = yield contactApi.put(`/${payload.id}`, payload).then(({ data }) => data);
        yield put(updateContactSuccess(updatedContact));
    } catch (error) {
        yield put(updateContactError(error));
    }
}

export function* deleteContactSaga({ payload }) {
    yield put(deleteContactRequest());
    try {
        yield contactApi.delete(`/${payload}`);
        yield put(deleteContactSuccess(payload));
    } catch (error) {
        yield put(deleteContactError(error));
    }
}
