import { configureStore } from '@reduxjs/toolkit'
import usersReducer from "./usersSlice.js";
import studentReducer from './studentsSlice.js';

export const store = configureStore({
    reducer: {
        users: usersReducer,
        students: studentReducer
    }
})