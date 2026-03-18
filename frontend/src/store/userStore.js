import {createSlice} from "@reduxjs/toolkit";
import {
    getUsersThunk,
    initThunk,
    loginThunk,
    registerThunk
} from "./thunk/userThunk.js";

export const userStore = createSlice({
    name: 'userStore',
    initialState: {
        loading: false,
        users: [],
        currentUser: {},
        isAuth: false,
        listUsers: {totalItems: 0, totalPages: 0, currentPage: 0, itemPerPage: 0, items: [], previousPage: null, nextPage: 1}
    },
    reducers: {
        setUsersReducer: (state, action) => {
            state.users = action.payload;
        },
        setCurrentUserReducer: (state, action) => {
            state.currentUser = action.payload
        },
        logOutReducer: (state) => {
            if (state.isAuth) {
                state.currentUser = {}
                state.isAuth = false
            }
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(loginThunk.pending, (state) => {
                state.loading = true
            })
            .addCase(loginThunk.fulfilled, (state, action) => {
                state.loading = false
                state.isAuth = true
                state.currentUser = action.payload
            })
            .addCase(loginThunk.rejected, (state) => {
                state.loading = false
            })
            .addCase(initThunk.pending, (state) => {
                state.loading = true
            })
            .addCase(initThunk.fulfilled, (state, action) => {
                state.loading = false
                state.isAuth = action.payload !== false
                if (state.isAuth) state.currentUser = action.payload
            })
            .addCase(initThunk.rejected, (state) => {
                state.loading = false
            })
            .addCase(registerThunk.pending, (state) => {
                state.loading = true
            })
            .addCase(registerThunk.fulfilled, (state, action) => {
                state.loading = false
                state.isAuth = true
                if (state.isAuth) state.currentUser = action.payload
            })
            .addCase(registerThunk.rejected, (state) => {
                state.loading = false
            })
            .addCase(getUsersThunk.pending, (state) => {
                state.loading = true
            })
            .addCase(getUsersThunk.fulfilled, (state, action) => {
                state.loading = false
                if (state.listUsers.totalItems === 0) state.listUsers = action.payload
                else {
                    const {items, currentPage, previousPage, nextPage} = action.payload

                    state.listUsers = {...state.listUsers, currentPage, previousPage, nextPage, items: [...state.listUsers.items, ...items]}
                }
            })
            .addCase(getUsersThunk.rejected, (state) => {
                state.loading = false
            })
    }
});

export const { setUsersReducer, setCurrentUserReducer, logOutReducer } = userStore.actions;

export default userStore.reducer;