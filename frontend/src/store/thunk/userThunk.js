import {createAsyncThunk} from "@reduxjs/toolkit";
import {Codelogin, login} from "../../api/auth.js";
import {getCurrent, getUsers, register} from "../../api/user.js";
import api from "../../api/api.js";
import {TOKEN_KEY} from "../../../config/app.js";

export const loginThunk = createAsyncThunk(
    'user/login',
    async ({email, password}, { rejectedWithValue }) =>  {
        try {
            const token = await login({email, password})

            if (token) return  await getCurrent()
        }
        catch (e) {
            rejectedWithValue(e.response)
        }
    }
)
export const CodeLoginThunk = createAsyncThunk(
    'user/code',
    async ({code}, { rejectedWithValue }) =>  {
        try {
            const valid = await Codelogin({code})

            if (valid) return  await getCurrent()
        }
        catch (e) {
            rejectedWithValue(e.response)
        }
    }
)

export const registerThunk = createAsyncThunk(
    'user/register',
    async ({user, profile}, { rejectedWithValue }) =>  {
        try {
            await register({user, profile})

            const {email, password}  = user

            const token = await login({email, password})

            if (token) return  await getCurrent()
        }
        catch (e) {
            rejectedWithValue(e.response)
        }
    }
)

export const getUsersThunk = createAsyncThunk(
    'user/getAll',
    async (page = 1, { rejectedWithValue }) =>  {
        try {
            return await getUsers(page)
        }
        catch (e) {
            rejectedWithValue(e.response)
        }
    }
)

export const initThunk = createAsyncThunk(
    'user/init',
    async (data , { rejectWithValue }) =>  {
        try {
            const token = localStorage.getItem(TOKEN_KEY)

            if (token) {
                api.defaults.headers.common['Authorization'] = `Bearer ${token}`
                return  await getCurrent()
            }

            return false
        }
        catch (error) {
            const {data, status, statusText} = error.response
            return rejectWithValue({data, status, statusText});
        }
    }
)