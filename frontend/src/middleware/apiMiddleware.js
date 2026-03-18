import {logOutReducer} from "../store/userStore.js";

const apiMiddleware = (store) => (next) => (action) => {
    if (action.error && action.type === 'user/init/rejected' && action.payload && action.payload.status === 400) {
        store.dispatch(logOutReducer())
    }

    next(action)
}

export default apiMiddleware