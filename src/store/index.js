import { applyMiddleware, createStore } from 'redux';
import { createLogger } from 'redux-logger';
import contactsReducer from './reducers/contactsReducer';
import { composeWithDevToolsDevelopmentOnly } from '@redux-devtools/extension';

const logger = createLogger();

const middleware = applyMiddleware(logger);

export default createStore(contactsReducer, composeWithDevToolsDevelopmentOnly(middleware));
