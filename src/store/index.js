import { applyMiddleware, createStore } from 'redux';
import { createLogger } from 'redux-logger';
import contactsReducer from './reducers/contactsReducer';
import { composeWithDevToolsDevelopmentOnly } from '@redux-devtools/extension';
import createSagaMiddleware from 'redux-saga';
import rootSaga from '../sagas';

const logger = createLogger();

const sagaMiddleware = createSagaMiddleware();

const middleware = applyMiddleware(sagaMiddleware, logger);

export default createStore(contactsReducer, composeWithDevToolsDevelopmentOnly(middleware));

sagaMiddleware.run(rootSaga);
