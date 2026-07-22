import { takeLatest } from 'redux-saga/effects';
import ACTIONS_TYPES from '../store/actions/actionsTypes';
import { addContactSaga, deleteContactSaga, getContactsSaga, updateContactSaga } from './contactSagas';

function* rootSaga() {
    yield takeLatest(ACTIONS_TYPES.GET_CONTACTS_ACTION, getContactsSaga);
    yield takeLatest(ACTIONS_TYPES.POST_CONTACT_ACTION, addContactSaga);
    yield takeLatest(ACTIONS_TYPES.PUT_CONTACT_ACTION, updateContactSaga);
    yield takeLatest(ACTIONS_TYPES.DELETE_CONTACT_ACTION, deleteContactSaga);
}

export default rootSaga;
