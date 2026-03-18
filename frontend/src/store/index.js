import { combineReducers } from '@reduxjs/toolkit';

import { configureStore } from '@reduxjs/toolkit';
import apiMiddleware from "../middleware/apiMiddleware.js";
import userStoreReducer from "./userStore.js";
import appStoreReducer from "./appStore.js";

const reducer = combineReducers({
    appStore: appStoreReducer,
    userStore: userStoreReducer
})

const store = configureStore({
    reducer,
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(apiMiddleware)
})

export default store